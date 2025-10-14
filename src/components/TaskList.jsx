import React from 'react';
import PropTypes from 'prop-types';

const TaskList = ({ tasks, currentUser }) => {
  const statusGroups = {
    pending: tasks.filter(task => task.status === 'pending'),
    'in-progress': tasks.filter(task => task.status === 'in-progress'),
    completed: tasks.filter(task => task.status === 'completed'),
    failed: tasks.filter(task => task.status === 'failed')
  };

  const statusConfig = {
    pending: { title: 'To Do', color: 'bg-blue-500', bgColor: 'bg-blue-400' },
    'in-progress': { title: 'In Progress', color: 'bg-orange-500', bgColor: 'bg-orange-400' },
    completed: { title: 'Completed', color: 'bg-green-500', bgColor: 'bg-green-400' },
    failed: { title: 'Failed', color: 'bg-red-500', bgColor: 'bg-red-400' }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Object.entries(statusGroups).map(([status, statusTasks]) => (
        <div key={status} className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">
              {statusConfig[status]?.title || status}
            </h3>
            <span className={`text-xs px-2 py-1 rounded-full text-white ${statusConfig[status]?.color || 'bg-gray-500'}`}>
              {statusTasks.length}
            </span>
          </div>
          
          <div className="space-y-3">
            {statusTasks.map(task => (
              <div
                key={task.id}
                className={`p-3 rounded-lg text-white ${statusConfig[status]?.bgColor || 'bg-gray-600'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-sm">{task.title}</h4>
                </div>
                <p className="text-xs opacity-90 mb-2 line-clamp-2">{task.description}</p>
                <div className="flex justify-between text-xs opacity-75">
                  <span>Due: {task.dueDate}</span>
                  <span>{task.assignee || currentUser.name}</span>
                </div>
              </div>
            ))}
            
            {statusTasks.length === 0 && (
              <div className="text-center py-4 text-gray-400 text-sm">
                No tasks in this status
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.array.isRequired,
  currentUser: PropTypes.object.isRequired
};

export default TaskList;