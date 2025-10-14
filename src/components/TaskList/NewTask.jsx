import React from 'react';
import PropTypes from 'prop-types';

const NewTask = ({ data }) => {
  const {
    category = 'General',
    taskDate = 'N/A',
    taskTitle = 'Untitled Task',
    taskDescription = 'No description provided.',
  } = data || {};

  return (
    <div className="h-full flex-shrink-0 w-[300px] bg-blue-400 rounded-xl p-4 shadow-md text-white">
      <div className="flex justify-between items-center">
        <h3 className="bg-blue-600 text-xs px-3 py-1 rounded">{category}</h3>
        <h4 className="text-sm">{taskDate}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{taskTitle}</h2>
      <p className="text-sm mt-2">{taskDescription}</p>

      <div className="mt-4">
        <button className="w-full bg-white text-blue-700 font-semibold py-2 px-4 rounded hover:bg-blue-100 transition-all">
          Accept Task
        </button>
      </div>
    </div>
  );
};

NewTask.propTypes = {
  data: PropTypes.shape({
    category: PropTypes.string,
    taskDate: PropTypes.string,
    taskTitle: PropTypes.string,
    taskDescription: PropTypes.string,
  }).isRequired,
};

export default NewTask;


