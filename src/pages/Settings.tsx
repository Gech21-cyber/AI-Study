import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Moon, 
  Sun, 
  Shield, 
  Info, 
  LogOut, 
  Trash2, 
  ArrowRight,
  Volume2,
  Eye,
  Lock
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Settings = () => {
  const { user, setUser } = useApp();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [reminderTime, setReminderTime] = useState(30);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      // Handle logout logic here
      alert('Logged out successfully!');
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Handle delete account logic here
      alert('Account deleted successfully!');
    }
  };

  const handleEditProfile = () => {
    const newName = prompt('Enter your name:', user.name);
    const newDepartment = prompt('Enter your department:', user.department);
    
    if (newName && newDepartment) {
      setUser({
        ...user,
        name: newName,
        department: newDepartment
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">Settings</h1>
        
        {/* Profile Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <SettingsIcon size={20} className="text-blue-500 mr-2" />
            Profile Settings
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Name</p>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
              <button
                onClick={handleEditProfile}
                className="text-blue-600 hover:text-blue-800"
              >
                Edit
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">UID</p>
                <p className="text-sm text-gray-600">{user.uid}</p>
              </div>
              <span className="text-gray-400">Read only</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Department</p>
                <p className="text-sm text-gray-600">{user.department}</p>
              </div>
              <button
                onClick={handleEditProfile}
                className="text-blue-600 hover:text-blue-800"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Bell size={20} className="text-yellow-500 mr-2" />
            Notification Settings
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Bell size={20} className="text-gray-600" />
                <span>Enable notifications</span>
              </label>
              <input 
                type="checkbox" 
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Volume2 size={20} className="text-gray-600" />
                <span>Notification sound</span>
              </label>
              <input 
                type="checkbox" 
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <label className="block mb-2 font-medium">Reminder time before deadline</label>
              <div className="flex items-center gap-3">
                <input 
                  type="range" 
                  min="5" 
                  max="120" 
                  step="5" 
                  value={reminderTime}
                  onChange={(e) => setReminderTime(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-semibold w-12 text-center">{reminderTime} min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Moon size={20} className="text-purple-500 mr-2" />
            Appearance
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Sun size={20} className="text-yellow-500" />
                <span>Light Mode</span>
              </label>
              <input 
                type="radio" 
                name="theme" 
                checked={!darkMode}
                onChange={() => setDarkMode(false)}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Moon size={20} className="text-purple-500" />
                <span>Dark Mode</span>
              </label>
              <input 
                type="radio" 
                name="theme" 
                checked={darkMode}
                onChange={() => setDarkMode(true)}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <SettingsIcon size={20} className="text-gray-500" />
                <span>System Default</span>
              </label>
              <input 
                type="radio" 
                name="theme" 
                onChange={() => setDarkMode(false)}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Shield size={20} className="text-green-500 mr-2" />
            Privacy & Security
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Lock size={20} className="text-gray-600" />
                <span>Auto-lock app</span>
              </label>
              <input 
                type="checkbox" 
                checked={privacyMode}
                onChange={(e) => setPrivacyMode(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Eye size={20} className="text-gray-600" />
                <span>Hide sensitive information</span>
              </label>
              <input 
                type="checkbox" 
                checked={privacyMode}
                onChange={(e) => setPrivacyMode(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <Cloud size={20} className="text-gray-600" />
                <span>Auto-sync data</span>
              </label>
              <input 
                type="checkbox" 
                checked={autoSync}
                onChange={(e) => setAutoSync(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Info size={20} className="text-blue-500 mr-2" />
            Account Actions
          </h2>
          
          <div className="space-y-3">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <LogOut size={20} className="text-red-500" />
                <span className="text-red-700 font-medium">Log Out</span>
              </div>
              <ArrowRight size={18} className="text-red-500" />
            </button>
            
            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Trash2 size={20} className="text-red-500" />
                <span className="text-red-700 font-medium">Delete Account</span>
              </div>
              <ArrowRight size={18} className="text-red-500" />
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Info size={20} className="text-blue-500 mr-2" />
            App Information
          </h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Version</span>
              <span className="font-semibold">v1.0.0 (MIT-G2)</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Developer</span>
              <span className="font-semibold">MIT IT G2 Team</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Department</span>
              <span className="font-semibold">Information Technology</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Last Updated</span>
              <span className="font-semibold">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;