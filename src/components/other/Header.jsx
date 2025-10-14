// // // // import React, { useState } from 'react';
// // // // import { useNavigate } from 'react-router-dom';
// // // // import PropTypes from 'prop-types';
// // // // import { FiLogOut, FiUser, FiBell, FiSettings } from 'react-icons/fi';

// // // // const Header = ({ changeUser, data }) => {
// // // //   const navigate = useNavigate();
// // // //   const [showDropdown, setShowDropdown] = useState(false);
// // // //   const [notifications, setNotifications] = useState([
// // // //     { id: 1, text: 'Task "UI Design" is due tomorrow', read: false },
// // // //     { id: 2, text: 'New employee registered', read: true }
// // // //   ]);
  
// // // //   const unreadCount = notifications.filter(n => !n.read).length;
// // // //   const username = data?.name || 'Admin';

// // // //   const logOutUser = () => {
// // // //     localStorage.removeItem('loggedInUser');
// // // //     changeUser(null);
// // // //     navigate('/');
// // // //   };

// // // //   const markAsRead = (id) => {
// // // //     setNotifications(notifications.map(n => 
// // // //       n.id === id ? { ...n, read: true } : n
// // // //     ));
// // // //   };

// // // //   return (
// // // //     <header className="bg-[#1c1c1c] text-white p-4 rounded-lg mb-6">
// // // //       <div className="flex items-center justify-between">
// // // //         <div>
// // // //           <h1 className="text-2xl font-bold">Task Management System</h1>
// // // //           <p className="text-gray-400 mt-1">
// // // //             Hello, <span className="text-emerald-400">{username}</span> 👋
// // // //           </p>
// // // //         </div>
        
// // // //         <div className="flex items-center space-x-4">
// // // //           <div className="relative">
// // // //             <button 
// // // //               className="p-2 rounded-full hover:bg-[#2a2a2a] relative"
// // // //               onClick={() => setShowDropdown(false)}
// // // //             >
// // // //               <FiBell className="text-xl" />
// // // //               {unreadCount > 0 && (
// // // //                 <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
// // // //                   {unreadCount}
// // // //                 </span>
// // // //               )}
// // // //             </button>
            
// // // //             {showDropdown && (
// // // //               <div className="absolute right-0 mt-2 w-72 bg-[#2a2a2a] rounded-lg shadow-xl z-10">
// // // //                 <div className="p-3 border-b border-gray-700">
// // // //                   <h3 className="font-semibold">Notifications</h3>
// // // //                 </div>
// // // //                 <div className="max-h-60 overflow-y-auto">
// // // //                   {notifications.length === 0 ? (
// // // //                     <p className="p-4 text-gray-400 text-center">No notifications</p>
// // // //                   ) : (
// // // //                     notifications.map(notification => (
// // // //                       <div
// // // //                         key={notification.id}
// // // //                         className={`p-3 border-b border-gray-700 hover:bg-[#3a3a3a] cursor-pointer ${
// // // //                           !notification.read ? 'bg-[#1e2a38]' : ''
// // // //                         }`}
// // // //                         onClick={() => markAsRead(notification.id)}
// // // //                       >
// // // //                         <div className="flex justify-between">
// // // //                           <p>{notification.text}</p>
// // // //                           {!notification.read && (
// // // //                             <span className="bg-emerald-500 rounded-full w-2 h-2 self-center"></span>
// // // //                           )}
// // // //                         </div>
// // // //                         <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
// // // //                       </div>
// // // //                     ))
// // // //                   )}
// // // //                 </div>
// // // //                 <div className="p-3 text-center text-emerald-400 hover:bg-[#3a3a3a] cursor-pointer">
// // // //                   Mark all as read
// // // //                 </div>
// // // //               </div>
// // // //             )}
// // // //           </div>
          
// // // //           <div className="relative">
// // // //             <button 
// // // //               className="flex items-center space-x-2 group"
// // // //               onClick={() => setShowDropdown(!showDropdown)}
// // // //             >
// // // //               <div className="bg-emerald-600 rounded-full w-10 h-10 flex items-center justify-center">
// // // //                 {username.charAt(0)}
// // // //               </div>
// // // //               <span className="hidden md:inline font-medium">{username}</span>
// // // //             </button>
            
