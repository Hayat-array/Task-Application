// // import React, { useState, useEffect } from 'react';
// // import Login from './components/Auth/Login';
// // import Signup from './components/Auth/Signup';
// // import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
// // import AdminDashboard from './components/Dashboard/AdminDashboard';
// // const handleLogin = (identifier, password) => {
  
// // };
// // const App = () => {
// //   const [user, setUser] = useState(null);
// //   const [showSignup, setShowSignup] = useState(false);
// //   const [loggedInUserData, setLoggedInUserData] = useState(null);

// //   useEffect(() => {
// //     const loggedInUser = localStorage.getItem('loggedInUser');
// //     if (loggedInUser) {
// //       const userData = JSON.parse(loggedInUser);
// //       setUser(userData.role);
// //       setLoggedInUserData(userData.data || null);
// //     }
// //   }, []);

// //   const handleLogin = (identifier, password) => {
// //     // const users = JSON.parse(localStorage.getItem('users')) || [];
    
// //     // Find user by ID, email, or phone
// //   const users = JSON.parse(localStorage.getItem('users')) || [];
// //   const userFound = users.find(u => 
// //     u.id === identifier || 
// //     u.email === identifier || 
// //     u.phone === identifier  // Direct phone comparison
// //   );

// //     if (userFound && userFound.password === password) {
// //       setUser(userFound.role);
// //       setLoggedInUserData(userFound);
// //       localStorage.setItem(
// //         'loggedInUser',
// //         JSON.stringify({ role: userFound.role, data: userFound })
// //       );
// //       console.log(`Logged in as ${userFound.role}`);
// //     } else {
// //       alert('Invalid Credentials');
// //     }
// //   };

// //   return (
// //     <>
// //       {!user && !showSignup && (
// //         <Login
// //           handleLogin={handleLogin}
// //           onShowSignup={() => setShowSignup(true)}
// //         />
// //       )}

// //       {!user && showSignup && (
// //         <Signup onBackToLogin={() => setShowSignup(false)} />
// //       )}

// //       {user === 'admin' && <AdminDashboard changeUser={setUser} />}
// //       {user === 'employee' && (
// //         <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
// //       )}
// //     </>
// //   );
// // };

// // export default App;
// import React, { useState, useEffect } from 'react';
// import Login from './components/Auth/Login';
// import Signup from './components/Auth/Signup';
// import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
// import AdminDashboard from './components/Dashboard/AdminDashboard';

// const App = () => {
//   const [user, setUser] = useState(null);
//   const [showSignup, setShowSignup] = useState(false);
//   const [loggedInUserData, setLoggedInUserData] = useState(null);

//   useEffect(() => {
//     const loggedInUser = localStorage.getItem('loggedInUser');
//     if (loggedInUser) {
//       const userData = JSON.parse(loggedInUser);
//       setUser(userData.role);
//       setLoggedInUserData(userData.data || null);
//     }
//   }, []);

//   const handleLogin = (identifier, password) => {
//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const userFound = users.find(u => 
//       u.id === identifier || 
//       u.email === identifier || 
//       u.phone === identifier
//     );

//     if (userFound && userFound.password === password) {
//       setUser(userFound.role);
//       setLoggedInUserData(userFound);
//       localStorage.setItem(
//         'loggedInUser',
//         JSON.stringify({ role: userFound.role, data: userFound })
//       );
//       console.log(`Logged in as ${userFound.role}`);
//     } else {
//       alert('Invalid Credentials');
//     }
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setLoggedInUserData(null);
//     localStorage.removeItem('loggedInUser');
//   };

//   return (
//     <>
//       {!user && !showSignup && (
//         <Login
//           handleLogin={handleLogin}
//           onShowSignup={() => setShowSignup(true)}
//         />
//       )}

//       {!user && showSignup && (
//         <Signup onBackToLogin={() => setShowSignup(false)} />
//       )}

//       {user === 'admin' && (
//         <AdminDashboard 
//           changeUser={setUser} 
//           userData={loggedInUserData}
//           onLogout={handleLogout}
//         />
//       )}
//       {user === 'employee' && (
//         <EmployeeDashboard 
//           changeUser={setUser} 
//           data={loggedInUserData}
//           onLogout={handleLogout}
//         />
//       )}
//     </>
//   );
// };

// export default App;
import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';

const App = () => {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedInUserData(userData.data || null);
    }
  }, []);

  const handleLogin = (identifier, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userFound = users.find(u => 
      u.id === identifier || u.email === identifier || u.phone === identifier
    );

    if (userFound && userFound.password === password) {
      setUser(userFound.role);
      setLoggedInUserData(userFound);
      localStorage.setItem('loggedInUser', JSON.stringify({ 
        role: userFound.role, 
        data: userFound 
      }));
    } else {
      alert('Invalid Credentials');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setLoggedInUserData(null);
    localStorage.removeItem('loggedInUser');
  };

  return (
    <div className="min-h-screen bg-black">
      {!user && !showSignup && (
        <Login
          handleLogin={handleLogin}
          onShowSignup={() => setShowSignup(true)}
        />
      )}

      {!user && showSignup && (
        <Signup onBackToLogin={() => setShowSignup(false)} />
      )}

      {user === 'admin' && (
        <AdminDashboard 
          userData={loggedInUserData}
          onLogout={handleLogout}
        />
      )}
      
      {user === 'employee' && (
        <EmployeeDashboard 
          data={loggedInUserData}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default App;