// // // import React, { useState } from 'react';

// // // const SettingsModal = ({ userData, onClose }) => {
// // //   const [settings, setSettings] = useState({
// // //     notifications: true,
// // //     emailUpdates: false,
// // //     darkMode: true,
// // //     language: 'english'
// // //   });

// // //   const handleSave = () => {
// // //     // Save settings logic would go here
// // //     console.log('Saving settings:', settings);
// // //     onClose();
// // //   };

// // //   return (
// // //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// // //       <div className="bg-[#1c1c1c] rounded-lg w-full max-w-md border border-emerald-600">
// // //         <div className="p-6">
// // //           <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
          
// // //           <div className="space-y-4">
// // //             {/* Notification Settings */}
// // //             <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
// // //               <div>
// // //                 <h4 className="text-white font-medium">Push Notifications</h4>
// // //                 <p className="text-gray-400 text-sm">Receive task notifications</p>
// // //               </div>
// // //               <button
// // //                 onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
// // //                 className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
// // //                   settings.notifications ? 'bg-emerald-600' : 'bg-gray-600'
// // //                 }`}
// // //               >
// // //                 <span
// // //                   className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
// // //                     settings.notifications ? 'translate-x-6' : 'translate-x-1'
// // //                   }`}
// // //                 />
// // //               </button>
// // //             </div>

// // //             {/* Email Updates */}
// // //             <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
// // //               <div>
// // //                 <h4 className="text-white font-medium">Email Updates</h4>
// // //                 <p className="text-gray-400 text-sm">Receive weekly reports</p>
// // //               </div>
// // //               <button
// // //                 onClick={() => setSettings(prev => ({ ...prev, emailUpdates: !prev.emailUpdates }))}
// // //                 className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
// // //                   settings.emailUpdates ? 'bg-emerald-600' : 'bg-gray-600'
// // //                 }`}
// // //               >
// // //                 <span
// // //                   className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
// // //                     settings.emailUpdates ? 'translate-x-6' : 'translate-x-1'
// // //                   }`}
// // //                 />
// // //               </button>
// // //             </div>

// // //             {/* Language Selection */}
// // //             <div className="p-3 bg-[#2a2a2a] rounded-lg">
// // //               <label className="text-white font-medium block mb-2">Language</label>
// // //               <select
// // //                 value={settings.language}
// // //                 onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
// // //                 className="w-full bg-[#1c1c1c] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// // //               >
// // //                 <option value="english">English</option>
// // //                 <option value="spanish">Spanish</option>
// // //                 <option value="french">French</option>
// // //                 <option value="german">German</option>
// // //               </select>
// // //             </div>
// // //           </div>

// // //           <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-700">
// // //             <button
// // //               onClick={onClose}
// // //               className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
// // //             >
// // //               Cancel
// // //             </button>
// // //             <button
// // //               onClick={handleSave}
// // //               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors"
// // //             >
// // //               Save Changes
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SettingsModal;
// // import React, { useState, useEffect } from 'react';
// // import { FiUser, FiBell, FiLock, FiPalette, FiEye, FiEyeOff, FiSave, FiX } from 'react-icons/fi';

// // const SettingsModal = ({ userData, onClose }) => {
// //   const [activeTab, setActiveTab] = useState('profile');
// //   const [settings, setSettings] = useState({
// //     profile: {
// //       name: userData?.name || '',
// //       email: userData?.email || '',
// //       phone: userData?.phone || '',
// //       age: userData?.age || '',
// //       fatherName: userData?.fatherName || ''
// //     },
// //     security: {
// //       currentPassword: '',
// //       newPassword: '',
// //       confirmPassword: '',
// //       twoFactorAuth: false
// //     },
// //     preferences: {
// //       notifications: {
// //         email: true,
// //         push: true,
// //         sms: false,
// //         taskAssigned: true,
// //         taskCompleted: true,
// //         taskDue: true
// //       },
// //       theme: 'dark',
// //       language: 'english',
// //       timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
// //       autoSave: true,
// //       compactView: false
// //     },
// //     appearance: {
// //       theme: 'dark',
// //       fontSize: 'medium',
// //       density: 'comfortable',
// //       sidebar: 'expanded'
// //     }
// //   });

// //   const [showPassword, setShowPassword] = useState({
// //     current: false,
// //     new: false,
// //     confirm: false
// //   });
// //   const [isSaving, setIsSaving] = useState(false);
// //   const [saveStatus, setSaveStatus] = useState('');

// //   // Load saved settings from localStorage
// //   useEffect(() => {
// //     const savedSettings = localStorage.getItem(`userSettings_${userData?.id}`);
// //     if (savedSettings) {
// //       setSettings(prev => ({
// //         ...prev,
// //         ...JSON.parse(savedSettings)
// //       }));
// //     }
// //   }, [userData?.id]);

// //   const handleSave = async () => {
// //     setIsSaving(true);
// //     setSaveStatus('saving');

// //     try {
// //       // Simulate API call
// //       await new Promise(resolve => setTimeout(resolve, 1000));
      
// //       // Save to localStorage
// //       localStorage.setItem(`userSettings_${userData?.id}`, JSON.stringify(settings));
      
// //       // Update user data if profile changed
// //       if (activeTab === 'profile') {
// //         const users = JSON.parse(localStorage.getItem('users')) || [];
// //         const updatedUsers = users.map(user => 
// //           user.id === userData.id 
// //             ? { ...user, ...settings.profile }
// //             : user
// //         );
// //         localStorage.setItem('users', JSON.stringify(updatedUsers));

// //         // Update logged in user
// //         const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
// //         if (loggedInUser) {
// //           localStorage.setItem('loggedInUser', JSON.stringify({
// //             ...loggedInUser,
// //             data: { ...loggedInUser.data, ...settings.profile }
// //           }));
// //         }
// //       }