// // // //             {showDropdown && (
// // // //               <div className="absolute right-0 mt-2 w-48 bg-[#2a2a2a] rounded-lg shadow-xl z-10">
// // // //                 <div className="p-3 border-b border-gray-700 flex items-center">
// // // //                   <div className="bg-emerald-600 rounded-full w-8 h-8 flex items-center justify-center mr-2">
// // // //                     {username.charAt(0)}
// // // //                   </div>
// // // //                   <div>
// // // //                     <p className="font-medium">{username}</p>
// // // //                     <p className="text-xs text-gray-400">{data?.role || 'Admin'}</p>
// // // //                   </div>
// // // //                 </div>
// // // //                 <button className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center">
// // // //                   <FiUser className="mr-2" /> Profile
// // // //                 </button>
// // // //                 <button className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center">
// // // //                   <FiSettings className="mr-2" /> Settings
// // // //                 </button>
// // // //                 <button 
// // // //                   onClick={logOutUser}
// // // //                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center border-t border-gray-700 text-red-400"
// // // //                 >
// // // //                   <FiLogOut className="mr-2" /> Log Out
// // // //                 </button>
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </header>
// // // //   );
// // // // };

// // // // Header.propTypes = {
// // // //   changeUser: PropTypes.func.isRequired,
// // // //   data: PropTypes.object,
// // // // };

// // // // export default Header;
// // // import React, { useState } from 'react';
// // // import { FiLogOut, FiUser, FiBell, FiSettings } from 'react-icons/fi';

// // // const Header = ({ data, onLogout }) => {
// // //   const [showDropdown, setShowDropdown] = useState(false);
// // //   const username = data?.name || 'User';

// // //   return (
// // //     <header className="bg-[#1c1c1c] text-white p-4 rounded-lg mb-6">
// // //       <div className="flex items-center justify-between">
// // //         <div>
// // //           <h1 className="text-2xl font-bold">TaskFlow System</h1>
// // //           <p className="text-gray-400 mt-1">
// // //             Welcome, <span className="text-emerald-400">{username}</span> 👋
// // //           </p>
// // //         </div>
        
// // //         <div className="flex items-center space-x-4">
// // //           <button className="p-2 rounded-full hover:bg-[#2a2a2a]">
// // //             <FiBell className="text-xl" />
// // //           </button>
          
// // //           <div className="relative">
// // //             <button 
// // //               className="flex items-center space-x-2 group"
// // //               onClick={() => setShowDropdown(!showDropdown)}
// // //             >
// // //               <div className="bg-emerald-600 rounded-full w-10 h-10 flex items-center justify-center">
// // //                 {username.charAt(0).toUpperCase()}
// // //               </div>
// // //               <span className="font-medium">{username}</span>
// // //             </button>
            
// // //             {showDropdown && (
// // //               <div className="absolute right-0 mt-2 w-48 bg-[#2a2a2a] rounded-lg shadow-xl z-10 border border-emerald-600">
// // //                 <div className="p-3 border-b border-gray-700 flex items-center">
// // //                   <div className="bg-emerald-600 rounded-full w-8 h-8 flex items-center justify-center mr-2">
// // //                     {username.charAt(0).toUpperCase()}
// // //                   </div>
// // //                   <div>
// // //                     <p className="font-medium">{username}</p>
// // //                     <p className="text-xs text-gray-400">{data?.role || 'User'}</p>
// // //                   </div>
// // //                 </div>
// // //                 <button className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center">
// // //                   <FiUser className="mr-2" /> Profile
// // //                 </button>
// // //                 <button className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center">
// // //                   <FiSettings className="mr-2" /> Settings
// // //                 </button>
// // //                 <button 
// // //                   onClick={onLogout}
// // //                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center border-t border-gray-700 text-red-400"
// // //                 >
// // //                   <FiLogOut className="mr-2" /> Log Out
// // //                 </button>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </header>
// // //   );
// // // };

// // // export default Header;
// // import React, { useState } from 'react';
// // import { FiLogOut, FiUser, FiBell, FiSettings } from 'react-icons/fi';

// // const Header = ({ data, onLogout, onShowProfile, onShowSettings }) => {
// //   const [showDropdown, setShowDropdown] = useState(false);
// //   const [showNotifications, setShowNotifications] = useState(false);
// //   const username = data?.name || 'User';

