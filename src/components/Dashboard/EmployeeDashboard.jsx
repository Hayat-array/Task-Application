// // // // import React from 'react';
// // // // import PropTypes from 'prop-types';
// // // // import Header from '../other/Header';
// // // // import TaskListNumbers from '../other/TaskListNumbers';
// // // // import TaskList from '../TaskList/TaskList';

// // // // const EmployeeDashboard = ({ changeUser, data }) => {
// // // //   return (
// // // //     <div className="min-h-screen p-7 bg-[#1c1c1c]">
// // // //       <h1 className="text-2xl font-bold text-white mb-5">Employee Dashboard</h1>
// // // //       <Header changeUser={changeUser} data={data} />
// // // //       <TaskListNumbers data={data} />
// // // //       <TaskList data={data} />
// // // //     </div>
// // // //   );
// // // // };

// // // // EmployeeDashboard.propTypes = {
// // // //   changeUser: PropTypes.func.isRequired,
// // // //   data: PropTypes.object.isRequired,
// // // // };

// // // // export default EmployeeDashboard;

// // // import React, { useState, useEffect } from 'react';
// // // import TaskCard from '../Task/TaskCard';
// // // import TaskList from '../Task/TaskList';
// // // import Settings from '../Settings/Settings';

// // // const EmployeeDashboard = ({ data, onLogout }) => {
// // //   const [activeView, setActiveView] = useState('dashboard');
// // //   const [tasks, setTasks] = useState([]);
// // //   const [currentUser, setCurrentUser] = useState(data);

// // //   useEffect(() => {
// // //     // Load tasks from localStorage
// // //     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
// // //     setTasks(savedTasks);

// // //     // Load user settings
// // //     const savedUser = JSON.parse(localStorage.getItem('loggedInUser'));
// // //     if (savedUser && savedUser.data) {
// // //       setCurrentUser(savedUser.data);
// // //     }
// // //   }, []);

// // //   const updateTaskStatus = (taskId, newStatus) => {
// // //     const updatedTasks = tasks.map(task => 
// // //       task.id === taskId ? { ...task, status: newStatus } : task
// // //     );
// // //     setTasks(updatedTasks);
// // //     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// // //   };

// // //   const updateUserSettings = (newSettings) => {
// // //     const updatedUser = { ...currentUser, ...newSettings };
// // //     setCurrentUser(updatedUser);
    
// // //     // Update in localStorage
// // //     const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
// // //     localStorage.setItem('loggedInUser', JSON.stringify({
// // //       ...loggedInUser,
// // //       data: updatedUser
// // //     }));

// // //     // Update in users array
// // //     const users = JSON.parse(localStorage.getItem('users')) || [];
// // //     const updatedUsers = users.map(user => 
// // //       user.id === currentUser.id ? updatedUser : user
// // //     );
// // //     localStorage.setItem('users', JSON.stringify(updatedUsers));
// // //   };

// // //   // Filter tasks for current user
// // //   const userTasks = tasks.filter(task => 
// // //     task.assignee === currentUser?.id || task.assignee === currentUser?.name
// // //   );

// // //   return (
// // //     <div className="min-h-screen bg-gray-900 text-white">
// // //       {/* Header */}
// // //       <header className="bg-gray-800 border-b border-gray-700">
// // //         <div className="container mx-auto px-4 py-4">
// // //           <div className="flex justify-between items-center">
// // //             <div>
// // //               <h1 className="text-2xl font-bold">Employee Dashboard</h1>
// // //               <p className="text-gray-400 text-sm">
// // //                 Welcome, {currentUser?.name} ({currentUser?.role})
// // //               </p>
// // //             </div>
// // //             <div className="flex items-center space-x-4">
// // //               <nav className="flex space-x-4">
// // //                 <button
// // //                   onClick={() => setActiveView('dashboard')}
// // //                   className={`px-4 py-2 rounded-lg transition-colors ${
// // //                     activeView === 'dashboard' 
// // //                       ? 'bg-blue-600 text-white' 
// // //                       : 'text-gray-300 hover:text-white'
// // //                   }`}
// // //                 >
// // //                   Dashboard
// // //                 </button>
// // //                 <button
// // //                   onClick={() => setActiveView('tasks')}
// // //                   className={`px-4 py-2 rounded-lg transition-colors ${
// // //                     activeView === 'tasks' 
// // //                       ? 'bg-blue-600 text-white' 
// // //                       : 'text-gray-300 hover:text-white'
// // //                   }`}
// // //                 >
// // //                   My Tasks
// // //                 </button>
// // //                 <button
// // //                   onClick={() => setActiveView('settings')}
// // //                   className={`px-4 py-2 rounded-lg transition-colors ${
// // //                     activeView === 'settings' 
// // //                       ? 'bg-blue-600 text-white' 
// // //                       : 'text-gray-300 hover:text-white'
// // //                   }`}
// // //                 >
// // //                   Settings
// // //                 </button>
// // //               </nav>
// // //               <button
// // //                 onClick={onLogout}
// // //                 className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
// // //               >
// // //                 Logout
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </header>