// //       setSaveStatus('success');
// //       setTimeout(() => {
// //         onClose();
// //       }, 1500);
// //     } catch (error) {
// //       setSaveStatus('error');
// //     } finally {
// //       setIsSaving(false);
// //     }
// //   };

// //   const handleChange = (section, field, value) => {
// //     setSettings(prev => ({
// //       ...prev,
// //       [section]: {
// //         ...prev[section],
// //         [field]: value
// //       }
// //     }));
// //   };

// //   const handleNestedChange = (section, subSection, field, value) => {
// //     setSettings(prev => ({
// //       ...prev,
// //       [section]: {
// //         ...prev[section],
// //         [subSection]: {
// //           ...prev[section][subSection],
// //           [field]: value
// //         }
// //       }
// //     }));
// //   };

// //   const togglePasswordVisibility = (field) => {
// //     setShowPassword(prev => ({
// //       ...prev,
// //       [field]: !prev[field]
// //     }));
// //   };

// //   const resetToDefaults = () => {
// //     if (window.confirm('Are you sure you want to reset all settings to default?')) {
// //       setSettings({
// //         profile: {
// //           name: userData?.name || '',
// //           email: userData?.email || '',
// //           phone: userData?.phone || '',
// //           age: userData?.age || '',
// //           fatherName: userData?.fatherName || ''
// //         },
// //         security: {
// //           currentPassword: '',
// //           newPassword: '',
// //           confirmPassword: '',
// //           twoFactorAuth: false
// //         },
// //         preferences: {
// //           notifications: {
// //             email: true,
// //             push: true,
// //             sms: false,
// //             taskAssigned: true,
// //             taskCompleted: true,
// //             taskDue: true
// //           },
// //           theme: 'dark',
// //           language: 'english',
// //           timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
// //           autoSave: true,
// //           compactView: false
// //         },
// //         appearance: {
// //           theme: 'dark',
// //           fontSize: 'medium',
// //           density: 'comfortable',
// //           sidebar: 'expanded'
// //         }
// //       });
// //     }
// //   };

// //   const tabs = [
// //     { id: 'profile', label: 'Profile', icon: FiUser },
// //     { id: 'security', label: 'Security', icon: FiLock },
// //     { id: 'preferences', label: 'Preferences', icon: FiBell },
// //     { id: 'appearance', label: 'Appearance', icon: FiPalette }
// //   ];

// //   const renderProfileTab = () => (
// //     <div className="space-y-6">
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Full Name</label>
// //           <input
// //             type="text"
// //             value={settings.profile.name}
// //             onChange={(e) => handleChange('profile', 'name', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           />
// //         </div>
// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Email</label>
// //           <input
// //             type="email"
// //             value={settings.profile.email}
// //             onChange={(e) => handleChange('profile', 'email', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           />
// //         </div>
// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Phone</label>
// //           <input
// //             type="tel"
// //             value={settings.profile.phone}
// //             onChange={(e) => handleChange('profile', 'phone', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           />
// //         </div>
// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Age</label>
// //           <input
// //             type="number"
// //             value={settings.profile.age}
// //             onChange={(e) => handleChange('profile', 'age', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           />
// //         </div>
// //         <div className="md:col-span-2">
// //           <label className="text-sm text-gray-300 mb-2 block">Father's Name</label>
// //           <input
// //             type="text"
// //             value={settings.profile.fatherName}
// //             onChange={(e) => handleChange('profile', 'fatherName', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const renderSecurityTab = () => (
// //     <div className="space-y-6">
// //       <div className="space-y-4">
// //         <div className="relative">
// //           <label className="text-sm text-gray-300 mb-2 block">Current Password</label>
// //           <div className="relative">
// //             <input
// //               type={showPassword.current ? "text" : "password"}
// //               value={settings.security.currentPassword}
// //               onChange={(e) => handleChange('security', 'currentPassword', e.target.value)}
// //               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
// //             />
// //             <button
// //               type="button"
// //               onClick={() => togglePasswordVisibility('current')}
// //               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
// //             >
// //               {showPassword.current ? <FiEyeOff /> : <FiEye />}
// //             </button>
// //           </div>
// //         </div>

// //         <div className="relative">
// //           <label className="text-sm text-gray-300 mb-2 block">New Password</label>
// //           <div className="relative">
// //             <input
// //               type={showPassword.new ? "text" : "password"}
// //               value={settings.security.newPassword}
// //               onChange={(e) => handleChange('security', 'newPassword', e.target.value)}
// //               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
// //             />
// //             <button
// //               type="button"
// //               onClick={() => togglePasswordVisibility('new')}
// //               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
// //             >
// //               {showPassword.new ? <FiEyeOff /> : <FiEye />}
// //             </button>
// //           </div>
// //         </div>

// //         <div className="relative">
// //           <label className="text-sm text-gray-300 mb-2 block">Confirm New Password</label>
// //           <div className="relative">
// //             <input
// //               type={showPassword.confirm ? "text" : "password"}
// //               value={settings.security.confirmPassword}
// //               onChange={(e) => handleChange('security', 'confirmPassword', e.target.value)}
// //               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
// //             />
// //             <button
// //               type="button"
// //               onClick={() => togglePasswordVisibility('confirm')}
// //               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
// //             >
// //               {showPassword.confirm ? <FiEyeOff /> : <FiEye />}
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg border border-emerald-600">
// //         <div>
// //           <h4 className="text-white font-medium">Two-Factor Authentication</h4>
// //           <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
// //         </div>
// //         <button
// //           onClick={() => handleChange('security', 'twoFactorAuth', !settings.security.twoFactorAuth)}
// //           className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
// //             settings.security.twoFactorAuth ? 'bg-emerald-600' : 'bg-gray-600'
// //           }`}
// //         >
// //           <span
// //             className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
// //               settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
// //             }`}
// //           />
// //         </button>
// //       </div>
// //     </div>
// //   );

