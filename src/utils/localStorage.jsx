// Predefined employee data
const employees = [
  {
    id: 1,
    email: "e@e.com",
    password: "123",
    firstName: "Ali",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Monthly Report",
        taskDate: "2024-11-10",
        taskDescription: "Prepare monthly report",
        description: "Prepare monthly report",
        date: "2024-11-10",
        category: "Reports"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Client Meeting",
        taskDate: "2024-11-05",
        taskDescription: "Client meeting",
        description: "Client meeting",
        date: "2024-11-05",
        category: "Meetings"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Update Documentation",
        taskDate: "2024-11-08",
        taskDescription: "Update project documentation",
        description: "Update project documentation",
        date: "2024-11-08",
        category: "Documentation"
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    firstName: "Asad",
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team Training",
        taskDate: "2024-11-03",
        taskDescription: "Team training session",
        description: "Team training session",
        date: "2024-11-03",
        category: "Training"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Organize Files",
        taskDate: "2024-11-07",
        taskDescription: "Organize files",
        description: "Organize files",
        date: "2024-11-07",
        category: "Organization"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Research Software",
        taskDate: "2024-11-15",
        taskDescription: "Research new software",
        description: "Research new software",
        date: "2024-11-15",
        category: "Research"
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    firstName: "Hamza",
    tasks: [
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Budget Analysis",
        taskDate: "2024-11-04",
        taskDescription: "Complete budget analysis",
        description: "Complete budget analysis",
        date: "2024-11-04",
        category: "Finance"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Slides",
        taskDate: "2024-11-09",
        taskDescription: "Prepare presentation slides",
        description: "Prepare presentation slides",
        date: "2024-11-09",
        category: "Presentations"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Submit Proposal",
        taskDate: "2024-11-06",
        taskDescription: "Submit project proposal",
        description: "Submit project proposal",
        date: "2024-11-06",
        category: "Projects"
      }
    ],
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    firstName: "Zain",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Review Feedback",
        taskDate: "2024-11-11",
        taskDescription: "Review team feedback",
        description: "Review team feedback",
        date: "2024-11-11",
        category: "Feedback"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Plan Sprint",
        taskDate: "2024-11-12",
        taskDescription: "Plan next sprint",
        description: "Plan next sprint",
        date: "2024-11-12",
        category: "Planning"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Code Review",
        taskDate: "2024-11-01",
        taskDescription: "Conduct code review",
        description: "Conduct code review",
        date: "2024-11-01",
        category: "Development"
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    firstName: "Faizan",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "System Performance Check",
        taskDate: "2024-11-13",
        taskDescription: "Check system performance",
        description: "Check system performance",
        date: "2024-11-13",
        category: "Monitoring"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Server Issues",
        taskDate: "2024-11-02",
        taskDescription: "Fix server issues",
        description: "Fix server issues",
        date: "2024-11-02",
        category: "Maintenance"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Troubleshooting Docs",
        taskDate: "2024-11-14",
        taskDescription: "Document troubleshooting steps",
        description: "Document troubleshooting steps",
        date: "2024-11-14",
        category: "Documentation"
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1
    }
  },
  {
    "id": "2",
    "email": "employee2@example.com",
    "password": "123",
    "name": "Asad",
    "fatherName": "SHAHADAT ALI ",
    "age": "22",
    "sex": "Male",
    "role": "employee",
  },
  {
    "name": "Hayat Ali",
    "fatherName": "SHAHADAT ALI ",
    "age": "22",
    "sex": "Male",
    "phone": "9079728844",
    "password": "Hayat@1234",
    "role": "admin",
    "id": "EMP1752489848929892"
  },
  {
    "name": "Firoj",
    "fatherName": "Shahadat Ali ",
    "age": "22",
    "sex": "Male",
    "phone": "9079728844",
    "password": "123",
    "role": "employee",
    "id": "EMP1752489931244224"
  },
  {
    "name": "Hayat Ali",
    "fatherName": "SHAHADAT ALI ",
    "age": "22",
    "sex": "Male",
    "phone": "9079728844",
    "password": "123",
    "role": "admin",
    "id": "EMP1752490967741924"
  },
  {
    "name": "Hayat Ali",
    "fatherName": "SHAHADAT ALI ",
    "age": "22",
    "sex": "Male",
    "phone": "9079728844",
    "password": "123",
    "role": "admin",
    "id": "EMP175249103130713"
  },
  {
    "name": "text",
    "fatherName": "halal",
    "age": "22",
    "sex": "Male",
    "phone": "83838383",
    "password": "123",
    "role": "employee",
    "id": "EMP1752491308095592",
    "email": "83838383@app.com"
  },
  {
    "name": "Hayat Ali",
    "fatherName": "Shahadat Ali ",
    "age": "21",
    "sex": "Male",
    "phone": "74848",
    "password": "123",
    "role": "admin",
    "id": "EMP1752491449763620",
    "email": "74848@app.com"
  },
  {
    "name": "Sabbir ",
    "fatherName": "Shahadat Ali ",
    "age": "22",
    "sex": "Male",
    "phone": "784848",
    "password": "111",
    "role": "employee",
    "id": "EMP175249227895952",
    "email": "784848@app.com"
  },
  {
    "name": "salman",
    "fatherName": "mukhtayar ",
    "email": "salman@gmail.com",
    "age": "25",
    "sex": "Male",
    "phone": "456565",
    "password": "111",
    "role": "employee",
    "id": "EMP1752492556687394"
  },
  {
    "name": "Himanshu",
    "fatherName": "Rajesh JI ",
    "email": "himanshu@gmail.com",
    "age": "17",
    "sex": "Male",
    "phone": "383737373",
    "password": "786",
    "role": "employee",
    "id": "EMP1752513522816906"
  },
  {
    "name": "",
    "fatherName": "",
    "email": "",
    "age": "",
    "sex": "",
    "phone": "",
    "role": "employee",
    "id": "EMP1752607382126418",
    "password": "dakIhUpe"
  },
  {
    "name": "Saddik Rander",
    "fatherName": "Mukhtyar ji",
    "email": "saddik@gmail.com",
    "age": "23",
    "sex": "Male",
    "phone": "9393383838",
    "role": "employee",
    "id": "EMP1752608030830180",
    "password": "f9c6c967"
  },
  {
    "name": "Mumtaz",
    "fatherName": "Haji Ji",
    "email": "Mumtaz@gmail.com",
    "age": "45",
    "sex": "Female",
    "phone": "6375919601",
    "role": "admin",
    "id": "ADM1752609956898942",
    "password": "9FlS0jaM"
  }
];
const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];

