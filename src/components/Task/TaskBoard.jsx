// import React from 'react';
// import TaskCard from './TaskCard';

// const TaskBoard = ({ tasks, onTaskUpdate }) => {
//   const statusGroups = {
//     pending: tasks.filter(task => task.status === 'pending'),
//     'in-progress': tasks.filter(task => task.status === 'in-progress'),
//     completed: tasks.filter(task => task.status === 'completed'),
//     failed: tasks.filter(task => task.status === 'failed')
//   };

//   const statusConfig = {
//     pending: { title: 'To Do', color: 'border-blue-500' },
//     'in-progress': { title: 'In Progress', color: 'border-yellow-500' },
//     completed: { title: 'Completed', color: 'border-green-500' },
//     failed: { title: 'Failed', color: 'border-red-500' }
//   };

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//       {Object.entries(statusGroups).map(([status, statusTasks]) => (
//         <div key={status} className="bg-[#1c1c1c] rounded-lg p-4 border-2 border-emerald-600">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-semibold text-white">
//               {statusConfig[status]?.title || status}
//             </h3>
//             <span className="text-xs px-2 py-1 rounded-full bg-emerald-600 text-white">
//               {statusTasks.length}
//             </span>
//           </div>
          
//           <div className="space-y-3">
//             {statusTasks.map(task => (
//               <TaskCard
//                 key={task.id}
//                 task={task}
//                 onStatusChange={onTaskUpdate}
//               />
//             ))}
            
//             {statusTasks.length === 0 && (
//               <div className="text-center py-4 text-gray-400 text-sm">
//                 No tasks
//               </div>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TaskBoard;
import React from 'react';
import TaskCard from './TaskCard';

const TaskBoard = ({ tasks, onTaskUpdate, currentUser }) => {
  const statusGroups = {
    pending: tasks.filter(task => task.status === 'pending'),
    'in-progress': tasks.filter(task => task.status === 'in-progress'),
    completed: tasks.filter(task => task.status === 'completed'),
    failed: tasks.filter(task => task.status === 'failed'),
    'on-hold': tasks.filter(task => task.status === 'on-hold'),
    'in-review': tasks.filter(task => task.status === 'in-review'),
    testing: tasks.filter(task => task.status === 'testing'),
    deferred: tasks.filter(task => task.status === 'deferred')
  };

  const statusConfig = {
    pending: { title: 'To Do', color: 'border-blue-500', bgColor: 'bg-blue-500' },
    'in-progress': { title: 'In Progress', color: 'border-yellow-500', bgColor: 'bg-yellow-500' },
    completed: { title: 'Completed', color: 'border-green-500', bgColor: 'bg-green-500' },
    failed: { title: 'Failed', color: 'border-red-500', bgColor: 'bg-red-500' },
    'on-hold': { title: 'On Hold', color: 'border-purple-500', bgColor: 'bg-purple-500' },
    'in-review': { title: 'In Review', color: 'border-indigo-500', bgColor: 'bg-indigo-500' },
    testing: { title: 'Testing', color: 'border-pink-500', bgColor: 'bg-pink-500' },
    deferred: { title: 'Deferred', color: 'border-gray-500', bgColor: 'bg-gray-500' }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Object.entries(statusGroups).map(([status, statusTasks]) => (
        <div key={status} className="bg-[#1c1c1c] rounded-lg p-4 border-2 border-emerald-600">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center">
              <span 
                className={`w-3 h-3 rounded-full mr-2 ${statusConfig[status]?.bgColor || 'bg-gray-500'}`}
              ></span>
              {statusConfig[status]?.title || status}
            </h3>
            <span className="text-xs px-2 py-1 rounded-full bg-emerald-600 text-white">
              {statusTasks.length}
            </span>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {statusTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                currentUser={currentUser}
                onStatusChange={onTaskUpdate}
              />
            ))}
            
            {statusTasks.length === 0 && (
              <div className="text-center py-4 text-gray-400 text-sm">
                No tasks in {statusConfig[status]?.title?.toLowerCase() || 'this status'}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;