// //   const renderPreferencesTab = () => (
// //     <div className="space-y-6">
// //       <div className="bg-[#2a2a2a] rounded-lg border border-emerald-600 p-4">
// //         <h4 className="text-white font-medium mb-4">Notification Preferences</h4>
// //         <div className="space-y-3">
// //           {Object.entries(settings.preferences.notifications).map(([key, value]) => (
// //             <div key={key} className="flex items-center justify-between">
// //               <span className="text-gray-300 capitalize">
// //                 {key.replace(/([A-Z])/g, ' $1').trim()}
// //               </span>
// //               <button
// //                 onClick={() => handleNestedChange('preferences', 'notifications', key, !value)}
// //                 className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
// //                   value ? 'bg-emerald-600' : 'bg-gray-600'
// //                 }`}
// //               >
// //                 <span
// //                   className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
// //                     value ? 'translate-x-5' : 'translate-x-1'
// //                   }`}
// //                 />
// //               </button>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Language</label>
// //           <select
// //             value={settings.preferences.language}
// //             onChange={(e) => handleChange('preferences', 'language', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           >
// //             <option value="english">English</option>
// //             <option value="spanish">Spanish</option>
// //             <option value="french">French</option>
// //             <option value="german">German</option>
// //           </select>
// //         </div>

// //         <div>
// //           <label className="text-sm text-gray-300 mb-2 block">Timezone</label>
// //           <select
// //             value={settings.preferences.timezone}
// //             onChange={(e) => handleChange('preferences', 'timezone', e.target.value)}
// //             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
// //           >
// //             <option value="auto">Auto-detect</option>
// //             <option value="UTC">UTC</option>
// //             <option value="America/New_York">EST</option>
// //             <option value="America/Los_Angeles">PST</option>
// //           </select>
// //         </div>
// //       </div>

// //       <div className="space-y-3">
// //         <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
// //           <div>
// //             <h4 className="text-white font-medium">Auto Save</h4>
// //             <p className="text-gray-400 text-sm">Automatically save changes</p>
// //           </div>
// //           <button
// //             onClick={() => handleChange('preferences', 'autoSave', !settings.preferences.autoSave)}
// //             className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
// //               settings.preferences.autoSave ? 'bg-emerald-600' : 'bg-gray-600'
// //             }`}
// //           >
// //             <span
// //               className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
// //                 settings.preferences.autoSave ? 'translate-x-5' : 'translate-x-1'
// //               }`}
// //             />
// //           </button>
// //         </div>

