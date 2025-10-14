import React from 'react';
import PropTypes from 'prop-types';

const AcceptTask = ({ data }) => {
  const {
    category = 'General',
    taskDate = 'N/A',
    taskTitle = 'Untitled Task',
    taskDescription = 'No description provided.',
  } = data || {};

  return (
    <div className="h-full flex-shrink-0 w-[300px] bg-red-400 rounded-xl p-4 shadow-md text-white">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-xs px-3 py-1 rounded">{category}</h3>
        <h4 className="text-sm">{taskDate}</h4>
      </div>

      <h2 className="mt-5 text-xl font-semibold">{taskTitle}</h2>
      <p className="text-sm mt-2 text-white">{taskDescription}</p>

      <div className="flex justify-between mt-4 gap-2">
        <button className="bg-green-500 hover:bg-green-600 py-1 px-2 text-sm rounded">
          Mark as Completed
        </button>
        <button className="bg-red-500 hover:bg-red-600 py-1 px-2 text-sm rounded">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

AcceptTask.propTypes = {
  data: PropTypes.shape({
    category: PropTypes.string,
    taskDate: PropTypes.string,
    taskTitle: PropTypes.string,
    taskDescription: PropTypes.string,
  }).isRequired,
};

export default AcceptTask;


