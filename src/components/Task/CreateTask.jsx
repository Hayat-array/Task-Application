// import React, { useState } from 'react';

// const CreateTask = ({ onTaskCreated, users }) => {
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     dueDate: '',
//     assignee: '',
//     category: '',
//     priority: 'medium'
//   });

//   const generateId = () => Date.now().toString();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!formData.title || !formData.dueDate || !formData.assignee) {
//       alert('Please fill in all required fields');
//       return;
//     }

//     const newTask = {
//       ...formData,
//       id: generateId(),
//       status: 'pending'
//     };

//     onTaskCreated(newTask);
    
//     // Reset form
//     setFormData({
//       title: '',
//       description: '',
//       dueDate: '',
//       assignee: '',
//       category: '',
//       priority: 'medium'
//     });

//     alert('Task created successfully!');
//   };

//   const handleChange = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   return (
//     <div className="p-5 bg-[#1C1C1C] rounded border border-emerald-600">
//       <h2 className="text-xl font-bold text-white mb-4">Create New Task</h2>
      
//       <form onSubmit={handleSubmit} className="flex flex-wrap gap-4">
//         <div className="w-full md:w-1/2 space-y-4">
//           <div>
//             <label className="text-sm text-gray-300 mb-1 block">Task Title *</label>
//             <input
//               value={formData.title}
//               onChange={(e) => handleChange('title', e.target.value)}
//               className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
//               type="text"
//               placeholder="Enter task title"
//               required
//             />
//           </div>
          
//           <div>
//             <label className="text-sm text-gray-300 mb-1 block">Due Date *</label>
//             <input
//               value={formData.dueDate}
//               onChange={(e) => handleChange('dueDate', e.target.value)}
//               className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
//               type="date"
//               required
//             />
//           </div>
          
//           <div>
//             <label className="text-sm text-gray-300 mb-1 block">Assign To *</label>
//             <select
//               value={formData.assignee}
//               onChange={(e) => handleChange('assignee', e.target.value)}
//               className="text-sm py-2 px-3 w-full rounded outline-none bg-black border border-emerald-600 text-white"
//               required
//             >
//               <option value="">Select an employee</option>
//               {users.map((user) => (
//                 <option key={user.id} value={user.id}>
//                   {user.name} ({user.id})
//                 </option>
//               ))}
//             </select>
//           </div>
          
//           <div>
//             <label className="text-sm text-gray-300 mb-1 block">Category</label>
//             <input
//               value={formData.category}
//               onChange={(e) => handleChange('category', e.target.value)}
//               className="text-sm py-2 px-3 w-full rounded outline-none bg-transparent border border-emerald-600 text-white"
//               type="text"
//               placeholder="e.g., Design, Development"
//             />
//           </div>

//           <div>
//             <label className="text-sm text-gray-300 mb-1 block">Priority</label>
//             <select
//               value={formData.priority}
//               onChange={(e) => handleChange('priority', e.target.value)}
//               className="text-sm py-2 px-3 w-full rounded outline-none bg-black border border-emerald-600 text-white"
//             >
//               <option value="low">Low</option>
//               <option value="medium">Medium</option>
//               <option value="high">High</option>
//             </select>
//           </div>
//         </div>

//         <div className="w-full md:w-2/5 flex flex-col">
//           <label className="text-sm text-gray-300 mb-1">Description</label>
//           <textarea
//             value={formData.description}
//             onChange={(e) => handleChange('description', e.target.value)}
//             className="flex-1 text-sm py-2 px-3 rounded outline-none bg-transparent border border-emerald-600 text-white"
//             placeholder="Task description..."
//             rows="6"
//           />
//           <button
//             type="submit"
//             className="bg-emerald-600 hover:bg-emerald-700 py-2 rounded text-white font-medium mt-4"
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