// //         <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
// //           <div>
// //             <h4 className="text-white font-medium">Compact View</h4>
// //             <p className="text-gray-400 text-sm">Use compact task cards</p>
// //           </div>
// //           <button
// //             onClick={() => handleChange('preferences', 'compactView', !settings.preferences.compactView)}
// //             className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
// //               settings.preferences.compactView ? 'bg-emerald-600' : 'bg-gray-600'
// //             }`}
// //           >
// //             <span
// //               className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
// //                 settings.preferences.compactView ? 'translate-x-5' : 'translate-x-1'
// //               }`}
// //             />
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const renderAppearanceTab = () => (
// //     <div className="space-y-6">
// //       <div>
// //         <label className="text-sm text-gray-300 mb-3 block">Theme</label>
// //         <div className="grid grid-cols-2 gap-3">
// //           {[
// //             { id: 'dark', name: 'Dark', color: 'bg-gray-800' },
// //             { id: 'light', name: 'Light', color: 'bg-gray-200' },
// //             { id: 'emerald', name: 'Emerald', color: 'bg-emerald-600' },
// //             { id: 'blue', name: 'Blue', color: 'bg-blue-600' }
// //           ].map(theme => (
// //             <button
// //               key={theme.id}
// //               onClick={() => handleChange('appearance', 'theme', theme.id)}
// //               className={`p-4 rounded-lg border-2 transition-all ${
// //                 settings.appearance.theme === theme.id 
// //                   ? 'border-emerald-400 ring-2 ring-emerald-400 ring-opacity-50' 
// //                   : 'border-gray-600 hover:border-gray-400'
// //               }`}
// //             >
// //               <div className={`${theme.color} w-full h-8 rounded mb-2`}></div>
// //               <span className="text-white text-sm">{theme.name}</span>
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       <div>
// //         <label className="text-sm text-gray-300 mb-2 block">Font Size</label>
// //         <div className="flex space-x-2">
// //           {['small', 'medium', 'large'].map(size => (
// //             <button
// //               key={size}
// //               onClick={() => handleChange('appearance', 'fontSize', size)}
// //               className={`flex-1 py-2 rounded-lg border transition-all ${
// //                 settings.appearance.fontSize === size 
// //                   ? 'border-emerald-400 bg-emerald-600 text-white' 
// //                   : 'border-gray-600 text-gray-300 hover:border-gray-400'
// //               }`}
// //             >
// //               {size.charAt(0).toUpperCase() + size.slice(1)}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       <div>
// //         <label className="text-sm text-gray-300 mb-2 block">Density</label>
// //         <div className="flex space-x-2">
// //           {['compact', 'comfortable', 'spacious'].map(density => (
// //             <button
// //               key={density}
// //               onClick={() => handleChange('appearance', 'density', density)}
// //               className={`flex-1 py-2 rounded-lg border transition-all ${
// //                 settings.appearance.density === density 
// //                   ? 'border-emerald-400 bg-emerald-600 text-white' 
// //                   : 'border-gray-600 text-gray-300 hover:border-gray-400'
// //               }`}
// //             >
// //               {density.charAt(0).toUpperCase() + density.slice(1)}
// //             </button>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const renderTabContent = () => {
// //     switch (activeTab) {
// //       case 'profile': return renderProfileTab();
// //       case 'security': return renderSecurityTab();
// //       case 'preferences': return renderPreferencesTab();
// //       case 'appearance': return renderAppearanceTab();
// //       default: return renderProfileTab();
// //     }
// //   };

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //       <div className="bg-[#1c1c1c] rounded-lg w-full max-w-4xl border border-emerald-600 max-h-[90vh] flex flex-col">
// //         {/* Header */}
// //         <div className="p-6 border-b border-gray-700 flex justify-between items-center">
// //           <h2 className="text-2xl font-bold text-white">Settings</h2>
// //           <button
// //             onClick={onClose}
// //             className="text-gray-400 hover:text-white transition-colors"
// //           >
// //             <FiX size={24} />
// //           </button>
// //         </div>

// //         <div className="flex flex-1 overflow-hidden">
// //           {/* Sidebar */}
// //           <div className="w-64 bg-[#2a2a2a] border-r border-gray-700 p-4">
// //             <nav className="space-y-1">
// //               {tabs.map(tab => {
// //                 const Icon = tab.icon;
// //                 return (
// //                   <button
// //                     key={tab.id}
// //                     onClick={() => setActiveTab(tab.id)}
// //                     className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
// //                       activeTab === tab.id 
// //                         ? 'bg-emerald-600 text-white' 
// //                         : 'text-gray-300 hover:bg-[#3a3a3a] hover:text-white'
// //                     }`}
// //                   >
// //                     <Icon size={18} />
// //                     <span>{tab.label}</span>
// //                   </button>
// //                 );
// //               })}
// //             </nav>
// //           </div>

// //           {/* Content */}
// //           <div className="flex-1 overflow-y-auto">
// //             <div className="p-6">
// //               {renderTabContent()}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Footer */}
// //         <div className="p-6 border-t border-gray-700 flex justify-between items-center">
// //           <button
// //             onClick={resetToDefaults}
// //             className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
// //           >
// //             Reset to Defaults
// //           </button>
          
// //           <div className="flex items-center space-x-3">
// //             {saveStatus === 'success' && (
// //               <span className="text-emerald-400 text-sm">Settings saved successfully!</span>
// //             )}
// //             {saveStatus === 'error' && (
// //               <span className="text-red-400 text-sm">Failed to save settings</span>
// //             )}
            
// //             <button
// //               onClick={onClose}
// //               className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
// //             >
// //               Cancel
// //             </button>
// //             <button
// //               onClick={handleSave}
// //               disabled={isSaving}
// //               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50"
// //             >
// //               <FiSave size={16} />
// //               <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SettingsModal;
// import React, { useState, useEffect } from 'react';

// // Fallback icons if react-icons is not available
// const FallbackIcon = ({ children }) => (
//   <span style={{ display: 'inline-block', width: '16px', height: '16px', marginRight: '8px' }}>
//     {children}
//   </span>
// );

// const SettingsModal = ({ userData, onClose }) => {
//   const [activeTab, setActiveTab] = useState('profile');
//   const [settings, setSettings] = useState({
//     profile: {
//       name: userData?.name || '',
//       email: userData?.email || '',
//       phone: userData?.phone || '',
//       age: userData?.age || '',
//       fatherName: userData?.fatherName || ''
//     },
//     security: {
//       currentPassword: '',
//       newPassword: '',
//       confirmPassword: '',
//       twoFactorAuth: false
//     },
//     preferences: {
//       notifications: {
//         email: true,
//         push: true,
//         sms: false,
//         taskAssigned: true,
//         taskCompleted: true,
//         taskDue: true
//       },
//       theme: 'dark',
//       language: 'english',
//       timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
//       autoSave: true,
//       compactView: false
//     },
//     appearance: {
//       theme: 'dark',
//       fontSize: 'medium',
//       density: 'comfortable',
//       sidebar: 'expanded'
//     }
//   });

//   const [showPassword, setShowPassword] = useState({
//     current: false,
//     new: false,
//     confirm: false
//   });
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveStatus, setSaveStatus] = useState('');

//   // Try to import react-icons, fallback to text if not available
//   const [icons, setIcons] = useState({});
  
//   useEffect(() => {
//     const loadIcons = async () => {
//       try {
//         const reactIcons = await import('react-icons/fi');
//         setIcons({
//           FiUser: reactIcons.FiUser,
//           FiBell: reactIcons.FiBell,
//           FiLock: reactIcons.FiLock,
//           FiPalette: reactIcons.FiPalette,
//           FiEye: reactIcons.FiEye,
//           FiEyeOff: reactIcons.FiEyeOff,
//           FiSave: reactIcons.FiSave,
//           FiX: reactIcons.FiX
//         });
//       } catch (error) {
//         console.warn('React-icons not available, using fallback icons');
//         setIcons({
//           FiUser: () => <FallbackIcon>👤</FallbackIcon>,
//           FiBell: () => <FallbackIcon>🔔</FallbackIcon>,
//           FiLock: () => <FallbackIcon>🔒</FallbackIcon>,
//           FiPalette: () => <FallbackIcon>🎨</FallbackIcon>,
//           FiEye: () => <FallbackIcon>👁️</FallbackIcon>,
//           FiEyeOff: () => <FallbackIcon>🚫</FallbackIcon>,
//           FiSave: () => <FallbackIcon>💾</FallbackIcon>,
//           FiX: () => <FallbackIcon>❌</FallbackIcon>
//         });
//       }
//     };

//     loadIcons();

//     // Load saved settings from localStorage
//     const savedSettings = localStorage.getItem(`userSettings_${userData?.id}`);
//     if (savedSettings) {
//       setSettings(prev => ({
//         ...prev,
//         ...JSON.parse(savedSettings)
//       }));
//     }
//   }, [userData?.id]);

//   const handleSave = async () => {
//     setIsSaving(true);
//     setSaveStatus('saving');

//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       // Save to localStorage
//       localStorage.setItem(`userSettings_${userData?.id}`, JSON.stringify(settings));
      
