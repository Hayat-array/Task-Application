// // components/TaskCard.jsx
// import React from 'react';
// import PropTypes from 'prop-types';

// const TaskCard = ({ task, currentUser }) => {
//   // Priority color mapping
//   const priorityColors = {
//     high: 'bg-red-500',
//     medium: 'bg-yellow-500',
//     low: 'bg-green-500'
//   };

//   return (
//     <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700 hover:border-gray-500 transition-colors h-full">
//       <div className="flex justify-between items-start mb-2">
//         <h3 className="text-white font-medium truncate">{task.title}</h3>
//         <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority] || 'bg-gray-500'}`}>
//           {task.priority}
//         </span>
//       </div>
      
//       <p className="text-gray-400 text-sm mb-3 line-clamp-2">{task.description}</p>
      
//       <div className="flex items-center justify-between text-gray-500 text-xs">
//         <span>Due: {task.dueDate}</span>
//         <span>{task.assignee || currentUser.name}</span>
//       </div>
//     </div>
//   );
// };

// TaskCard.propTypes = {
//   task: PropTypes.shape({
//     id: PropTypes.string,
//     title: PropTypes.string,
//     description: PropTypes.string,
//     status: PropTypes.string,
//     priority: PropTypes.string,
//     dueDate: PropTypes.string,
//     assignee: PropTypes.string
//   }).isRequired,
//   currentUser: PropTypes.object.isRequired
// };

// export default TaskCard;
import React from 'react';
import PropTypes from 'prop-types';

const TaskCard = ({ task, currentUser, onStatusChange }) => {
  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  };

  const statusColors = {
    pending: 'bg-blue-500',
    'in-progress': 'bg-orange-500',
    completed: 'bg-green-500',
    failed: 'bg-red-500'
  };

  const handleStatusChange = (newStatus) => {
    if (onStatusChange) {
      onStatusChange(task.id, newStatus);
    }
  };

  return (
    <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700 hover:border-gray-500 transition-colors h-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-white font-medium truncate flex-1 mr-2">{task.title}</h3>
        <div className="flex space-x-2">
          <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority] || 'bg-gray-500'}`}>
            {task.priority}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${statusColors[task.status] || 'bg-gray-500'}`}>
            {task.status}
          </span>
        </div>
      </div>
      
      <p className="text-gray-400 text-sm mb-3 line-clamp-2 flex-1">{task.description}</p>
      
      <div className="flex items-center justify-between text-gray-500 text-xs mb-3">
        <span>Due: {task.dueDate}</span>
        <span>{task.assignee || currentUser.name}</span>
      </div>

      {/* Status Actions */}
      <div className="flex space-x-2 mt-2">
        {task.status === 'pending' && (
          <button
            onClick={() => handleStatusChange('in-progress')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs py-1 px-2 rounded transition-colors"
          >
            Start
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

TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.string,
    priority: PropTypes.string,
    dueDate: PropTypes.string,
    assignee: PropTypes.string
  }).isRequired,
  currentUser: PropTypes.object.isRequired,
  onStatusChange: PropTypes.func
};

export default TaskCard;