// //   const notifications = [
// //     { id: 1, text: 'Task "UI Design" is due tomorrow', read: false, time: '2 hours ago' },
// //     { id: 2, text: 'New task assigned to you', read: true, time: '1 day ago' },
// //     { id: 3, text: 'Project meeting at 3:00 PM', read: true, time: '2 days ago' }
// //   ];

// //   const unreadCount = notifications.filter(n => !n.read).length;

// //   const handleProfileClick = () => {
// //     setShowDropdown(false);
// //     if (onShowProfile) {
// //       onShowProfile();
// //     } else {
// //       // Default behavior if no handler provided
// //       alert('Profile view would open here');
// //     }
// //   };

// //   const handleSettingsClick = () => {
// //     setShowDropdown(false);
// //     if (onShowSettings) {
// //       onShowSettings();
// //     } else {
// //       // Default behavior if no handler provided
// //       alert('Settings would open here');
// //     }
// //   };

// //   const handleNotificationClick = (id) => {
// //     // Mark notification as read
// //     console.log('Notification clicked:', id);
// //     setShowNotifications(false);
// //   };

// //   const markAllAsRead = () => {
// //     console.log('Mark all notifications as read');
// //     setShowNotifications(false);
// //   };

// //   return (
// //     <header className="bg-[#1c1c1c] text-white p-4 rounded-lg mb-6">
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-2xl font-bold">TaskFlow System</h1>
// //           <p className="text-gray-400 mt-1">
// //             Hello, <span className="text-emerald-400">{username}</span> 👋
// //           </p>
// //         </div>
        
// //         <div className="flex items-center space-x-4">
// //           {/* Notifications */}
// //           <div className="relative">
// //             <button 
// //               className="p-2 rounded-full hover:bg-[#2a2a2a] relative transition-colors"
// //               onClick={() => setShowNotifications(!showNotifications)}
// //             >
// //               <FiBell className="text-xl" />
// //               {unreadCount > 0 && (
// //                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
// //                   {unreadCount}
// //                 </span>
// //               )}
// //             </button>
            
// //             {showNotifications && (
// //               <div className="absolute right-0 mt-2 w-80 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
// //                 <div className="p-3 border-b border-gray-700">
// //                   <h3 className="font-semibold">Notifications</h3>
// //                 </div>
// //                 <div className="max-h-60 overflow-y-auto">
// //                   {notifications.length === 0 ? (
// //                     <p className="p-4 text-gray-400 text-center">No notifications</p>
// //                   ) : (
// //                     notifications.map(notification => (
// //                       <div
// //                         key={notification.id}
// //                         className={`p-3 border-b border-gray-700 hover:bg-[#3a3a3a] cursor-pointer transition-colors ${
// //                           !notification.read ? 'bg-[#1e2a38]' : ''
// //                         }`}
// //                         onClick={() => handleNotificationClick(notification.id)}
// //                       >
// //                         <div className="flex justify-between items-start">
// //                           <p className="text-sm flex-1">{notification.text}</p>
// //                           {!notification.read && (
// //                             <span className="bg-emerald-500 rounded-full w-2 h-2 ml-2 mt-1 flex-shrink-0"></span>
// //                           )}
// //                         </div>
// //                         <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
// //                       </div>
// //                     ))
// //                   )}
// //                 </div>
// //                 <div 
// //                   className="p-3 text-center text-emerald-400 hover:bg-[#3a3a3a] cursor-pointer transition-colors rounded-b-lg"
// //                   onClick={markAllAsRead}
// //                 >
// //                   Mark all as read
// //                 </div>
// //               </div>
// //             )}
// //           </div>
          
// //           {/* User Menu */}
// //           <div className="relative">
// //             <button 
// //               className="flex items-center space-x-2 group"
// //               onClick={() => {
// //                 setShowDropdown(!showDropdown);
// //                 setShowNotifications(false);
// //               }}
// //             >
// //               <div className="bg-emerald-600 rounded-full w-10 h-10 flex items-center justify-center">
// //                 {username.charAt(0).toUpperCase()}
// //               </div>
// //               <span className="font-medium hidden md:inline">{username}</span>
// //             </button>
            
