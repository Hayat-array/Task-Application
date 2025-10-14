// import React from 'react';

// const ProfileModal = ({ userData, onClose }) => {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-[#1c1c1c] rounded-lg w-full max-w-md border border-emerald-600">
//         <div className="p-6">
//           <h2 className="text-2xl font-bold text-white mb-6">Profile Information</h2>
          
//           <div className="space-y-4">
//             <div className="flex items-center space-x-4 mb-6">
//               <div className="bg-emerald-600 rounded-full w-16 h-16 flex items-center justify-center text-white text-xl font-bold">
//                 {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-white">{userData?.name || 'Unknown User'}</h3>
//                 <p className="text-emerald-400 capitalize">{userData?.role || 'User'}</p>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="text-gray-400 text-sm">Employee ID</label>
//                 <p className="text-white font-medium">{userData?.id || 'N/A'}</p>
//               </div>
              
//               <div>
//                 <label className="text-gray-400 text-sm">Email</label>
//                 <p className="text-white font-medium">{userData?.email || 'N/A'}</p>
//               </div>
              
//               <div>
//                 <label className="text-gray-400 text-sm">Phone</label>
//                 <p className="text-white font-medium">{userData?.phone || 'N/A'}</p>
//               </div>
              
//               <div>
//                 <label className="text-gray-400 text-sm">Age</label>
//                 <p className="text-white font-medium">{userData?.age || 'N/A'}</p>
//               </div>
//             </div>

//             <div>
//               <label className="text-gray-400 text-sm">Father's Name</label>
//               <p className="text-white font-medium">{userData?.fatherName || 'N/A'}</p>
//             </div>
//           </div>

//           <div className="flex justify-end mt-6 pt-4 border-t border-gray-700">
//             <button
//               onClick={onClose}
//               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileModal;
import React from 'react';

const ProfileModal = ({ userData, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1c1c1c] rounded-lg w-full max-w-md border border-emerald-600">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-6">Profile Information</h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-emerald-600 rounded-full w-16 h-16 flex items-center justify-center text-white text-xl font-bold">
                {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{userData?.name || 'Unknown User'}</h3>
                <p className="text-emerald-400 capitalize">{userData?.role || 'User'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm">Employee ID</label>
                <p className="text-white font-medium">{userData?.id || 'N/A'}</p>
              </div>
              
              <div>
                <label className="text-gray-400 text-sm">Email</label>
                <p className="text-white font-medium">{userData?.email || 'N/A'}</p>
              </div>
              
              <div>
                <label className="text-gray-400 text-sm">Phone</label>
                <p className="text-white font-medium">{userData?.phone || 'N/A'}</p>
              </div>
              
              <div>
                <label className="text-gray-400 text-sm">Age</label>
                <p className="text-white font-medium">{userData?.age || 'N/A'}</p>
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-sm">Father's Name</label>
              <p className="text-white font-medium">{userData?.fatherName || 'N/A'}</p>
            </div>

            <div>
              <label className="text-gray-400 text-sm">Registration Date</label>
              <p className="text-white font-medium">
                {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          <div className="flex justify-end mt-6 pt-4 border-t border-gray-700">
            <button
              onClick={onClose}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;