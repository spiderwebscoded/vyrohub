import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const DebugAuth = () => {
  const [debugInfo, setDebugInfo] = useState<string[]>([]);

  const addDebugInfo = (info: string) => {
    setDebugInfo(prev => [...prev, `${new Date().toLocaleTimeString()}: ${info}`]);
  };

  const testDatabaseConnection = async () => {
    try {
      addDebugInfo('Testing database connection...');
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(5);
      
      if (error) {
        addDebugInfo(`Database error: ${error.message}`);
      } else {
        addDebugInfo(`Database connected. Found ${data?.length || 0} profiles`);
        addDebugInfo(`Sample profiles: ${JSON.stringify(data, null, 2)}`);
      }
    } catch (err) {
      addDebugInfo(`Connection error: ${err}`);
    }
  };

  const testCurrentUser = async () => {
    try {
      addDebugInfo('Testing current user...');
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error) {
        addDebugInfo(`User error: ${error.message}`);
      } else if (user) {
        addDebugInfo(`Current user: ${user.email}`);
        addDebugInfo(`User metadata: ${JSON.stringify(user.user_metadata, null, 2)}`);
        addDebugInfo(`Raw user metadata: ${JSON.stringify(user.raw_user_meta_data, null, 2)}`);
      } else {
        addDebugInfo('No user logged in');
      }
    } catch (err) {
      addDebugInfo(`User test error: ${err}`);
    }
  };

  const testProfileQuery = async () => {
    try {
      addDebugInfo('Testing profile query...');
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        addDebugInfo('No user to test profile query');
        return;
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) {
        addDebugInfo(`Profile query error: ${error.message} (Code: ${error.code})`);
      } else {
        addDebugInfo(`Profile found: ${JSON.stringify(profile, null, 2)}`);
      }
    } catch (err) {
      addDebugInfo(`Profile query test error: ${err}`);
    }
  };

  const clearDebug = () => {
    setDebugInfo([]);
  };

  return (
    <Card className="p-4 m-4">
      <h3 className="text-lg font-semibold mb-4">Debug Authentication</h3>
      <div className="space-x-2 mb-4">
        <Button onClick={testDatabaseConnection}>Test DB Connection</Button>
        <Button onClick={testCurrentUser}>Test Current User</Button>
        <Button onClick={testProfileQuery}>Test Profile Query</Button>
        <Button onClick={clearDebug} variant="outline">Clear</Button>
      </div>
      <div className="bg-gray-100 p-3 rounded max-h-96 overflow-y-auto">
        {debugInfo.length === 0 ? (
          <p className="text-gray-500">Click a button to start debugging...</p>
        ) : (
          debugInfo.map((info, index) => (
            <div key={index} className="text-sm font-mono mb-1">
              {info}
            </div>
          ))
        )}
      </div>
    </Card>
  );
};
