import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
  const [userData] = useContext(AuthContext);
  const [displayData, setDisplayData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      if (Array.isArray(userData)) {
        // Admin view - show all employees
        setDisplayData(userData);
      } else if (userData && userData.employees) {
        // Employee view - show only current user
        setDisplayData([userData]);
      } else {
        setError("No task data available");
      }
    } catch (err) {
      setError("Error loading task data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userData]);

  if (loading) {
    return (
      <div className="bg-[#1c1c1c] p-5 mt-5 rounded min-h-[200px] flex items-center justify-center">
        <p className="text-white">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#1c1c1c] p-5 mt-5 rounded min-h-[200px] flex items-center justify-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1c1c1c] p-5 mt-5 rounded min-h-[200px] overflow-auto">
      <div className="bg-emerald-600 mb-2 px-4 py-3 flex flex-wrap justify-between rounded font-semibold text-white">
        <h2 className="w-full md:w-1/5 text-lg mb-2 md:mb-0">Employee</h2>
        <h3 className="w-1/4 md:w-1/5 text-lg">New</h3>
        <h5 className="w-1/4 md:w-1/5 text-lg">Active</h5>
        <h5 className="w-1/4 md:w-1/5 text-lg">Completed</h5>
        <h5 className="w-1/4 md:w-1/5 text-lg">Failed</h5>
      </div>

      {displayData.length === 0 ? (
        <p className="text-white text-center py-5">No employees found</p>
      ) : (
        displayData.map((user) => (
          <div
            key={user.id}
            className="border-2 border-emerald-500 mb-3 px-4 py-3 flex flex-wrap justify-between rounded hover:bg-[#2a2a2a] transition-colors"
          >
            <div className="w-full md:w-1/5 mb-2 md:mb-0">
              <h2 className="text-lg font-medium text-white truncate">
                {user.name}
              </h2>
              <p className="text-sm text-gray-400 truncate">{user.email}</p>
            </div>
            
            <TaskCountCell count={user.taskCount?.newTask || 0} color="text-blue-400" />
            <TaskCountCell count={user.taskCount?.active || 0} color="text-yellow-400" />
            <TaskCountCell count={user.taskCount?.completed || 0} color="text-green-400" />
            <TaskCountCell count={user.taskCount?.failed || 0} color="text-red-400" />
          </div>
        ))
      )}
    </div>
  );
};

const TaskCountCell = ({ count, color }) => (
  <div className={`w-1/4 md:w-1/5 text-lg font-medium ${color} text-center`}>
    {count}
  </div>
);

export default AllTask;

