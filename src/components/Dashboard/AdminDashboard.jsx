// // // // import React from 'react';
// // // // import PropTypes from 'prop-types';
// // // // import Header from '../other/Header';
// // // // import CreateTask from '../other/CreateTask';
// // // // import AllTask from '../other/AllTask';

// // // // const AdminDashboard = ({ changeUser }) => {
// // // //   return (
// // // //     <div className="min-h-screen w-full p-7 bg-black text-white">
// // // //       <Header changeUser={changeUser} />
// // // //       <CreateTask />
// // // //       <AllTask />
// // // //     </div>
// // // //   );
// // // // };

// // // // AdminDashboard.propTypes = {
// // // //   changeUser: PropTypes.func.isRequired,
// // // // };

// // // // export default AdminDashboard;


// // // import React, { useState, useEffect } from 'react';
// // // import TaskCard from '../Task/TaskCard';
// // // import TaskList from '../Task/TaskList';
// // // import Settings from '../Settings/Settings';
// // // import TaskForm from '../Task/TaskForm';

// // // const AdminDashboard = ({ userData, onLogout }) => {
// // //   const [activeView, setActiveView] = useState('dashboard');
// // //   const [tasks, setTasks] = useState([]);
// // //   const [users, setUsers] = useState([]);
// // //   const [showTaskForm, setShowTaskForm] = useState(false);
// // //   const [editingTask, setEditingTask] = useState(null);

// // //   useEffect(() => {
// // //     // Load tasks and users from localStorage
// // //     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
// // //     const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
    
// // //     setTasks(savedTasks);
// // //     setUsers(savedUsers);

// // //     // Initialize with sample data if empty
// // //     if (savedTasks.length === 0) {
// // //       const sampleTasks = [
// // //         {
// // //           id: '1',
// // //           title: 'Complete Project Documentation',
// // //           description: 'Write comprehensive documentation for the new project including API references and user guides.',
// // //           status: 'pending',
// // //           priority: 'high',
// // //           dueDate: '2024-11-15',
// // //           assignee: 'EMP001'
// // //         },
// // //         {
// // //           id: '2',
// // //           title: 'Code Review Session',
// // //           description: 'Conduct code review for the new feature implementation with the development team.',
// // //           status: 'in-progress',
// // //           priority: 'medium',
// // //           dueDate: '2024-11-10',
// // //           assignee: 'EMP002'
// // //         },
// // //         {
// // //           id: '3',
// // //           title: 'Team Meeting Preparation',
// // //           description: 'Prepare agenda and materials for the weekly team meeting.',
// // //           status: 'completed',
// // //           priority: 'low',
// // //           dueDate: '2024-11-08',
// // //           assignee: 'EMP001'
// // //         }
// // //       ];
// // //       setTasks(sampleTasks);
// // //       localStorage.setItem('tasks', JSON.stringify(sampleTasks));
// // //     }
// // //   }, []);

// // //   const updateTaskStatus = (taskId, newStatus) => {
// // //     const updatedTasks = tasks.map(task => 
// // //       task.id === taskId ? { ...task, status: newStatus } : task
// // //     );
// // //     setTasks(updatedTasks);
// // //     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// // //   };

// // //   const handleCreateTask = (taskData) => {
// // //     const newTask = {
// // //       ...taskData,
// // //       id: Date.now().toString(),
// // //       status: 'pending'
// // //     };
// // //     const updatedTasks = [...tasks, newTask];
// // //     setTasks(updatedTasks);
// // //     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// // //     setShowTaskForm(false);
// // //   };

// // //   const handleDeleteTask = (taskId) => {
// // //     if (window.confirm('Are you sure you want to delete this task?')) {
// // //       const updatedTasks = tasks.filter(task => task.id !== taskId);
// // //       setTasks(updatedTasks);
// // //       localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// // //     }
// // //   };

// // //   const handleEditTask = (task) => {
// // //     setEditingTask(task);
// // //     setShowTaskForm(true);
// // //   };

