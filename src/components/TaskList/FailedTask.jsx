import React from 'react';
import PropTypes from 'prop-types';

const FailedTask = ({ data }) => {
  const {
    category = 'General',
    taskDate = 'N/A',
    taskTitle = 'Untitled Task',
    taskDescription = 'No description provided.',
  } = data || {};

  return (
    <div className="h-full flex-shrink-0 w-[300px] bg-yellow-400 rounded-xl p-4 shadow-md text-white">
      <div className="flex justify-between items-center">
        <h3 className="bg-yellow-600 text-xs px-3 py-1 rounded">{category}</h3>
        <h4 className="text-sm">{taskDate}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{taskTitle}</h2>
      <p className="text-sm mt-2">{taskDescription}</p>

      <div className="mt-4">
        <button className="w-full bg-white text-yellow-800 font-semibold py-2 px-4 rounded hover:bg-yellow-100 transition-all">
          Failed Task
        </button>
      </div>
    </div>
  );
};

FailedTask.propTypes = {
  data: PropTypes.shape({
    category: PropTypes.string,
    taskDate: PropTypes.string,
    taskTitle: PropTypes.string,
    taskDescription: PropTypes.string,
  }).isRequired,
};

export default FailedTask;