//       // Update user data if profile changed
//       if (activeTab === 'profile') {
//         const users = JSON.parse(localStorage.getItem('users')) || [];
//         const updatedUsers = users.map(user => 
//           user.id === userData.id 
//             ? { ...user, ...settings.profile }
//             : user
//         );
//         localStorage.setItem('users', JSON.stringify(updatedUsers));

//         // Update logged in user
//         const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
//         if (loggedInUser) {
//           localStorage.setItem('loggedInUser', JSON.stringify({
//             ...loggedInUser,
//             data: { ...loggedInUser.data, ...settings.profile }
//           }));
//         }
//       }

//       setSaveStatus('success');
//       setTimeout(() => {
//         onClose();
//       }, 1500);
//     } catch (error) {
//       setSaveStatus('error');
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleChange = (section, field, value) => {
//     setSettings(prev => ({
//       ...prev,
//       [section]: {
//         ...prev[section],
//         [field]: value
//       }
//     }));
//   };

//   const handleNestedChange = (section, subSection, field, value) => {
//     setSettings(prev => ({
//       ...prev,
//       [section]: {
//         ...prev[section],
//         [subSection]: {
//           ...prev[section][subSection],
//           [field]: value
//         }
//       }
//     }));
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPassword(prev => ({
//       ...prev,
//       [field]: !prev[field]
//     }));
//   };

//   const resetToDefaults = () => {
//     if (window.confirm('Are you sure you want to reset all settings to default?')) {
//       setSettings({
//         profile: {
//           name: userData?.name || '',
//           email: userData?.email || '',
//           phone: userData?.phone || '',
//           age: userData?.age || '',
//           fatherName: userData?.fatherName || ''
//         },
//         security: {
//           currentPassword: '',
//           newPassword: '',
//           confirmPassword: '',
//           twoFactorAuth: false
//         },
//         preferences: {
//           notifications: {
//             email: true,
//             push: true,
//             sms: false,
//             taskAssigned: true,
//             taskCompleted: true,
//             taskDue: true
//           },
//           theme: 'dark',
//           language: 'english',
//           timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
//           autoSave: true,
//           compactView: false
//         },
//         appearance: {
//           theme: 'dark',
//           fontSize: 'medium',
//           density: 'comfortable',
//           sidebar: 'expanded'
//         }
//       });
//     }
//   };

//   const tabs = [
//     { id: 'profile', label: 'Profile', icon: 'FiUser' },
//     { id: 'security', label: 'Security', icon: 'FiLock' },
//     { id: 'preferences', label: 'Preferences', icon: 'FiBell' },
//     { id: 'appearance', label: 'Appearance', icon: 'FiPalette' }
//   ];

//   const renderProfileTab = () => (
//     <div className="space-y-6">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Full Name</label>
//           <input
//             type="text"
//             value={settings.profile.name}
//             onChange={(e) => handleChange('profile', 'name', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           />
//         </div>
//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Email</label>
//           <input
//             type="email"
//             value={settings.profile.email}
//             onChange={(e) => handleChange('profile', 'email', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           />
//         </div>
//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Phone</label>
//           <input
//             type="tel"
//             value={settings.profile.phone}
//             onChange={(e) => handleChange('profile', 'phone', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           />
//         </div>
//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Age</label>
//           <input
//             type="number"
//             value={settings.profile.age}
//             onChange={(e) => handleChange('profile', 'age', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           />
//         </div>
//         <div className="md:col-span-2">
//           <label className="text-sm text-gray-300 mb-2 block">Father's Name</label>
//           <input
//             type="text"
//             value={settings.profile.fatherName}
//             onChange={(e) => handleChange('profile', 'fatherName', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           />
//         </div>
//       </div>
//     </div>
//   );

//   const renderSecurityTab = () => (
//     <div className="space-y-6">
//       <div className="space-y-4">
//         <div className="relative">
//           <label className="text-sm text-gray-300 mb-2 block">Current Password</label>
//           <div className="relative">
//             <input
//               type={showPassword.current ? "text" : "password"}
//               value={settings.security.currentPassword}
//               onChange={(e) => handleChange('security', 'currentPassword', e.target.value)}
//               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
//             />
//             <button
//               type="button"
//               onClick={() => togglePasswordVisibility('current')}
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               {showPassword.current ? (icons.FiEyeOff ? <icons.FiEyeOff /> : '👁️') : (icons.FiEye ? <icons.FiEye /> : '👁️')}
//             </button>
//           </div>
//         </div>

//         <div className="relative">
//           <label className="text-sm text-gray-300 mb-2 block">New Password</label>
//           <div className="relative">
//             <input
//               type={showPassword.new ? "text" : "password"}
//               value={settings.security.newPassword}
//               onChange={(e) => handleChange('security', 'newPassword', e.target.value)}
//               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
//             />
//             <button
//               type="button"
//               onClick={() => togglePasswordVisibility('new')}
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               {showPassword.new ? (icons.FiEyeOff ? <icons.FiEyeOff /> : '👁️') : (icons.FiEye ? <icons.FiEye /> : '👁️')}
//             </button>
//           </div>
//         </div>

//         <div className="relative">
//           <label className="text-sm text-gray-300 mb-2 block">Confirm New Password</label>
//           <div className="relative">
//             <input
//               type={showPassword.confirm ? "text" : "password"}
//               value={settings.security.confirmPassword}
//               onChange={(e) => handleChange('security', 'confirmPassword', e.target.value)}
//               className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
//             />
//             <button
//               type="button"
//               onClick={() => togglePasswordVisibility('confirm')}
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               {showPassword.confirm ? (icons.FiEyeOff ? <icons.FiEyeOff /> : '👁️') : (icons.FiEye ? <icons.FiEye /> : '👁️')}
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg border border-emerald-600">
//         <div>
//           <h4 className="text-white font-medium">Two-Factor Authentication</h4>
//           <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
//         </div>
//         <button
//           onClick={() => handleChange('security', 'twoFactorAuth', !settings.security.twoFactorAuth)}
//           className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
//             settings.security.twoFactorAuth ? 'bg-emerald-600' : 'bg-gray-600'
//           }`}
//         >
//           <span
//             className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//               settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
//             }`}
//           />
//         </button>
//       </div>
//     </div>
//   );

//   const renderPreferencesTab = () => (
//     <div className="space-y-6">
//       <div className="bg-[#2a2a2a] rounded-lg border border-emerald-600 p-4">
//         <h4 className="text-white font-medium mb-4">Notification Preferences</h4>
//         <div className="space-y-3">
//           {Object.entries(settings.preferences.notifications).map(([key, value]) => (
//             <div key={key} className="flex items-center justify-between">
//               <span className="text-gray-300 capitalize">
//                 {key.replace(/([A-Z])/g, ' $1').trim()}
//               </span>
//               <button
//                 onClick={() => handleNestedChange('preferences', 'notifications', key, !value)}
//                 className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//                   value ? 'bg-emerald-600' : 'bg-gray-600'
//                 }`}
//               >
//                 <span
//                   className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                     value ? 'translate-x-5' : 'translate-x-1'
//                   }`}
//                 />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Language</label>
//           <select
//             value={settings.preferences.language}
//             onChange={(e) => handleChange('preferences', 'language', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           >
//             <option value="english">English</option>
//             <option value="spanish">Spanish</option>
//             <option value="french">French</option>
//             <option value="german">German</option>
//           </select>
//         </div>

//         <div>
//           <label className="text-sm text-gray-300 mb-2 block">Timezone</label>
//           <select
//             value={settings.preferences.timezone}
//             onChange={(e) => handleChange('preferences', 'timezone', e.target.value)}
//             className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
//           >
//             <option value="auto">Auto-detect</option>
//             <option value="UTC">UTC</option>
//             <option value="America/New_York">EST</option>
//             <option value="America/Los_Angeles">PST</option>
//           </select>
//         </div>
//       </div>

//       <div className="space-y-3">
//         <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
//           <div>
//             <h4 className="text-white font-medium">Auto Save</h4>
//             <p className="text-gray-400 text-sm">Automatically save changes</p>
//           </div>
//           <button
//             onClick={() => handleChange('preferences', 'autoSave', !settings.preferences.autoSave)}
//             className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//               settings.preferences.autoSave ? 'bg-emerald-600' : 'bg-gray-600'
//             }`}
//           >
//             <span
//               className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                 settings.preferences.autoSave ? 'translate-x-5' : 'translate-x-1'
//               }`}
//             />
//           </button>
//         </div>

//         <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
//           <div>
//             <h4 className="text-white font-medium">Compact View</h4>
//             <p className="text-gray-400 text-sm">Use compact task cards</p>
//           </div>
//           <button
//             onClick={() => handleChange('preferences', 'compactView', !settings.preferences.compactView)}
//             className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
//               settings.preferences.compactView ? 'bg-emerald-600' : 'bg-gray-600'
//             }`}
//           >
//             <span
//               className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
//                 settings.preferences.compactView ? 'translate-x-5' : 'translate-x-1'
//               }`}
//             />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const renderAppearanceTab = () => (
//     <div className="space-y-6">
//       <div>
//         <label className="text-sm text-gray-300 mb-3 block">Theme</label>
//         <div className="grid grid-cols-2 gap-3">
//           {[
//             { id: 'dark', name: 'Dark', color: 'bg-gray-800' },
//             { id: 'light', name: 'Light', color: 'bg-gray-200' },
//             { id: 'emerald', name: 'Emerald', color: 'bg-emerald-600' },
//             { id: 'blue', name: 'Blue', color: 'bg-blue-600' }
//           ].map(theme => (
//             <button
//               key={theme.id}
//               onClick={() => handleChange('appearance', 'theme', theme.id)}
//               className={`p-4 rounded-lg border-2 transition-all ${
//                 settings.appearance.theme === theme.id 
//                   ? 'border-emerald-400 ring-2 ring-emerald-400 ring-opacity-50' 
//                   : 'border-gray-600 hover:border-gray-400'
//               }`}
//             >
//               <div className={`${theme.color} w-full h-8 rounded mb-2`}></div>
//               <span className="text-white text-sm">{theme.name}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <label className="text-sm text-gray-300 mb-2 block">Font Size</label>
//         <div className="flex space-x-2">
//           {['small', 'medium', 'large'].map(size => (
//             <button
//               key={size}
//               onClick={() => handleChange('appearance', 'fontSize', size)}
//               className={`flex-1 py-2 rounded-lg border transition-all ${
//                 settings.appearance.fontSize === size 
//                   ? 'border-emerald-400 bg-emerald-600 text-white' 
//                   : 'border-gray-600 text-gray-300 hover:border-gray-400'
//               }`}
//             >
//               {size.charAt(0).toUpperCase() + size.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <label className="text-sm text-gray-300 mb-2 block">Density</label>
//         <div className="flex space-x-2">
//           {['compact', 'comfortable', 'spacious'].map(density => (
//             <button
//               key={density}
//               onClick={() => handleChange('appearance', 'density', density)}
//               className={`flex-1 py-2 rounded-lg border transition-all ${
//                 settings.appearance.density === density 
//                   ? 'border-emerald-400 bg-emerald-600 text-white' 
//                   : 'border-gray-600 text-gray-300 hover:border-gray-400'
//               }`}
//             >
//               {density.charAt(0).toUpperCase() + density.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const renderTabContent = () => {
//     switch (activeTab) {
//       case 'profile': return renderProfileTab();
//       case 'security': return renderSecurityTab();
//       case 'preferences': return renderPreferencesTab();
//       case 'appearance': return renderAppearanceTab();
//       default: return renderProfileTab();
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-[#1c1c1c] rounded-lg w-full max-w-4xl border border-emerald-600 max-h-[90vh] flex flex-col">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 flex justify-between items-center">
//           <h2 className="text-2xl font-bold text-white">Settings</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-white transition-colors"
//           >
//             {icons.FiX ? <icons.FiX size={24} /> : '✕'}
//           </button>
//         </div>

//         <div className="flex flex-1 overflow-hidden">
//           {/* Sidebar */}
//           <div className="w-64 bg-[#2a2a2a] border-r border-gray-700 p-4">
//             <nav className="space-y-1">
//               {tabs.map(tab => (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
//                     activeTab === tab.id 
//                       ? 'bg-emerald-600 text-white' 
//                       : 'text-gray-300 hover:bg-[#3a3a3a] hover:text-white'
//                   }`}
//                 >
//                   {/* {icons[tab.icon] ? <icons[tab.icon] size={18} /> : '•'} */}
//                   <span>{tab.label}</span>
//                 </button>
//               ))}
//             </nav>
//           </div>

//           {/* Content */}
//           <div className="flex-1 overflow-y-auto">
//             <div className="p-6">
//               {renderTabContent()}
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 flex justify-between items-center">
//           <button
//             onClick={resetToDefaults}
//             className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
//           >
//             Reset to Defaults
//           </button>
          
//           <div className="flex items-center space-x-3">
//             {saveStatus === 'success' && (
//               <span className="text-emerald-400 text-sm">Settings saved successfully!</span>
//             )}
//             {saveStatus === 'error' && (
//               <span className="text-red-400 text-sm">Failed to save settings</span>
//             )}
            
//             <button
//               onClick={onClose}
//               className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleSave}
//               disabled={isSaving}
//               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50"
//             >
//               {icons.FiSave && <icons.FiSave size={16} />}
//               <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SettingsModal;
import React, { useState, useEffect } from 'react';

// Simple fallback icons using emojis
const FiUser = ({ size = 16, className = "" }) => <span className={className}>👤</span>;
const FiBell = ({ size = 16, className = "" }) => <span className={className}>🔔</span>;
const FiLock = ({ size = 16, className = "" }) => <span className={className}>🔒</span>;
const FiPalette = ({ size = 16, className = "" }) => <span className={className}>🎨</span>;
const FiEye = ({ size = 16, className = "" }) => <span className={className}>👁️</span>;
const FiEyeOff = ({ size = 16, className = "" }) => <span className={className}>🚫</span>;
const FiSave = ({ size = 16, className = "" }) => <span className={className}>💾</span>;
const FiX = ({ size = 16, className = "" }) => <span className={className}>✕</span>;

const SettingsModal = ({ userData, onClose }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    profile: {
      name: userData?.name || '',
      email: userData?.email || '',
      phone: userData?.phone || '',
      age: userData?.age || '',
      fatherName: userData?.fatherName || ''
    },
    security: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      twoFactorAuth: false
    },
    preferences: {
      notifications: {
        email: true,
        push: true,
        sms: false,
        taskAssigned: true,
        taskCompleted: true,
        taskDue: true
      },
      theme: 'dark',
      language: 'english',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      autoSave: true,
      compactView: false
    },
    appearance: {
      theme: 'dark',
      fontSize: 'medium',
      density: 'comfortable',
      sidebar: 'expanded'
    }
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Load saved settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem(`userSettings_${userData?.id}`);
    if (savedSettings) {
      const parsedSettings = JSON.parse(savedSettings);
      setSettings(prev => ({
        ...prev,
        ...parsedSettings
      }));
    }
  }, [userData?.id]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('saving');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save to localStorage
      localStorage.setItem(`userSettings_${userData?.id}`, JSON.stringify(settings));
      
      // Update user data if profile changed
      if (activeTab === 'profile') {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const updatedUsers = users.map(user => 
          user.id === userData.id 
            ? { ...user, ...settings.profile }
            : user
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));

        // Update logged in user
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (loggedInUser) {
          localStorage.setItem('loggedInUser', JSON.stringify({
            ...loggedInUser,
            data: { ...loggedInUser.data, ...settings.profile }
          }));
        }
      }

      setSaveStatus('success');
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNestedChange = (section, subSection, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subSection]: {
          ...prev[section][subSection],
          [field]: value
        }
      }
    }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        profile: {
          name: userData?.name || '',
          email: userData?.email || '',
          phone: userData?.phone || '',
          age: userData?.age || '',
          fatherName: userData?.fatherName || ''
        },
        security: {
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
          twoFactorAuth: false
        },
        preferences: {
          notifications: {
            email: true,
            push: true,
            sms: false,
            taskAssigned: true,
            taskCompleted: true,
            taskDue: true
          },
          theme: 'dark',
          language: 'english',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          autoSave: true,
          compactView: false
        },
        appearance: {
          theme: 'dark',
          fontSize: 'medium',
          density: 'comfortable',
          sidebar: 'expanded'
        }
      });
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiLock },
    { id: 'preferences', label: 'Preferences', icon: FiBell },
    { id: 'appearance', label: 'Appearance', icon: FiPalette }
  ];

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-300 mb-2 block">Full Name</label>
          <input
            type="text"
            value={settings.profile.name}
            onChange={(e) => handleChange('profile', 'name', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-300 mb-2 block">Email</label>
          <input
            type="email"
            value={settings.profile.email}
            onChange={(e) => handleChange('profile', 'email', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-300 mb-2 block">Phone</label>
          <input
            type="tel"
            value={settings.profile.phone}
            onChange={(e) => handleChange('profile', 'phone', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-300 mb-2 block">Age</label>
          <input
            type="number"
            value={settings.profile.age}
            onChange={(e) => handleChange('profile', 'age', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-gray-300 mb-2 block">Father's Name</label>
          <input
            type="text"
            value={settings.profile.fatherName}
            onChange={(e) => handleChange('profile', 'fatherName', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <label className="text-sm text-gray-300 mb-2 block">Current Password</label>
          <div className="relative">
            <input
              type={showPassword.current ? "text" : "password"}
              value={settings.security.currentPassword}
              onChange={(e) => handleChange('security', 'currentPassword', e.target.value)}
              className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('current')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword.current ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className="relative">
          <label className="text-sm text-gray-300 mb-2 block">New Password</label>
          <div className="relative">
            <input
              type={showPassword.new ? "text" : "password"}
              value={settings.security.newPassword}
              onChange={(e) => handleChange('security', 'newPassword', e.target.value)}
              className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('new')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword.new ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className="relative">
          <label className="text-sm text-gray-300 mb-2 block">Confirm New Password</label>
          <div className="relative">
            <input
              type={showPassword.confirm ? "text" : "password"}
              value={settings.security.confirmPassword}
              onChange={(e) => handleChange('security', 'confirmPassword', e.target.value)}
              className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400 pr-10"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('confirm')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword.confirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg border border-emerald-600">
        <div>
          <h4 className="text-white font-medium">Two-Factor Authentication</h4>
          <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
        </div>
        <button
          onClick={() => handleChange('security', 'twoFactorAuth', !settings.security.twoFactorAuth)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings.security.twoFactorAuth ? 'bg-emerald-600' : 'bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );

  const renderPreferencesTab = () => (
    <div className="space-y-6">
      <div className="bg-[#2a2a2a] rounded-lg border border-emerald-600 p-4">
        <h4 className="text-white font-medium mb-4">Notification Preferences</h4>
        <div className="space-y-3">
          {Object.entries(settings.preferences.notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-gray-300 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <button
                onClick={() => handleNestedChange('preferences', 'notifications', key, !value)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  value ? 'bg-emerald-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    value ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-300 mb-2 block">Language</label>
          <select
            value={settings.preferences.language}
            onChange={(e) => handleChange('preferences', 'language', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-300 mb-2 block">Timezone</label>
          <select
            value={settings.preferences.timezone}
            onChange={(e) => handleChange('preferences', 'timezone', e.target.value)}
            className="w-full bg-[#2a2a2a] border border-emerald-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="auto">Auto-detect</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">EST</option>
            <option value="America/Los_Angeles">PST</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
          <div>
            <h4 className="text-white font-medium">Auto Save</h4>
            <p className="text-gray-400 text-sm">Automatically save changes</p>
          </div>
          <button
            onClick={() => handleChange('preferences', 'autoSave', !settings.preferences.autoSave)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              settings.preferences.autoSave ? 'bg-emerald-600' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                settings.preferences.autoSave ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
          <div>
            <h4 className="text-white font-medium">Compact View</h4>
            <p className="text-gray-400 text-sm">Use compact task cards</p>
          </div>
          <button
            onClick={() => handleChange('preferences', 'compactView', !settings.preferences.compactView)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              settings.preferences.compactView ? 'bg-emerald-600' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                settings.preferences.compactView ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );

  const renderAppearanceTab = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm text-gray-300 mb-3 block">Theme</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'dark', name: 'Dark', color: 'bg-gray-800' },
            { id: 'light', name: 'Light', color: 'bg-gray-200' },
            { id: 'emerald', name: 'Emerald', color: 'bg-emerald-600' },
            { id: 'blue', name: 'Blue', color: 'bg-blue-600' }
          ].map(theme => (
            <button
              key={theme.id}
              onClick={() => handleChange('appearance', 'theme', theme.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                settings.appearance.theme === theme.id 
                  ? 'border-emerald-400 ring-2 ring-emerald-400 ring-opacity-50' 
                  : 'border-gray-600 hover:border-gray-400'
              }`}
            >
              <div className={`${theme.color} w-full h-8 rounded mb-2`}></div>
              <span className="text-white text-sm">{theme.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-300 mb-2 block">Font Size</label>
        <div className="flex space-x-2">
          {['small', 'medium', 'large'].map(size => (
            <button
              key={size}
              onClick={() => handleChange('appearance', 'fontSize', size)}
              className={`flex-1 py-2 rounded-lg border transition-all ${
                settings.appearance.fontSize === size 
                  ? 'border-emerald-400 bg-emerald-600 text-white' 
                  : 'border-gray-600 text-gray-300 hover:border-gray-400'
              }`}
            >
              {size.charAt(0).toUpperCase() + size.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-300 mb-2 block">Density</label>
        <div className="flex space-x-2">
          {['compact', 'comfortable', 'spacious'].map(density => (
            <button
              key={density}
              onClick={() => handleChange('appearance', 'density', density)}
              className={`flex-1 py-2 rounded-lg border transition-all ${
                settings.appearance.density === density 
                  ? 'border-emerald-400 bg-emerald-600 text-white' 
                  : 'border-gray-600 text-gray-300 hover:border-gray-400'
              }`}
            >
              {density.charAt(0).toUpperCase() + density.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab();
      case 'security': return renderSecurityTab();
      case 'preferences': return renderPreferencesTab();
      case 'appearance': return renderAppearanceTab();
      default: return renderProfileTab();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1c1c1c] rounded-lg w-full max-w-4xl border border-emerald-600 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FiX />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 bg-[#2a2a2a] border-r border-gray-700 p-4">
            <nav className="space-y-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-emerald-600 text-white' 
                        : 'text-gray-300 hover:bg-[#3a3a3a] hover:text-white'
                    }`}
                  >
                    <Icon />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 flex justify-between items-center">
          <button
            onClick={resetToDefaults}
            className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Reset to Defaults
          </button>
          
          <div className="flex items-center space-x-3">
            {saveStatus === 'success' && (
              <span className="text-emerald-400 text-sm">Settings saved successfully!</span>
            )}
            {saveStatus === 'error' && (
              <span className="text-red-400 text-sm">Failed to save settings</span>
            )}
            
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50"
            >
              <FiSave />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;