// // //       {/* Main Content */}
// // //       <main className="container mx-auto px-4 py-8">
// // //         {activeView === 'dashboard' && (
// // //           <div>
// // //             <h2 className="text-3xl font-bold mb-8">My Task Dashboard</h2>
// // //             <TaskList tasks={userTasks} currentUser={currentUser} />
// // //           </div>
// // //         )}

// // //         {activeView === 'tasks' && (
// // //           <div>
// // //             <div className="flex justify-between items-center mb-8">
// // //               <h2 className="text-3xl font-bold">My Tasks</h2>
// // //               <div className="text-gray-400">
// // //                 Total: {userTasks.length} tasks
// // //               </div>
// // //             </div>
// // //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //               {userTasks.map(task => (
// // //                 <TaskCard 
// // //                   key={task.id} 
// // //                   task={task} 
// // //                   currentUser={currentUser}
// // //                   onStatusChange={updateTaskStatus}
// // //                 />
// // //               ))}
// // //               {userTasks.length === 0 && (
// // //                 <div className="col-span-full text-center py-12 text-gray-400">
// // //                   <p className="text-lg">No tasks assigned to you yet.</p>
// // //                   <p className="text-sm">Tasks assigned to you will appear here.</p>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           </div>
// // //         )}

// // //         {activeView === 'settings' && (
// // //           <Settings 
// // //             currentUser={currentUser}
// // //             onSettingsUpdate={updateUserSettings}
// // //           />
// // //         )}
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default EmployeeDashboard;
// // import React, { useState, useEffect } from 'react';
// // import Header from '../other/Header';
// // import TaskListNumbers from '../other/TaskListNumbers';
// // import TaskBoard from '../Task/TaskBoard';

// // const EmployeeDashboard = ({ data, onLogout }) => {
// //   const [tasks, setTasks] = useState([]);
// //   const [activeTab, setActiveTab] = useState('dashboard');

// //   useEffect(() => {
// //     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
// //     setTasks(savedTasks);
// //   }, []);

// //   const userTasks = tasks.filter(task => 
// //     task.assignee === data?.id || task.assignee === data?.name
// //   );

// //   const employeeStats = {
// //     taskCount: {
// //       newTask: userTasks.filter(t => t.status === 'pending').length,
// //       active: userTasks.filter(t => t.status === 'in-progress').length,
// //       completed: userTasks.filter(t => t.status === 'completed').length,
// //       failed: userTasks.filter(t => t.status === 'failed').length
// //     }
// //   };

// //   const updateTaskStatus = (taskId, newStatus) => {
// //     const updatedTasks = tasks.map(task => 
// //       task.id === taskId ? { ...task, status: newStatus } : task
// //     );
// //     setTasks(updatedTasks);
// //     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// //   };

// //   return (
// //     <div className="min-h-screen bg-black text-white p-4">
// //       <Header 
// //         data={data} 
// //         onLogout={onLogout}
// //       />
      
// //       {/* Navigation Tabs */}
// //       <div className="flex border-b border-emerald-600 mb-6">
// //         {[
// //           { id: 'dashboard', label: 'Dashboard' },
// //           { id: 'tasks', label: 'My Tasks' }
// //         ].map(tab => (
// //           <button
// //             key={tab.id}
// //             onClick={() => setActiveTab(tab.id)}
// //             className={`px-6 py-3 font-medium border-b-2 transition-colors ${
// //               activeTab === tab.id 
// //                 ? 'border-emerald-500 text-emerald-400' 
// //                 : 'border-transparent text-gray-400 hover:text-white'
// //             }`}
// //           >
// //             {tab.label}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Tab Content */}
// //       <div className="mt-6">
// //         {activeTab === 'dashboard' && (
// //           <div className="space-y-6">
// //             <TaskListNumbers data={employeeStats} />
// //             <TaskBoard 
// //               tasks={userTasks}
// //               onTaskUpdate={updateTaskStatus}
// //             />
// //           </div>
// //         )}

// //         {activeTab === 'tasks' && (
// //           <TaskBoard 
// //             tasks={userTasks}
// //             onTaskUpdate={updateTaskStatus}
// //           />
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default EmployeeDashboard;
// import React, { useState, useEffect } from 'react';
// import Header from '../other/Header';
// import TaskListNumbers from '../other/TaskListNumbers';
// import TaskBoard from '../Task/TaskBoard';
// import ProfileModal from '../Modal/ProfileModal';
// import SettingsModal from '../Modal/SettingsModal';

