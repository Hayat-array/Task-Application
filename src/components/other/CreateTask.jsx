// import React, { useContext, useState } from 'react';
// import { AuthContext } from '../../context/AuthProvider';

// const CreateTask = () => {
//   const [userData, setUserData] = useContext(AuthContext);

//   const [taskTitle, setTaskTitle] = useState('');
//   const [taskDescription, setTaskDescription] = useState('');
//   const [taskDate, setTaskDate] = useState('');
//   const [assignTo, setAssignTo] = useState('');
//   const [category, setCategory] = useState('');
//   const [priority, setPriority] = useState('medium');

//   const generateId = () => {
//     return Date.now().toString(36) + Math.random().toString(36).substr(2);
//   };

//   const submitHandler = (e) => {
//     e.preventDefault();

//     if (!taskTitle || !taskDescription || !taskDate || !assignTo || !category) {
//       alert('Please fill in all fields');
//       return;
//     }

//     // Create task with proper structure matching your data
//     const newTask = {
//       active: false,
//       newTask: true,
//       completed: false,
//       failed: false,
//       taskTitle: taskTitle,
//       taskDescription: taskDescription,
//       taskDate: taskDate,
//       description: taskDescription,
//       date: taskDate,
//       category: category,
//       priority: priority,
//     };

//     // Find the user and update their tasks
//     let userFound = false;
//     const updatedData = userData.map((user) => {
//       // Check both name and firstName properties
//       const userName = user.name || user.firstName || '';
//       const userEmail = user.email || '';
      
//       if (userName === assignTo || userEmail === assignTo) {
//         userFound = true;
        
//         // Create updated tasks array
//         const updatedTasks = Array.isArray(user.tasks) 
//           ? [...user.tasks, newTask] 
//           : [newTask];
        
//         // Create updated taskCount
//         const currentTaskCount = user.taskCount || {
//           active: 0,
//           newTask: 0,
//           completed: 0,
//           failed: 0
//         };
        
//         return {
//           ...user,
//           tasks: updatedTasks,
//           taskCount: {
//             ...currentTaskCount,
//             newTask: (currentTaskCount.newTask || 0) + 1,
//           },
//         };
//       }
//       return user;
//     });

//     if (!userFound) {
//       alert(`Employee "${assignTo}" not found. Please check the name and try again.`);
//       return;
//     }

//     setUserData(updatedData);
//     localStorage.setItem('employees', JSON.stringify(updatedData));

//     // Reset form
//     setTaskTitle('');
//     setTaskDescription('');
//     setTaskDate('');
//     setAssignTo('');
//     setCategory('');
//     setPriority('medium');

//     alert('Task created successfully!');
//   };

//   // Get list of available employees for dropdown
//   const availableEmployees = userData 
//     ? userData.filter(user => user.role === 'employee')
//       .map(user => user.name || user.firstName || user.email || 'Unknown')
//     : [];

//   return (
//     <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
//       <form onSubmit={submitHandler} className="flex flex-wrap w-full items-start justify-between">
//         <div className="w-full md:w-1/2 mb-4">
//           <div className="mb-4">
//             <label className="text-sm text-gray-300 mb-1 block">Task Title</label>
//             <input
//               value={taskTitle}
//               onChange={(e) => setTaskTitle(e.target.value)}
//               className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
//               type="text"
//               placeholder="Make a UI design"
//               required
//             />
//           </div>
          
//           <div className="mb-4">
//             <label className="text-sm text-gray-300 mb-1 block">Date</label>
//             <input
//               value={taskDate}
//               onChange={(e) => setTaskDate(e.target.value)}
//               className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
//               type="date"
//               required
//             />
//           </div>
          
//           <div className="mb-4">
//             <label className="text-sm text-gray-300 mb-1 block">Assign to</label>
//             {availableEmployees.length > 0 ? (
//               <select
//                 value={assignTo}
//                 onChange={(e) => setAssignTo(e.target.value)}
//                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-gray-800 border-[1px] border-gray-400 text-white"
//                 required
//               >
//                 <option value="">Select an employee</option>
//                 {availableEmployees.map((employee, index) => (
//                   <option key={index} value={employee}>
//                     {employee}
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <input
//                 value={assignTo}
//                 onChange={(e) => setAssignTo(e.target.value)}
//                 className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
//                 type="text"
//                 placeholder="Employee Name"
//                 required
//               />
//             )}
//           </div>
          