// //             {showDropdown && (
// //               <div className="absolute right-0 mt-2 w-48 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
// //                 <div className="p-3 border-b border-gray-700 flex items-center">
// //                   <div className="bg-emerald-600 rounded-full w-8 h-8 flex items-center justify-center mr-2">
// //                     {username.charAt(0).toUpperCase()}
// //                   </div>
// //                   <div>
// //                     <p className="font-medium text-sm">{username}</p>
// //                     <p className="text-xs text-gray-400">{data?.role || 'User'}</p>
// //                   </div>
// //                 </div>
                
// //                 {/* Profile Button - Now Functional */}
// //                 <button 
// //                   onClick={handleProfileClick}
// //                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
// //                 >
// //                   <FiUser className="mr-2" /> Profile
// //                 </button>
                
// //                 {/* Settings Button - Now Functional */}
// //                 <button 
// //                   onClick={handleSettingsClick}
// //                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
// //                 >
// //                   <FiSettings className="mr-2" /> Settings
// //                 </button>
                
// //                 {/* Logout Button */}
// //                 <button 
// //                   onClick={() => {
// //                     setShowDropdown(false);
// //                     onLogout();
// //                   }}
// //                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors border-t border-gray-700 text-red-400"
// //                 >
// //                   <FiLogOut className="mr-2" /> Log Out
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </header>
// //   );
// // };

// // export default Header;
// import React, { useState, useEffect } from 'react';
// import { FiLogOut, FiUser, FiBell, FiSettings } from 'react-icons/fi';

// const Header = ({ data, onLogout, onShowProfile, onShowSettings }) => {
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   const username = data?.name || 'User';

//   // Load notifications from localStorage
//   useEffect(() => {
//     const savedNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
//     // Filter notifications for current user
//     const userNotifications = savedNotifications.filter(notification => 
//       notification.userId === data?.id || notification.userId === 'all'
//     );
//     setNotifications(userNotifications);
//   }, [data?.id]);

//   const unreadCount = notifications.filter(n => !n.read).length;

//   // Generate notification when task is assigned
//   const generateTaskNotification = (task, assignedTo) => {
//     const newNotification = {
//       id: Date.now().toString(),
//       userId: assignedTo,
//       type: 'task_assigned',
//       text: `New task assigned: "${task.title}"`,
//       taskId: task.id,
//       read: false,
//       time: new Date().toISOString(),
//       priority: task.priority
//     };
//     return newNotification;
//   };

//   // Generate notification when task status changes
//   const generateStatusNotification = (task, oldStatus, newStatus, changedBy) => {
//     const newNotification = {
//       id: Date.now().toString(),
//       userId: 'admin', // Notify admin about status changes
//       type: 'status_changed',
//       text: `Task "${task.title}" changed from ${oldStatus} to ${newStatus} by ${changedBy}`,
//       taskId: task.id,
//       read: false,
//       time: new Date().toISOString()
//     };
//     return newNotification;
//   };

//   const handleProfileClick = () => {
//     setShowDropdown(false);
//     if (onShowProfile) {
//       onShowProfile();
//     }
//   };

//   const handleSettingsClick = () => {
//     setShowDropdown(false);
//     if (onShowSettings) {
//       onShowSettings();
//     }
//   };

//   const handleNotificationClick = (notificationId) => {
//     // Mark notification as read
//     const updatedNotifications = notifications.map(notification =>
//       notification.id === notificationId ? { ...notification, read: true } : notification
//     );
//     setNotifications(updatedNotifications);
    
//     // Update in localStorage
//     const allNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
//     const updatedAllNotifications = allNotifications.map(notification =>
//       notification.id === notificationId ? { ...notification, read: true } : notification
//     );
//     localStorage.setItem('notifications', JSON.stringify(updatedAllNotifications));
    
//     setShowNotifications(false);
//   };

//   const markAllAsRead = () => {
//     const updatedNotifications = notifications.map(notification => ({
//       ...notification,
//       read: true
//     }));
//     setNotifications(updatedNotifications);
    
//     // Update in localStorage
//     const allNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
//     const updatedAllNotifications = allNotifications.map(notification => ({
//       ...notification,
//       read: true
//     }));
//     localStorage.setItem('notifications', JSON.stringify(updatedAllNotifications));
    
//     setShowNotifications(false);
//   };

