import React from 'react';

const TaskList = () => {
  const tasks = [
    {
      id: 1,
      priority: 'High',
      date: '3 Nov 2024',
      title: 'Make A YouTube Video',
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem natus a, et odit sint placeat consequuntur nam excepturi provident esse! Dolore odit enim sunt deserunt consequuntur.',
      bgColor: 'bg-red-400',
    },
    {
      id: 2,
      priority: 'Medium',
      date: '4 Nov 2024',
      title: 'Update Portfolio',
      description: 'Update your personal portfolio with new projects and case studies.',
      bgColor: 'bg-yellow-400',
    },
    {
      id: 3,
      priority: 'Low',
      date: '5 Nov 2024',
      title: 'Plan Next Week',
      description: 'Plan tasks and goals for the upcoming week.',
      bgColor: 'bg-green-400',
    },
    {
      id: 4,
      priority: 'High',
      date: '6 Nov 2024',
      title: 'Client Meeting',
      description: 'Prepare for the meeting with the new client and finalize the proposal.',
      bgColor: 'bg-blue-400',
    },
    {
      id: 5,
      priority: 'Medium',
      date: '7 Nov 2024',
      title: 'Read Design Articles',
      description: 'Catch up on recent articles about UI/UX trends.',
      bgColor: 'bg-indigo-400',
    },
  ];

  return (
    <div
      id="tasklist"
      className="h-[55%] p-5 overflow-x-auto flex w-full justify-start gap-5 flex-nowrap mt-10"
    >
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`h-full flex-shrink-0 w-[300px] ${task.bgColor} rounded-xl p-4 shadow-md text-white `}
        >
          <div className="flex justify-between items-center">
            <h3 className="bg-white text-black text-xs font-semibold px-3 py-1 rounded">
              {task.priority}
            </h3>
            <h4 className="text-sm">{task.date}</h4>
          </div>
          <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
          <p className="text-sm mt-2">{task.description}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