// // //   const handleUpdateTask = (updatedTaskData) => {
// // //     const updatedTasks = tasks.map(task =>
// // //       task.id === editingTask.id ? { ...task, ...updatedTaskData } : task
// // //     );
// // //     setTasks(updatedTasks);
// // //     localStorage.setItem('tasks', JSON.stringify(updatedTasks));
// // //     setShowTaskForm(false);
// // //     setEditingTask(null);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gray-900 text-white">
// // //       {/* Header */}
// // //       <header className="bg-gray-800 border-b border-gray-700">
// // //         <div className="container mx-auto px-4 py-4">
// // //           <div className="flex justify-between items-center">
// // //             <div>
// // //               <h1 className="text-2xl font-bold">Admin Dashboard</h1>
// // //               <p className="text-gray-400 text-sm">
// // //                 Welcome, {userData?.name} (Administrator)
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
// // //                   Manage Tasks
// // //                 </button>
// // //                 <button
// // //                   onClick={() => setActiveView('users')}
// // //                   className={`px-4 py-2 rounded-lg transition-colors ${
// // //                     activeView === 'users' 
// // //                       ? 'bg-blue-600 text-white' 
// // //                       : 'text-gray-300 hover:text-white'
// // //                   }`}
// // //                 >
// // //                   Users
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
// // //             <div className="flex justify-between items-center mb-8">
// // //               <h2 className="text-3xl font-bold">Task Management Dashboard</h2>
// // //               <button
// // //                 onClick={() => setShowTaskForm(true)}
// // //                 className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors"
// // //               >
// // //                 + Create Task
// // //               </button>
// // //             </div>
// // //             <TaskList tasks={tasks} currentUser={userData} />
// // //           </div>
// // //         )}

// // //         {activeView === 'tasks' && (
// // //           <div>
// // //             <div className="flex justify-between items-center mb-8">
// // //               <h2 className="text-3xl font-bold">Manage Tasks</h2>
// // //               <button
// // //                 onClick={() => setShowTaskForm(true)}
// // //                 className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors"
// // //               >
// // //                 + Create New Task
// // //               </button>
// // //             </div>
            
// // //             {showTaskForm && (
// // //               <TaskForm
// // //                 task={editingTask}
// // //                 users={users}
// // //                 onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
// // //                 onCancel={() => {
// // //                   setShowTaskForm(false);
// // //                   setEditingTask(null);
// // //                 }}
// // //               />
// // //             )}

// // //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //               {tasks.map(task => (
// // //                 <div key={task.id} className="relative">
// // //                   <TaskCard 
// // //                     task={task} 
// // //                     currentUser={userData}
// // //                     onStatusChange={updateTaskStatus}
// // //                   />
// // //                   <div className="absolute top-2 right-2 flex space-x-2">
// // //                     <button
// // //                       onClick={() => handleEditTask(task)}
// // //                       className="bg-blue-600 hover:bg-blue-700 text-white text-xs p-1 rounded"
// // //                     >
// // //                       Edit
// // //                     </button>
// // //                     <button
// // //                       onClick={() => handleDeleteTask(task.id)}
// // //                       className="bg-red-600 hover:bg-red-700 text-white text-xs p-1 rounded"
// // //                     >
// // //                       Delete
// // //                     </button>
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         )}

// // //         {activeView === 'users' && (
// // //           <div>
// // //             <h2 className="text-3xl font-bold mb-8">User Management</h2>
// // //             <div className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700">
// // //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// // //                 {users.map(user => (
// // //                   <div key={user.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
// // //                     <h3 className="font-semibold text-white">{user.name}</h3>
// // //                     <p className="text-gray-400 text-sm">{user.role}</p>
// // //                     <p className="text-gray-400 text-sm">{user.email}</p>
// // //                     <p className="text-gray-400 text-sm">{user.phone}</p>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {activeView === 'settings' && (
// // //           <Settings 
// // //             currentUser={userData}
// // //             onSettingsUpdate={(newSettings) => {
// // //               // Update user settings logic here
// // //             }}
// // //           />
// // //         )}
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default AdminDashboard;
// // import React, { useState, useEffect } from 'react';
// // import Header from '../other/Header';
// // import TaskListNumbers from '../other/TaskListNumbers';
// // import AllTask from '../other/AllTask';
// // import CreateTask from '../other/CreateTask';

// // const AdminDashboard = ({ userData, onLogout }) => {
// //   const [activeTab, setActiveTab] = useState('overview');
// //   const [users, setUsers] = useState([]);
// //   const [tasks, setTasks] = useState([]);

// //   useEffect(() => {
// //     const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
// //     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
// //     setUsers(savedUsers);
    
// //     // Initialize tasks if empty
// //     if (savedTasks.length === 0) {
// //       const initialTasks = [
// //         {
// //           id: '1',
// //           title: 'Complete Project Documentation',
// //           description: 'Write comprehensive documentation for the new project',
// //           status: 'pending',
// //           priority: 'high',
// //           dueDate: '2024-11-15',
// //           assignee: 'EMP001',
// //           category: 'Documentation'
// //         }
// //       ];
// //       setTasks(initialTasks);
// //       localStorage.setItem('tasks', JSON.stringify(initialTasks));
// //     } else {
// //       setTasks(savedTasks);
// //     }
// //   }, []);

