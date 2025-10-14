// // // components/other/TaskCard.jsx
// // import React from 'react';
// // import PropTypes from 'prop-types';

// // const TaskCard = ({ task, currentUser }) => {
// //   return (
// //     <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700 hover:border-gray-500 transition-colors">
// //       <div className="flex justify-between items-start mb-2">
// //         <h3 className="text-white font-medium truncate">{task.title}</h3>
// //         <span className={`text-xs px-2 py-1 rounded-full ${
// //           task.priority === 'high' ? 'bg-red-500' : 
// //           task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
// //         }`}>
// //           {task.priority}
// //         </span>
// //       </div>
      
// //       <p className="text-gray-400 text-sm mb-3 line-clamp-2">{task.description}</p>
      
// //       <div className="flex items-center justify-between text-gray-500 text-xs">
// //         <span>Due: {task.dueDate}</span>
// //         <span>{task.assignee || currentUser.name}</span>
// //       </div>
// //     </div>
// //   );
// // };

// // TaskCard.propTypes = {
// //   task: PropTypes.shape({
// //     id: PropTypes.string,
// //     title: PropTypes.string,
// //     description: PropTypes.string,
// //     status: PropTypes.string,
// //     priority: PropTypes.string,
// //     dueDate: PropTypes.string,
// //     assignee: PropTypes.string
// //   }).isRequired,
// //   currentUser: PropTypes.object.isRequired
// // };

// // export default TaskCard;
// import React from 'react';

// const TaskCard = ({ task, onStatusChange }) => {
//   const priorityColors = {
//     high: 'bg-red-500',
//     medium: 'bg-yellow-500',
//     low: 'bg-green-500'
//   };

//   const handleStatusChange = (newStatus) => {
//     if (onStatusChange) {
//       onStatusChange(task.id, newStatus);
//     }
//   };

//   return (
//     <div className="bg-[#2a2a2a] rounded-lg p-4 border border-emerald-600 hover:border-emerald-400 transition-colors">
//       <div className="flex justify-between items-start mb-2">
//         <h3 className="text-white font-medium flex-1 mr-2">{task.title}</h3>
//         <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority] || 'bg-gray-500'}`}>
//           {task.priority}
//         </span>
//       </div>
      
//       <p className="text-gray-400 text-sm mb-3 line-clamp-2">{task.description}</p>
      
//       <div className="flex items-center justify-between text-gray-500 text-xs mb-3">
//         <span>Due: {task.dueDate}</span>
//         <span>{task.category}</span>
//       </div>

//       {/* Status Actions */}
//       <div className="flex space-x-2">
//         {task.status === 'pending' && (
//           <button
//             onClick={() => handleStatusChange('in-progress')}
//             className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1 px-2 rounded transition-colors"
//           >
//             Start Task
//           </button>
//         )}
//         {task.status === 'in-progress' && (
//           <>
//             <button
//               onClick={() => handleStatusChange('completed')}
//               className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs py-1 px-2 rounded transition-colors"
//             >
//               Complete
//             </button>
//             <button
//               onClick={() => handleStatusChange('failed')}
//               className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs py-1 px-2 rounded transition-colors"
//             >
//               Fail
//             </button>
//           </>
//         )}
//         {(task.status === 'completed' || task.status === 'failed') && (
//           <button
//             onClick={() => handleStatusChange('pending')}
//             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-xs py-1 px-2 rounded transition-colors"
//           >
//             Reset
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TaskCard;
import React from 'react';
import { notificationService } from "../other/Header";

const TaskCard = ({ task, currentUser, onStatusChange }) => {
  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  };

  const handleStatusChange = (newStatus) => {
    const oldStatus = task.status;
    
    if (onStatusChange) {
      onStatusChange(task.id, newStatus);
    }

    // Send notification for status change
    if (currentUser.role === 'employee') {
      notificationService.notifyStatusChange(task, oldStatus, newStatus, currentUser.name);
    }

    // Additional notifications based on status
    if (newStatus === 'completed') {
      notificationService.addNotification({
        userId: task.assignee,
        type: 'task_completed',
        text: `You completed task: "${task.title}"`,
        taskId: task.id
      });
    } else if (newStatus === 'failed') {
      notificationService.addNotification({
        userId: task.assignee,
        type: 'task_failed',
        text: `Task failed: "${task.title}"`,
        taskId: task.id
      });
    }
  };

  return (
    <div className="bg-[#2a2a2a] rounded-lg p-4 border border-emerald-600 hover:border-emerald-400 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-white font-medium flex-1 mr-2">{task.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority] || 'bg-gray-500'}`}>
          {task.priority}
        </span>
      </div>
      
      <p className="text-gray-400 text-sm mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center justify-between text-gray-500 text-xs mb-3">
        <span>Due: {task.dueDate}</span>
        <span>{task.category}</span>
      </div>

      {/* Status Actions */}
      <div className="flex space-x-2">
        {task.status === 'pending' && (
          <button
            onClick={() => handleStatusChange('in-progress')}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs py-1 px-2 rounded transition-colors"
          >
            Start Task
          </button>
        )}
        {task.status === 'in-progress' && (
          <>
            <button
              onClick={() => handleStatusChange('completed')}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs py-1 px-2 rounded transition-colors"
            >
              Complete
            </button>
            <button
              onClick={() => handleStatusChange('failed')}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs py-1 px-2 rounded transition-colors"
            >
              Fail
            </button>
          </>
        )}
        {(task.status === 'completed' || task.status === 'failed') && (
          <button
            onClick={() => handleStatusChange('pending')}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-xs py-1 px-2 rounded transition-colors"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;