//           <div className="mb-4">
//             <label className="text-sm text-gray-300 mb-1 block">Category</label>
//             <input
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
//               type="text"
//               placeholder="Design, Dev, etc."
//               required
//             />
//           </div>

//           <div className="mb-4">
//             <label className="text-sm text-gray-300 mb-1 block">Priority</label>
//             <select
//               value={priority}
//               onChange={(e) => setPriority(e.target.value)}
//               className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-gray-800 border-[1px] border-gray-400 text-white"
//             >
//               <option value="low">Low</option>
//               <option value="medium">Medium</option>
//               <option value="high">High</option>
//             </select>
//           </div>
//         </div>

//         <div className="w-full md:w-2/5 flex flex-col items-start">
//           <label className="text-sm text-gray-300 mb-1">Description</label>
//           <textarea
//             value={taskDescription}
//             onChange={(e) => setTaskDescription(e.target.value)}
//             className="w-full h-44 text-sm py-2 px-2 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white"
//             placeholder="Add a description of the task"
//             cols="30"
//             rows="10"
//             required
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-emerald-500 hover:bg-emerald-600 px-5 py-2 rounded text-sm mt-4 w-full text-white font-medium"
//           >
//             Create Task
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;

import React, { useState } from 'react';
import { notificationService } from "../other/Header";

const CreateTask = ({ onTaskCreated, users }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignee: '',
    category: '',
    priority: 'medium'
  });

  const generateId = () => Date.now().toString();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.dueDate || !formData.assignee) {
      alert('Please fill in all required fields');
      return;
    }

    const newTask = {
      ...formData,
      id: generateId(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Create the task
    onTaskCreated(newTask);
    
    // Send notification to the assigned user
    const assignedUser = users.find(user => user.id === formData.assignee);
    if (assignedUser) {
      notificationService.notifyTaskAssigned(newTask, formData.assignee);
    }

    // Also notify admin about new task assignment
    notificationService.addNotification({
      userId: 'admin',
      type: 'task_created',
      text: `New task "${newTask.title}" assigned to ${assignedUser?.name || 'Unknown User'}`,
      taskId: newTask.id
    });
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      assignee: '',
      category: '',
      priority: 'medium'
    });

    alert('Task created successfully! Notification sent to the assigned user.');
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="p-5 bg-[#1C1C1C] rounded border border-emerald-600">
      <h2 className="text-xl font-bold text-white mb-4">Create New Task</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-4">
        <div className="w-full md:w-1/2 space-y-4">
          <div>
            <label className="text-sm text-gray-300 mb-1 block">Task Title *</label>
            <input
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
              type="text"
              placeholder="Enter task title"
              required
            />
          </div>
          
          <div>
            <label className="text-sm text-gray-300 mb-1 block">Due Date *</label>
            <input
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
              type="date"
              required
            />
          </div>
          
          <div>
            <label className="text-sm text-gray-300 mb-1 block">Assign To *</label>
            <select
              value={formData.assignee}
              onChange={(e) => handleChange('assignee', e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-black border border-emerald-600 text-white"
              required
            >
              <option value="">Select an employee</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.id})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="text-sm text-gray-300 mb-1 block">Category</label>
            <input
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
              type="text"
              placeholder="e.g., Design, Development"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 mb-1 block">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              className="text-sm py-2 px-3 w-full rounded outline-none bg-black border border-emerald-600 text-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="w-full md:w-2/5 flex flex-col">
          <label className="text-sm text-gray-300 mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="flex-1 text-sm py-2 px-3 rounded outline-none bg-transparent border border-emerald-600 text-white"
            placeholder="Task description..."
            rows="6"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 py-2 rounded text-white font-medium mt-4"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;