// //   const updateTasks = (newTasks) => {
// //     setTasks(newTasks);
// //     localStorage.setItem('tasks', JSON.stringify(newTasks));
// //   };

// //   const getTaskStats = () => {
// //     const employeeStats = {};
    
// //     tasks.forEach(task => {
// //       if (!employeeStats[task.assignee]) {
// //         employeeStats[task.assignee] = {
// //           newTask: 0,
// //           active: 0,
// //           completed: 0,
// //           failed: 0
// //         };
// //       }
      
// //       if (task.status === 'pending') employeeStats[task.assignee].newTask++;
// //       else if (task.status === 'in-progress') employeeStats[task.assignee].active++;
// //       else if (task.status === 'completed') employeeStats[task.assignee].completed++;
// //       else if (task.status === 'failed') employeeStats[task.assignee].failed++;
// //     });

// //     return users.map(user => ({
// //       ...user,
// //       taskCount: employeeStats[user.id] || { newTask: 0, active: 0, completed: 0, failed: 0 }
// //     }));
// //   };

// //   const adminStats = {
// //     taskCount: {
// //       newTask: tasks.filter(t => t.status === 'pending').length,
// //       active: tasks.filter(t => t.status === 'in-progress').length,
// //       completed: tasks.filter(t => t.status === 'completed').length,
// //       failed: tasks.filter(t => t.status === 'failed').length
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-black text-white p-4">
// //       <Header 
// //         data={userData} 
// //         onLogout={onLogout}
// //       />
      
// //       {/* Navigation Tabs */}
// //       <div className="flex border-b border-emerald-600 mb-6">
// //         {[
// //           { id: 'overview', label: 'Overview' },
// //           { id: 'tasks', label: 'All Tasks' },
// //           { id: 'create', label: 'Create Task' }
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
// //         {activeTab === 'overview' && (
// //           <div className="space-y-6">
// //             <TaskListNumbers data={adminStats} />
// //             <AllTask userData={getTaskStats()} />
// //           </div>
// //         )}

// //         {activeTab === 'tasks' && (
// //           <AllTask userData={getTaskStats()} />
// //         )}

// //         {activeTab === 'create' && (
// //           <CreateTask 
// //             onTaskCreated={(newTask) => {
// //               const updatedTasks = [...tasks, newTask];
// //               updateTasks(updatedTasks);
// //             }}
// //             users={users.filter(user => user.role === 'employee')}
// //           />
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminDashboard;
// import React, { useState, useEffect } from 'react';
// import Header from '../other/Header';
// import TaskListNumbers from '../other/TaskListNumbers';
// import AllTask from '../other/AllTask';
// import CreateTask from '../other/CreateTask';
// import ProfileModal from '../Modal/ProfileModal';
// import SettingsModal from '../Modal/SettingsModal';

// const AdminDashboard = ({ userData, onLogout }) => {
//   const [activeTab, setActiveTab] = useState('overview');
//   const [users, setUsers] = useState([]);
//   const [tasks, setTasks] = useState([]);
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false);

//   useEffect(() => {
//     const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
//     const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
//     setUsers(savedUsers);
    
//     if (savedTasks.length === 0) {
//       const initialTasks = [
//         {
//           id: '1',
//           title: 'Complete Project Documentation',
//           description: 'Write comprehensive documentation for the new project',
//           status: 'pending',
//           priority: 'high',
//           dueDate: '2024-11-15',
//           assignee: 'EMP001',
//           category: 'Documentation'
//         }
//       ];
//       setTasks(initialTasks);
//       localStorage.setItem('tasks', JSON.stringify(initialTasks));
//     } else {
//       setTasks(savedTasks);
//     }
//   }, []);

//   const updateTasks = (newTasks) => {
//     setTasks(newTasks);
//     localStorage.setItem('tasks', JSON.stringify(newTasks));
//   };

//   const getTaskStats = () => {
//     const employeeStats = {};
    
//     tasks.forEach(task => {
//       if (!employeeStats[task.assignee]) {
//         employeeStats[task.assignee] = {
//           newTask: 0,
//           active: 0,
//           completed: 0,
//           failed: 0
//         };
//       }
      
//       if (task.status === 'pending') employeeStats[task.assignee].newTask++;
//       else if (task.status === 'in-progress') employeeStats[task.assignee].active++;
//       else if (task.status === 'completed') employeeStats[task.assignee].completed++;
//       else if (task.status === 'failed') employeeStats[task.assignee].failed++;
//     });

//     return users.map(user => ({
//       ...user,
//       taskCount: employeeStats[user.id] || { newTask: 0, active: 0, completed: 0, failed: 0 }
//     }));
//   };