//   const formatTime = (timeString) => {
//     const time = new Date(timeString);
//     const now = new Date();
//     const diffInHours = (now - time) / (1000 * 60 * 60);
    
//     if (diffInHours < 1) {
//       return `${Math.floor(diffInHours * 60)} minutes ago`;
//     } else if (diffInHours < 24) {
//       return `${Math.floor(diffInHours)} hours ago`;
//     } else {
//       return `${Math.floor(diffInHours / 24)} days ago`;
//     }
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'high': return 'text-red-400';
//       case 'medium': return 'text-yellow-400';
//       case 'low': return 'text-green-400';
//       default: return 'text-gray-400';
//     }
//   };

//   return (
//     <header className="bg-[#1c1c1c] text-white p-4 rounded-lg mb-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold">TaskFlow System</h1>
//           <p className="text-gray-400 mt-1">
//             Hello, <span className="text-emerald-400">{username}</span> 👋
//           </p>
//         </div>
        
//         <div className="flex items-center space-x-4">
//           {/* Notifications */}
//           <div className="relative">
//             <button 
//               className="p-2 rounded-full hover:bg-[#2a2a2a] relative transition-colors"
//               onClick={() => setShowNotifications(!showNotifications)}
//             >
//               <FiBell className="text-xl" />
//               {unreadCount > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//                   {unreadCount}
//                 </span>
//               )}
//             </button>
            
//             {showNotifications && (
//               <div className="absolute right-0 mt-2 w-80 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
//                 <div className="p-3 border-b border-gray-700 flex justify-between items-center">
//                   <h3 className="font-semibold">Notifications</h3>
//                   {unreadCount > 0 && (
//                     <button 
//                       onClick={markAllAsRead}
//                       className="text-emerald-400 text-sm hover:text-emerald-300"
//                     >
//                       Mark all read
//                     </button>
//                   )}
//                 </div>
//                 <div className="max-h-60 overflow-y-auto">
//                   {notifications.length === 0 ? (
//                     <p className="p-4 text-gray-400 text-center">No notifications</p>
//                   ) : (
//                     notifications.map(notification => (
//                       <div
//                         key={notification.id}
//                         className={`p-3 border-b border-gray-700 hover:bg-[#3a3a3a] cursor-pointer transition-colors ${
//                           !notification.read ? 'bg-[#1e2a38]' : ''
//                         }`}
//                         onClick={() => handleNotificationClick(notification.id)}
//                       >
//                         <div className="flex justify-between items-start">
//                           <p className="text-sm flex-1">{notification.text}</p>
//                           {!notification.read && (
//                             <span className="bg-emerald-500 rounded-full w-2 h-2 ml-2 mt-1 flex-shrink-0"></span>
//                           )}
//                         </div>
//                         <div className="flex justify-between items-center mt-1">
//                           <p className="text-xs text-gray-500">{formatTime(notification.time)}</p>
//                           {notification.priority && (
//                             <span className={`text-xs ${getPriorityColor(notification.priority)}`}>
//                               {notification.priority}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
          
//           {/* User Menu */}
//           <div className="relative">
//             <button 
//               className="flex items-center space-x-2 group"
//               onClick={() => {
//                 setShowDropdown(!showDropdown);
//                 setShowNotifications(false);
//               }}
//             >
//               <div className="bg-emerald-600 rounded-full w-10 h-10 flex items-center justify-center">
//                 {username.charAt(0).toUpperCase()}
//               </div>
//               <span className="font-medium hidden md:inline">{username}</span>
//             </button>
            
//             {showDropdown && (
//               <div className="absolute right-0 mt-2 w-48 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
//                 <div className="p-3 border-b border-gray-700 flex items-center">
//                   <div className="bg-emerald-600 rounded-full w-8 h-8 flex items-center justify-center mr-2">
//                     {username.charAt(0).toUpperCase()}
//                   </div>
//                   <div>
//                     <p className="font-medium text-sm">{username}</p>
//                     <p className="text-xs text-gray-400">{data?.role || 'User'}</p>
//                   </div>
//                 </div>
                
//                 <button 
//                   onClick={handleProfileClick}
//                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
//                 >
//                   <FiUser className="mr-2" /> Profile
//                 </button>
                
//                 <button 
//                   onClick={handleSettingsClick}
//                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
//                 >
//                   <FiSettings className="mr-2" /> Settings
//                 </button>
                
