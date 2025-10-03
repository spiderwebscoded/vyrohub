import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { User as SupabaseUser, Session } from '@supabase/supabase-js';

export type UserType = 'customer' | 'seller';

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, type: UserType) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  session: Session | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email);
        setSession(session);
        setIsLoading(false);
        
        if (session?.user) {
          console.log('User authenticated:', session.user.email);
          console.log('User metadata:', session.user.user_metadata);
          
          // Fetch user profile with retry logic
          let retryCount = 0;
          const maxRetries = 3;
          
          const fetchProfile = async () => {
            try {
              console.log('Fetching profile for user:', session.user.id);
              const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('user_id', session.user.id)
                .single();

              if (error) {
                console.error('Profile fetch error:', error);
                
                // If profile doesn't exist, create one
                if (error.code === 'PGRST116' || error.message.includes('No rows')) {
                  console.log('Profile not found, creating one...');
                  
                  const profileData = {
                    user_id: session.user.id,
                    name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User',
                    email: session.user.email,
                    user_type: session.user.user_metadata?.user_type || 'customer'
                  };
                  
                  console.log('Creating profile with data:', profileData);
                  
                  const { data: newProfile, error: createError } = await supabase
                    .from('profiles')
                    .insert(profileData)
                    .select()
                    .single();

                  if (createError) {
                    console.error('Profile creation error:', createError);
                    // Retry if it's a temporary error
                    if (retryCount < maxRetries) {
                      retryCount++;
                      console.log(`Retrying profile creation (${retryCount}/${maxRetries})...`);
                      setTimeout(fetchProfile, 1000 * retryCount);
                      return;
                    }
                    return;
                  }

                  if (newProfile) {
                    console.log('Profile created successfully:', newProfile);
                    setUser({
                      id: newProfile.user_id,
                      name: newProfile.name,
                      email: newProfile.email,
                      type: newProfile.user_type,
                      avatar: newProfile.avatar_url
                    });
                  }
                } else {
                  console.error('Unexpected profile error:', error);
                }
                return;
              }

              if (profile) {
                console.log('Profile found:', profile);
                setUser({
                  id: profile.user_id,
                  name: profile.name,
                  email: profile.email,
                  type: profile.user_type,
                  avatar: profile.avatar_url
                });
              }
            } catch (err) {
              console.error('Unexpected error fetching profile:', err);
            }
          };
          
          // Add a small delay to ensure the trigger has time to run
          setTimeout(fetchProfile, 500);
        } else {
          console.log('No user session, clearing user data');
          setUser(null);
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      console.log('Attempting login for:', email);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        console.error('Login error:', error);
        throw error;
      }
      
      // Login successful - the auth state change will handle setting the user
      console.log('Login successful:', data.user?.email);
      console.log('User metadata:', data.user?.user_metadata);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, type: UserType) => {
    setIsLoading(true);
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      console.log('Signing up user:', { name, email, type });
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            name: name,
            user_type: type
          }
        }
      });
      
      if (error) {
        console.error('Signup error:', error);
        throw error;
      }
      
      console.log('Signup data:', data);
      
      // If signup is successful but email confirmation is required
      if (data.user && !data.session) {
        console.log('Please check your email for confirmation link');
        // Don't throw error, just show message
        return { message: 'Please check your email for confirmation link' };
      }
      
      // If signup is successful and we have a session, the trigger should create the profile
      if (data.user && data.session) {
        console.log('User signed up successfully with session');
        // The auth state change will handle profile creation
      }
      
      return { success: true, user: data.user };
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setSession(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading, session }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};