// const EmployeeDashboard = ({ data, onLogout }) => {
//   const [tasks, setTasks] = useState([]);
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false);

//   useEffect(() => {
//     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
//     setTasks(savedTasks);
//   }, []);

//   const userTasks = tasks.filter(task => 
//     task.assignee === data?.id || task.assignee === data?.name
//   );

//   const employeeStats = {
//     taskCount: {
//       newTask: userTasks.filter(t => t.status === 'pending').length,
//       active: userTasks.filter(t => t.status === 'in-progress').length,
//       completed: userTasks.filter(t => t.status === 'completed').length,
//       failed: userTasks.filter(t => t.status === 'failed').length
//     }
//   };

//   const updateTaskStatus = (taskId, newStatus) => {
//     const updatedTasks = tasks.map(task => 
//       task.id === taskId ? { ...task, status: newStatus } : task
//     );
//     setTasks(updatedTasks);
//     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
//   };

//   return (
//     <div className="min-h-screen bg-black text-white p-4">
//       <Header 
//         data={data} 
//         onLogout={onLogout}
//         onShowProfile={() => setShowProfileModal(true)}
//         onShowSettings={() => setShowSettingsModal(true)}
//       />
      
//       {/* Navigation Tabs */}
//       <div className="flex border-b border-emerald-600 mb-6">
//         {[
//           { id: 'dashboard', label: 'Dashboard' },
//           { id: 'tasks', label: 'My Tasks' }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`px-6 py-3 font-medium border-b-2 transition-colors ${
//               activeTab === tab.id 
//                 ? 'border-emerald-500 text-emerald-400' 
//                 : 'border-transparent text-gray-400 hover:text-white'
//             }`}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       <div className="mt-6">
//         {activeTab === 'dashboard' && (
//           <div className="space-y-6">
//             <TaskListNumbers data={employeeStats} />
//             <TaskBoard 
//               tasks={userTasks}
//               onTaskUpdate={updateTaskStatus}
//             />
//           </div>
//         )}

//         {activeTab === 'tasks' && (
//           <TaskBoard 
//             tasks={userTasks}
//             onTaskUpdate={updateTaskStatus}
//           />
//         )}
//       </div>

//       {/* Modals */}
//       {showProfileModal && (
//         <ProfileModal 
//           userData={data}
//           onClose={() => setShowProfileModal(false)}
//         />
//       )}

//       {showSettingsModal && (
//         <SettingsModal 
//           userData={data}
//           onClose={() => setShowSettingsModal(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default EmployeeDashboard;
import React, { useState, useEffect } from 'react';
import Header from '../other/Header';
import TaskListNumbers from '../other/TaskListNumbers';
import TaskBoard from '../Task/TaskBoard';
import ProfileModal from '../Modal/ProfileModal';
import SettingsModal from '../Modal/SettingsModal';

const EmployeeDashboard = ({ data, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [data]);

  const loadTasks = () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    // Filter tasks for current employee
    const userTasks = savedTasks.filter(task => 
      task.assignee === data?.id || task.assignee === data?.name
    );
    
    setTasks(userTasks);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    const updatedTasks = savedTasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    );
    
    setTasks(updatedTasks.filter(task => 
      task.assignee === data?.id || task.assignee === data?.name
    ));
    
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));

    // Show success message for completion
    if (newStatus === 'completed') {
      const completedTask = savedTasks.find(task => task.id === taskId);
      if (completedTask) {
        // Add notification for task completion
        const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        const newNotification = {
          id: Date.now().toString(),
          userId: 'admin',
          type: 'task_completed',
          text: `Task "${completedTask.title}" completed by ${data?.name}`,
          taskId: taskId,
          read: false,
          time: new Date().toISOString()
        };
        localStorage.setItem('notifications', JSON.stringify([newNotification, ...notifications]));
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <Header 
        data={data} 
        onLogout={onLogout}
        onShowProfile={() => setShowProfileModal(true)}
        onShowSettings={() => setShowSettingsModal(true)}
      />
      
      {/* Navigation Tabs */}
      <div className="flex border-b border-emerald-600 mb-6">
        {[
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'tasks', label: 'My Tasks' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-medium border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-emerald-500 text-emerald-400' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <TaskListNumbers tasks={tasks} currentUser={data} />
            <TaskBoard 
              tasks={tasks}
              onTaskUpdate={updateTaskStatus}
              currentUser={data}
            />
          </div>
        )}

        {activeTab === 'tasks' && (
          <TaskBoard 
            tasks={tasks}
            onTaskUpdate={updateTaskStatus}
            currentUser={data}
          />
        )}
      </div>

      {/* Modals */}
      {showProfileModal && (
        <ProfileModal 
          userData={data}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal 
          userData={data}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;