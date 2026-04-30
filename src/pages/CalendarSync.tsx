import { useState } from 'react';
import { Calendar, Cloud, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

const CalendarSync = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  interface CalendarAccount {
    id: number;
    name: string;
    synced: boolean;
    lastSync: Date | null;
  }

  const [calendarAccounts, setCalendarAccounts] = useState<CalendarAccount[]>([
    { id: 1, name: 'Google Calendar', synced: false, lastSync: null },
    { id: 2, name: 'Apple Calendar', synced: false, lastSync: null },
    { id: 3, name: 'Outlook Calendar', synced: false, lastSync: null },
  ]);

  const handleSync = (accountId: number) => {
    setIsSyncing(true);
    
    // Simulate sync process
    setTimeout(() => {
      setCalendarAccounts(prev => 
        prev.map(account => 
          account.id === accountId 
            ? { ...account, synced: true, lastSync: new Date() }
            : account
        )
      );
      setIsSyncing(false);
    }, 2000);
  };

  const handleFullSync = () => {
    setIsSyncing(true);
    
    // Simulate full sync process
    setTimeout(() => {
      setCalendarAccounts(prev => 
        prev.map(account => 
          ({ ...account, synced: true, lastSync: new Date() })
        )
      );
      setIsSyncing(false);
    }, 3000);
  };

  const handleDisconnect = (accountId: number) => {
    setCalendarAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, synced: false, lastSync: null }
          : account
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">Calendar Sync</h1>
        
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-center mb-4">
            <Calendar size={48} className="text-blue-600" />
          </div>
          <p className="text-center text-gray-600 mb-6">
            Sync your calendar accounts to automatically import events and deadlines into your study schedule.
          </p>
          
          <button
            onClick={handleFullSync}
            disabled={isSyncing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isSyncing ? (
              <> 
                <RefreshCw size={20} className="animate-spin" />
                Syncing all calendars...
              </>
            ) : (
              'Sync All Calendars'
            )}
          </button>
        </div>

        <div className="space-y-4">
          {calendarAccounts.map(account => (
            <div key={account.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Cloud size={24} className={`${account.synced ? 'text-green-500' : 'text-gray-400'}`} />
                  <div>
                    <h3 className="font-semibold">{account.name}</h3>
                    {account.synced && account.lastSync && (
                      <p className="text-sm text-gray-600">
                        Last synced: {account.lastSync.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
                {account.synced ? (
                  <CheckCircle size={20} className="text-green-500" />
                ) : (
                  <AlertCircle size={20} className="text-yellow-500" />
                )}
              </div>

              <div className="flex gap-3">
                {!account.synced ? (
                  <button
                    onClick={() => handleSync(account.id)}
                    disabled={isSyncing}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSyncing ? 'Syncing...' : 'Sync'}
                  </button>
                ) : (
                  <button
                    onClick={() => handleDisconnect(account.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                  >
                    Disconnect
                  </button>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      defaultChecked 
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Import events</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      defaultChecked 
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Import deadlines</span>
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mt-6">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <AlertCircle size={20} className="text-yellow-500" />
            Sync Settings
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  defaultChecked 
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">Auto-sync daily</span>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  defaultChecked 
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">Sync reminders</span>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  defaultChecked 
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">Sync completed tasks</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarSync;