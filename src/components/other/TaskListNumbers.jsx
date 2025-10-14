// import React from 'react';
// import PropTypes from 'prop-types';

// const TaskListNumbers = ({ data }) => {
//   // Default to zero if no data
//   const taskCount = data?.taskCount || {
//     newTask: 0,
//     active: 0,
//     completed: 0,
//     failed: 0,
//     pending: 0,
//     onHold: 0,
//     inReview: 0,
//     testing: 0,
//     deferred: 0
//   };

//   const totalTasks = Object.values(taskCount).reduce((sum, count) => sum + count, 0);
  
//   const taskCategories = [
//     { 
//       id: 1, 
//       count: taskCount.newTask, 
//       label: "New Task", 
//       color: "bg-red-500",
//       description: "Tasks that haven't been started"
//     },
//     { 
//       id: 2, 
//       count: taskCount.active, 
//       label: "In Progress", 
//       color: "bg-blue-500",
//       description: "Tasks currently being worked on"
//     },
//     { 
//       id: 3, 
//       count: taskCount.pending || 0, 
//       label: "Pending Review", 
//       color: "bg-yellow-500",
//       description: "Tasks waiting for review"
//     },
//     { 
//       id: 4, 
//       count: taskCount.completed, 
//       label: "Completed", 
//       color: "bg-green-500",
//       description: "Successfully completed tasks"
//     },
//     { 
//       id: 5, 
//       count: taskCount.onHold || 0, 
//       label: "On Hold", 
//       color: "bg-purple-500",
//       description: "Tasks temporarily paused"
//     },
//     { 
//       id: 6, 
//       count: taskCount.failed, 
//       label: "Failed", 
//       color: "bg-orange-500",
//       description: "Tasks that couldn't be completed"
//     },
//     { 
//       id: 7, 
//       count: taskCount.deferred || 0, 
//       label: "Deferred", 
//       color: "bg-gray-500",
//       description: "Tasks postponed to a later date"
//     },
//     { 
//       id: 8, 
//       count: taskCount.inReview || 0, 
//       label: "In Review", 
//       color: "bg-indigo-500",
//       description: "Tasks under review"
//     },
//     { 
//       id: 9, 
//       count: taskCount.testing || 0, 
//       label: "Testing", 
//       color: "bg-pink-500",
//       description: "Tasks in testing phase"
//     }
//   ];

//   return (
//     <div className="mt-6">
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-xl font-semibold text-white">Task Overview</h2>
//         <div className="text-gray-400">
//           Total Tasks: <span className="font-bold text-white">{totalTasks}</span>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//         {taskCategories.map((task) => (
//           <div
//             key={task.id}
//             className={`rounded-xl overflow-hidden shadow-lg ${task.color} transition-transform hover:scale-105`}
//           >
//             <div className="p-4">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold text-white">{task.label}</h3>
//                 <span className="bg-white bg-opacity-30 text-white rounded-full px-3 py-1 text-sm font-bold">
//                   {task.count}
//                 </span>
//               </div>
//               <p className="text-white text-opacity-80 text-sm mt-2">{task.description}</p>
//             </div>
            
//             {totalTasks > 0 && (
//               <div className="h-1 bg-white bg-opacity-20">
//                 <div 
//                   className="h-full bg-white bg-opacity-50"
//                   style={{ width: `${(task.count / totalTasks) * 100}%` }}
//                 ></div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// TaskListNumbers.propTypes = {
//   data: PropTypes.shape({
//     taskCount: PropTypes.shape({
//       newTask: PropTypes.number,
//       active: PropTypes.number,
//       completed: PropTypes.number,
//       failed: PropTypes.number,
//       pending: PropTypes.number,
//       onHold: PropTypes.number,
//       inReview: PropTypes.number,
//       testing: PropTypes.number,
//       deferred: PropTypes.number,
//     }),
//   }),
// };

// export default TaskListNumbers;
import React from 'react';
import PropTypes from 'prop-types';