//   const adminStats = {
//     taskCount: {
//       newTask: tasks.filter(t => t.status === 'pending').length,
//       active: tasks.filter(t => t.status === 'in-progress').length,
//       completed: tasks.filter(t => t.status === 'completed').length,
//       failed: tasks.filter(t => t.status === 'failed').length
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black text-white p-4">
//       <Header 
//         data={userData} 
//         onLogout={onLogout}
//         onShowProfile={() => setShowProfileModal(true)}
//         onShowSettings={() => setShowSettingsModal(true)}
//       />
      
//       {/* Navigation Tabs */}
//       <div className="flex border-b border-emerald-600 mb-6">
//         {[
//           { id: 'overview', label: 'Overview' },
//           { id: 'tasks', label: 'All Tasks' },
//           { id: 'create', label: 'Create Task' }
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
//         {activeTab === 'overview' && (
//           <div className="space-y-6">
//             <TaskListNumbers data={adminStats} />
//             <AllTask userData={getTaskStats()} />
//           </div>
//         )}

//         {activeTab === 'tasks' && (
//           <AllTask userData={getTaskStats()} />
//         )}

//         {activeTab === 'create' && (
//           <CreateTask 
//             onTaskCreated={(newTask) => {
//               const updatedTasks = [...tasks, newTask];
//               updateTasks(updatedTasks);
//             }}
//             users={users.filter(user => user.role === 'employee')}
//           />
//         )}
//       </div>

//       {/* Modals */}
//       {showProfileModal && (
//         <ProfileModal 
//           userData={userData}
//           onClose={() => setShowProfileModal(false)}
//         />
//       )}

//       {showSettingsModal && (
//         <SettingsModal 
//           userData={userData}
//           onClose={() => setShowSettingsModal(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useState, useEffect } from 'react';
import Header from '../other/Header';
import TaskListNumbers from '../other/TaskListNumbers';
import AllTask from '../other/AllTask';
import CreateTask from '../Task/CreateTask';
import ProfileModal from '../Modal/ProfileModal';
import SettingsModal from '../Modal/SettingsModal';

const AdminDashboard = ({ userData, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    setUsers(savedUsers);
    
    if (savedTasks.length === 0) {
      const initialTasks = [
        {
          id: '1',
          title: 'Complete Project Documentation',
          description: 'Write comprehensive documentation for the new project',
          status: 'pending',
          priority: 'high',
          dueDate: '2024-11-15',
          assignee: 'EMP001',
          category: 'Documentation'
        }
      ];
      setTasks(initialTasks);
      localStorage.setItem('tasks', JSON.stringify(initialTasks));
    } else {
      setTasks(savedTasks);
    }
  }, []);

  const updateTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  const getTaskStats = () => {
    const employeeStats = {};
    
    tasks.forEach(task => {
      if (!employeeStats[task.assignee]) {
        employeeStats[task.assignee] = {
          newTask: 0,
          active: 0,
          completed: 0,
          failed: 0
        };
      }
      
      if (task.status === 'pending') employeeStats[task.assignee].newTask++;
      else if (task.status === 'in-progress') employeeStats[task.assignee].active++;
      else if (task.status === 'completed') employeeStats[task.assignee].completed++;
      else if (task.status === 'failed') employeeStats[task.assignee].failed++;
    });

    return users.map(user => ({
      ...user,
      taskCount: employeeStats[user.id] || { newTask: 0, active: 0, completed: 0, failed: 0 }
    }));
  };

  const adminStats = {
    taskCount: {
      newTask: tasks.filter(t => t.status === 'pending').length,
      active: tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      failed: tasks.filter(t => t.status === 'failed').length
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <Header 
        data={userData} 
        onLogout={onLogout}
        onShowProfile={() => setShowProfileModal(true)}
        onShowSettings={() => setShowSettingsModal(true)}
      />
      
      {/* Navigation Tabs */}
      <div className="flex border-b border-emerald-600 mb-6">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'tasks', label: 'All Tasks' },
          { id: 'create', label: 'Create Task' }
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
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <TaskListNumbers data={adminStats} />
            <AllTask userData={getTaskStats()} />
          </div>
        )}

        {activeTab === 'tasks' && (
          <AllTask userData={getTaskStats()} />
        )}

        {activeTab === 'create' && (
          <CreateTask 
            onTaskCreated={(newTask) => {
              const updatedTasks = [...tasks, newTask];
              updateTasks(updatedTasks);
            }}
            users={users.filter(user => user.role === 'employee')}
          />
        )}
      </div>

      {/* Modals */}
      {showProfileModal && (
        <ProfileModal 
          userData={userData}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal 
          userData={userData}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;