//                 <button 
//                   onClick={() => {
//                     setShowDropdown(false);
//                     onLogout();
//                   }}
//                   className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors border-t border-gray-700 text-red-400"
//                 >
//                   <FiLogOut className="mr-2" /> Log Out
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// // Export notification functions for use in other components
// export const notificationService = {
//   addNotification: (notification) => {
//     const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
//     const newNotification = {
//       ...notification,
//       id: Date.now().toString(),
//       time: new Date().toISOString(),
//       read: false
//     };
//     const updatedNotifications = [newNotification, ...notifications];
//     localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
//     return newNotification;
//   },

//   notifyTaskAssigned: (task, assignedTo) => {
//     return notificationService.addNotification({
//       userId: assignedTo,
//       type: 'task_assigned',
//       text: `New task assigned: "${task.title}"`,
//       taskId: task.id,
//       priority: task.priority
//     });
//   },

//   notifyStatusChange: (task, oldStatus, newStatus, changedBy) => {
//     return notificationService.addNotification({
//       userId: 'admin',
//       type: 'status_changed',
//       text: `Task "${task.title}" changed from ${oldStatus} to ${newStatus} by ${changedBy}`,
//       taskId: task.id
//     });
//   },

//   notifyTaskDue: (task) => {
//     return notificationService.addNotification({
//       userId: task.assignee,
//       type: 'task_due',
//       text: `Task "${task.title}" is due today!`,
//       taskId: task.id,
//       priority: 'high'
//     });
//   }
// };

// export default Header;
import React, { useState, useEffect } from 'react';

// Fallback icons
const FallbackIcon = ({ children }) => (
  <span style={{ display: 'inline-block', width: '16px', height: '16px', marginRight: '8px' }}>
    {children}
  </span>
);