const TaskListNumbers = ({ tasks, currentUser }) => {
  // Calculate task counts from actual tasks
  const calculateTaskCounts = () => {
    if (!tasks || !Array.isArray(tasks)) {
      return {
        newTask: 0,
        active: 0,
        completed: 0,
        failed: 0,
        pending: 0,
        onHold: 0,
        inReview: 0,
        testing: 0,
        deferred: 0
      };
    }

    return {
      newTask: tasks.filter(task => task.status === 'pending').length,
      active: tasks.filter(task => task.status === 'in-progress').length,
      completed: tasks.filter(task => task.status === 'completed').length,
      failed: tasks.filter(task => task.status === 'failed').length,
      pending: tasks.filter(task => task.status === 'pending').length, // Same as newTask
      onHold: tasks.filter(task => task.status === 'on-hold').length,
      inReview: tasks.filter(task => task.status === 'in-review').length,
      testing: tasks.filter(task => task.status === 'testing').length,
      deferred: tasks.filter(task => task.status === 'deferred').length
    };
  };

  const taskCount = calculateTaskCounts();
  const totalTasks = Object.values(taskCount).reduce((sum, count) => sum + count, 0);
  
  const taskCategories = [
    { 
      id: 1, 
      count: taskCount.newTask, 
      label: "New Task", 
      color: "bg-red-500",
      description: "Tasks that haven't been started",
      status: 'pending'
    },
    { 
      id: 2, 
      count: taskCount.active, 
      label: "In Progress", 
      color: "bg-blue-500",
      description: "Tasks currently being worked on",
      status: 'in-progress'
    },
    { 
      id: 3, 
      count: taskCount.pending, 
      label: "Pending Review", 
      color: "bg-yellow-500",
      description: "Tasks waiting for review",
      status: 'pending-review'
    },
    { 
      id: 4, 
      count: taskCount.completed, 
      label: "Completed", 
      color: "bg-green-500",
      description: "Successfully completed tasks",
      status: 'completed'
    },
    { 
      id: 5, 
      count: taskCount.onHold, 
      label: "On Hold", 
      color: "bg-purple-500",
      description: "Tasks temporarily paused",
      status: 'on-hold'
    },
    { 
      id: 6, 
      count: taskCount.failed, 
      label: "Failed", 
      color: "bg-orange-500",
      description: "Tasks that couldn't be completed",
      status: 'failed'
    },
    { 
      id: 7, 
      count: taskCount.deferred, 
      label: "Deferred", 
      color: "bg-gray-500",
      description: "Tasks postponed to a later date",
      status: 'deferred'
    },
    { 
      id: 8, 
      count: taskCount.inReview, 
      label: "In Review", 
      color: "bg-indigo-500",
      description: "Tasks under review",
      status: 'in-review'
    },
    { 
      id: 9, 
      count: taskCount.testing, 
      label: "Testing", 
      color: "bg-pink-500",
      description: "Tasks in testing phase",
      status: 'testing'
    }
  ];

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Task Overview</h2>
        <div className="text-gray-400">
          Total Tasks: <span className="font-bold text-white">{totalTasks}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {taskCategories.map((task) => (
          <div
            key={task.id}
            className={`rounded-xl overflow-hidden shadow-lg ${task.color} transition-transform hover:scale-105 cursor-pointer`}
            onClick={() => {
              // You can add filtering functionality here
              console.log(`Filter by ${task.label}`);
            }}
          >
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">{task.label}</h3>
                <span className="bg-white bg-opacity-30 text-white rounded-full px-3 py-1 text-sm font-bold">
                  {task.count}
                </span>
              </div>
              <p className="text-white text-opacity-80 text-sm mt-2">{task.description}</p>
            </div>
            
            {totalTasks > 0 && (
              <div className="h-1 bg-white bg-opacity-20">
                <div 
                  className="h-full bg-white bg-opacity-50 transition-all duration-500"
                  style={{ width: `${(task.count / totalTasks) * 100}%` }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {totalTasks === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p className="text-lg">No tasks found</p>
          <p className="text-sm">Create some tasks to see the overview</p>
        </div>
      )}
    </div>
  );
};

TaskListNumbers.propTypes = {
  tasks: PropTypes.array,
  currentUser: PropTypes.object
};

export default TaskListNumbers;