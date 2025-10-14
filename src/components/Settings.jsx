// import React, { useState } from 'react';
// import PropTypes from 'prop-types';

// const Settings = ({ currentUser, onSettingsUpdate }) => {
//   const [settings, setSettings] = useState({
//     name: currentUser.name,
//     email: currentUser.email,
//     notifications: currentUser.notifications || true,
//     theme: currentUser.theme || 'dark'
//   });

//   const [isSaved, setIsSaved] = useState(false);

//   const handleChange = (field, value) => {
//     setSettings(prev => ({
//       ...prev,
//       [field]: value
//     }));
//     setIsSaved(false);
//   };

//   const handleSave = () => {
//     onSettingsUpdate(settings);
//     setIsSaved(true);
//     setTimeout(() => setIsSaved(false), 3000);
//   };

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700">
//         <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
        
//         {/* Profile Settings */}
//         <div className="mb-8">
//           <h3 className="text-lg font-semibold text-white mb-4">Profile</h3>
//           <div className="space-y-4">
//             <div>
//               <label className="block text-gray-300 text-sm font-medium mb-2">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 value={settings.name}
//                 onChange={(e) => handleChange('name', e.target.value)}
//                 className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
//               />
//             </div>
            
//             <div>
//               <label className="block text-gray-300 text-sm font-medium mb-2">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={settings.email}
//                 onChange={(e) => handleChange('email', e.target.value)}
//                 className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Preferences */}
//         <div className="mb-8">
//           <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
//           <div className="space-y-4">
//             <div className="flex items-center justify-between">
//               <div>
//                 <label className="block text-gray-300 text-sm font-medium mb-1">
//                   Notifications
//                 </label>
//                 <p className="text-gray-400 text-sm">Receive task notifications</p>
//               </div>
//               <button
//                 onClick={() => handleChange('notifications', !settings.notifications)}
//                 className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//                   settings.notifications ? 'bg-blue-600' : 'bg-gray-600'
//                 }`}
//               >
//                 <span
//                   className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//                     settings.notifications ? 'translate-x-6' : 'translate-x-1'
//                   }`}
//                 />
//               </button>
//             </div>

//             <div>
//               <label className="block text-gray-300 text-sm font-medium mb-2">
//                 Theme
//               </label>
//               <select
//                 value={settings.theme}
//                 onChange={(e) => handleChange('theme', e.target.value)}
//                 className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
//               >
//                 <option value="dark">Dark</option>
//                 <option value="light">Light</option>
//                 <option value="system">System</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Save Button */}
//         <div className="flex items-center justify-between">
//           <div>
//             {isSaved && (
//               <span className="text-green-400 text-sm flex items-center">
//                 <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 Settings saved successfully!
//               </span>
//             )}
//           </div>
//           <button
//             onClick={handleSave}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
//           >
//             Save Changes
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// Settings.propTypes = {
//   currentUser: PropTypes.object.isRequired,
//   onSettingsUpdate: PropTypes.func.isRequired
// };

// export default Settings;
import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Settings = ({ currentUser, onSettingsUpdate }) => {
  const [settings, setSettings] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    notifications: currentUser?.notifications !== false,
    theme: currentUser?.theme || 'dark'
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
    setIsSaved(false);
  };

  const handleSave = () => {
    onSettingsUpdate(settings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
        
        {/* Profile Settings */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                value={settings.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Notifications
                </label>
                <p className="text-gray-400 text-sm">Receive task notifications</p>
              </div>
              <button
                onClick={() => handleChange('notifications', !settings.notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.notifications ? 'bg-blue-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Theme
              </label>
              <select
                value={settings.theme}
                onChange={(e) => handleChange('theme', e.target.value)}
                className="w-full bg-[#3a3a3a] border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between">
          <div>
            {isSaved && (
              <span className="text-green-400 text-sm flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Settings saved successfully!
              </span>
            )}
          </div>
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

Settings.propTypes = {
  currentUser: PropTypes.object.isRequired,
  onSettingsUpdate: PropTypes.func.isRequired
};

export default Settings;