const Header = ({ data, onLogout, onShowProfile, onShowSettings }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [icons, setIcons] = useState({});
  const username = data?.name || 'User';

  // Load icons
  useEffect(() => {
    const loadIcons = async () => {
      try {
        const reactIcons = await import('react-icons/fi');
        setIcons({
          FiLogOut: reactIcons.FiLogOut,
          FiUser: reactIcons.FiUser,
          FiBell: reactIcons.FiBell,
          FiSettings: reactIcons.FiSettings
        });
      } catch (error) {
        console.warn('React-icons not available, using fallback icons');
        setIcons({
          FiLogOut: () => <FallbackIcon>🚪</FallbackIcon>,
          FiUser: () => <FallbackIcon>👤</FallbackIcon>,
          FiBell: () => <FallbackIcon>🔔</FallbackIcon>,
          FiSettings: () => <FallbackIcon>⚙️</FallbackIcon>
        });
      }
    };

    loadIcons();
  }, []);

  // Load notifications from localStorage
  useEffect(() => {
    const savedNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
    // Filter notifications for current user
    const userNotifications = savedNotifications.filter(notification => 
      notification.userId === data?.id || notification.userId === 'all'
    );
    setNotifications(userNotifications);
  }, [data?.id]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleProfileClick = () => {
    setShowDropdown(false);
    if (onShowProfile) {
      onShowProfile();
    }
  };

  const handleSettingsClick = () => {
    setShowDropdown(false);
    if (onShowSettings) {
      onShowSettings();
    }
  };

  const handleNotificationClick = (notificationId) => {
    // Mark notification as read
    const updatedNotifications = notifications.map(notification =>
      notification.id === notificationId ? { ...notification, read: true } : notification
    );
    setNotifications(updatedNotifications);
    
    // Update in localStorage
    const allNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const updatedAllNotifications = allNotifications.map(notification =>
      notification.id === notificationId ? { ...notification, read: true } : notification
    );
    localStorage.setItem('notifications', JSON.stringify(updatedAllNotifications));
    
    setShowNotifications(false);
  };

  const markAllAsRead = () => {
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      read: true
    }));
    setNotifications(updatedNotifications);
    
    // Update in localStorage
    const allNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const updatedAllNotifications = allNotifications.map(notification => ({
      ...notification,
      read: true
    }));
    localStorage.setItem('notifications', JSON.stringify(updatedAllNotifications));
    
    setShowNotifications(false);
  };

  const formatTime = (timeString) => {
    const time = new Date(timeString);
    const now = new Date();
    const diffInHours = (now - time) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return `${Math.floor(diffInHours / 24)} days ago`;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <header className="bg-[#1c1c1c] text-white p-4 rounded-lg mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">TaskFlow System</h1>
          <p className="text-gray-400 mt-1">
            Hello, <span className="text-emerald-400">{username}</span> 👋
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative">
            <button 
              className="p-2 rounded-full hover:bg-[#2a2a2a] relative transition-colors"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              {icons.FiBell ? <icons.FiBell className="text-xl" /> : '🔔'}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
                <div className="p-3 border-b border-gray-700 flex justify-between items-center">
                  <h3 className="font-semibold">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="text-emerald-400 text-sm hover:text-emerald-300"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="p-4 text-gray-400 text-center">No notifications</p>
                  ) : (
                    notifications.map(notification => (
                      <div
                        key={notification.id}
                        className={`p-3 border-b border-gray-700 hover:bg-[#3a3a3a] cursor-pointer transition-colors ${
                          !notification.read ? 'bg-[#1e2a38]' : ''
                        }`}
                        onClick={() => handleNotificationClick(notification.id)}
                      >
                        <div className="flex justify-between items-start">
                          <p className="text-sm flex-1">{notification.text}</p>
                          {!notification.read && (
                            <span className="bg-emerald-500 rounded-full w-2 h-2 ml-2 mt-1 flex-shrink-0"></span>
                          )}
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-500">{formatTime(notification.time)}</p>
                          {notification.priority && (
                            <span className={`text-xs ${getPriorityColor(notification.priority)}`}>
                              {notification.priority}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
          
          {/* User Menu */}
          <div className="relative">
            <button 
              className="flex items-center space-x-2 group"
              onClick={() => {
                setShowDropdown(!showDropdown);
                setShowNotifications(false);
              }}
            >
              <div className="bg-emerald-600 rounded-full w-10 h-10 flex items-center justify-center">
                {username.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium hidden md:inline">{username}</span>
            </button>
            
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-[#2a2a2a] rounded-lg shadow-xl z-20 border border-emerald-600">
                <div className="p-3 border-b border-gray-700 flex items-center">
                  <div className="bg-emerald-600 rounded-full w-8 h-8 flex items-center justify-center mr-2">
                    {username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{username}</p>
                    <p className="text-xs text-gray-400">{data?.role || 'User'}</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleProfileClick}
                  className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
                >
                  {icons.FiUser ? <icons.FiUser className="mr-2" /> : '👤'}
                  Profile
                </button>
                
                <button 
                  onClick={handleSettingsClick}
                  className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors"
                >
                  {icons.FiSettings ? <icons.FiSettings className="mr-2" /> : '⚙️'}
                  Settings
                </button>
                
                <button 
                  onClick={() => {
                    setShowDropdown(false);
                    onLogout();
                  }}
                  className="w-full text-left p-3 hover:bg-[#3a3a3a] flex items-center transition-colors border-t border-gray-700 text-red-400"
                >
                  {icons.FiLogOut ? <icons.FiLogOut className="mr-2" /> : '🚪'}
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// Export notification functions for use in other components
export const notificationService = {
  addNotification: (notification) => {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const newNotification = {
      ...notification,
      id: Date.now().toString(),
      time: new Date().toISOString(),
      read: false
    };
    const updatedNotifications = [newNotification, ...notifications];
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    return newNotification;
  },

  notifyTaskAssigned: (task, assignedTo) => {
    return notificationService.addNotification({
      userId: assignedTo,
      type: 'task_assigned',
      text: `New task assigned: "${task.title}"`,
      taskId: task.id,
      priority: task.priority
    });
  },

  notifyStatusChange: (task, oldStatus, newStatus, changedBy) => {
    return notificationService.addNotification({
      userId: 'admin',
      type: 'status_changed',
      text: `Task "${task.title}" changed from ${oldStatus} to ${newStatus} by ${changedBy}`,
      taskId: task.id
    });
  },

  notifyTaskDue: (task) => {
    return notificationService.addNotification({
      userId: task.assignee,
      type: 'task_due',
      text: `Task "${task.title}" is due today!`,
      taskId: task.id,
      priority: 'high'
    });
  }
};

export default Header;