// Set data to localStorage
export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
};

// Get data from localStorage
export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees')) || [];
  const admin = JSON.parse(localStorage.getItem('admin')) || [];
  return { employees, admin };
};


// const employees = [
//   {
//     id: 1,
//     email: "e@e.com",
//     password: "123",
//     firstName: "Ali",
//     tasks: [
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Prepare Monthly Report",
//         taskDate: "2024-11-10",
//         taskDescription: "Prepare monthly report",
//         description: "Prepare monthly report",
//         date: "2024-11-10",
//         category: "Reports"
//       },
//       {
//         active: false,
//         newTask: false,
//         completed: true,
//         failed: false,
//         taskTitle: "Client Meeting",
//         taskDate: "2024-11-05",
//         taskDescription: "Client meeting",
//         description: "Client meeting",
//         date: "2024-11-05",
//         category: "Meetings"
//       },
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Update Documentation",
//         taskDate: "2024-11-08",
//         taskDescription: "Update project documentation",
//         description: "Update project documentation",
//         date: "2024-11-08",
//         category: "Documentation"
//       }
//     ],
//     taskCount: {
//       active: 2,
//       newTask: 1,
//       completed: 1,
//       failed: 0
//     }
//   },
//   {
//     id: 2,
//     email: "employee2@example.com",
//     password: "123",
//     firstName: "Asad",
//     tasks: [
//       {
//         active: false,
//         newTask: false,
//         completed: true,
//         failed: false,
//         taskTitle: "Team Training",
//         taskDate: "2024-11-03",
//         taskDescription: "Team training session",
//         description: "Team training session",
//         date: "2024-11-03",
//         category: "Training"
//       },
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Organize Files",
//         taskDate: "2024-11-07",
//         taskDescription: "Organize files",
//         description: "Organize files",
//         date: "2024-11-07",
//         category: "Organization"
//       },
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Research Software",
//         taskDate: "2024-11-15",
//         taskDescription: "Research new software",
//         description: "Research new software",
//         date: "2024-11-15",
//         category: "Research"
//       }
//     ],
//     taskCount: {
//       active: 2,
//       newTask: 1,
//       completed: 1,
//       failed: 0
//     }
//   },
//   {
//     id: 3,
//     email: "employee3@example.com",
//     password: "123",
//     firstName: "Hamza",
//     tasks: [
//       {
//         active: false,
//         newTask: false,
//         completed: true,
//         failed: false,
//         taskTitle: "Budget Analysis",
//         taskDate: "2024-11-04",
//         taskDescription: "Complete budget analysis",
//         description: "Complete budget analysis",
//         date: "2024-11-04",
//         category: "Finance"
//       },
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Prepare Slides",
//         taskDate: "2024-11-09",
//         taskDescription: "Prepare presentation slides",
//         description: "Prepare presentation slides",
//         date: "2024-11-09",
//         category: "Presentations"
//       },
//       {
//         active: false,
//         newTask: false,
//         completed: false,
//         failed: true,
//         taskTitle: "Submit Proposal",
//         taskDate: "2024-11-06",
//         taskDescription: "Submit project proposal",
//         description: "Submit project proposal",
//         date: "2024-11-06",
//         category: "Projects"
//       }
//     ],
//     taskCount: {
//       active: 1,
//       newTask: 1,
//       completed: 1,
//       failed: 1
//     }
//   },
//   {
//     id: 4,
//     email: "employee4@example.com",
//     password: "123",
//     firstName: "Zain",
//     tasks: [
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Review Feedback",
//         taskDate: "2024-11-11",
//         taskDescription: "Review team feedback",
//         description: "Review team feedback",
//         date: "2024-11-11",
//         category: "Feedback"
//       },
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Plan Sprint",
//         taskDate: "2024-11-12",
//         taskDescription: "Plan next sprint",
//         description: "Plan next sprint",
//         date: "2024-11-12",
//         category: "Planning"
//       },
//       {
//         active: false,
//         newTask: false,
//         completed: true,
//         failed: false,
//         taskTitle: "Code Review",
//         taskDate: "2024-11-01",
//         taskDescription: "Conduct code review",
//         description: "Conduct code review",
//         date: "2024-11-01",
//         category: "Development"
//       }
//     ],
//     taskCount: {
//       active: 2,
//       newTask: 1,
//       completed: 1,
//       failed: 0
//     }
//   },
//   {
//     id: 5,
//     email: "employee5@example.com",
//     password: "123",
//     firstName: "Faizan",
//     tasks: [
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "System Performance Check",
//         taskDate: "2024-11-13",
//         taskDescription: "Check system performance",
//         description: "Check system performance",
//         date: "2024-11-13",
//         category: "Monitoring"
//       },
//       {
//         active: false,
//         newTask: false,
//         completed: false,
//         failed: true,
//         taskTitle: "Fix Server Issues",
//         taskDate: "2024-11-02",
//         taskDescription: "Fix server issues",
//         description: "Fix server issues",
//         date: "2024-11-02",
//         category: "Maintenance"
//       },
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Troubleshooting Docs",
//         taskDate: "2024-11-14",
//         taskDescription: "Document troubleshooting steps",
//         description: "Document troubleshooting steps",
//         date: "2024-11-14",
//         category: "Documentation"
//       }
//     ],
//     taskCount: {
//       active: 2,
//       newTask: 1,
//       completed: 0,
//       failed: 1
//     }
//   }
// ];



// const admin = [
//   {
//     "id": 1,
//     "email": "admin@example.com",
//     "password": "123"
//   }
// ];

// export const setLocalStorage=()=>{
//           localStorage.setItem('employees',JSON.stringify(employees))
//           localStorage.setItem('admin',JSON.stringify(admin))
// }
// export const getLocalStorage=()=>{
//          const employees = JSON.parse(localStorage.getItem('employees'))
//          const Admin = JSON.parse(localStorage.getItem('admin'))
//          return {employees, admin}
//   }