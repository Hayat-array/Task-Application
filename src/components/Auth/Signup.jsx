import React, { useState } from 'react';

const Signup = ({ onBackToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    email: '',
    age: '',
    sex: '',
    phone: '',
    role: 'employee',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateUniqueId = (role) => {
    const prefix = role === 'admin' ? 'ADM' : 'EMP';
    return prefix + Date.now() + Math.floor(Math.random() * 1000);
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const password = generatePassword();
    const id = generateUniqueId(formData.role);
    
    const newUser = {
      ...formData,
      id,
      password
    };

    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    const duplicate = existingUsers.find(
      (u) => u.phone === newUser.phone || u.email === newUser.email
    );
    
    if (duplicate) {
      alert('User already exists with this phone or email!');
      return;
    }

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Export to JSON file
    const dataStr = JSON.stringify(updatedUsers, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const dataUrl = URL.createObjectURL(dataBlob);
    
    alert(`Account created successfully!\nID: ${id}\nPassword: ${password}\nCredentials have been saved.`);
    
    // Optional: Trigger download
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'users.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (onBackToLogin) onBackToLogin();
  };

  return (
    <div className=" mt-10 mb-10 min-h-screen flex justify-center items-center bg-black">
      <form
        onSubmit={handleSubmit}
        className="border-2 border-green-600 max-h-[550px] bg-gray-900 p-8 rounded-lg shadow-md w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Create New Account</h2>

        {/* Full Name */}
        <input
          type="text"
          name="name"
          required
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        />

        {/* Father's Name */}
        <input
          type="text"
          name="fatherName"
          required
          placeholder="Father's Name"
          value={formData.fatherName}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          required
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        />

        {/* Age */}
        <input
          type="number"
          name="age"
          required
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        />

        {/* Gender */}
        <select
          name="sex"
          required
          value={formData.sex}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        {/* Phone Number */}
        <input
          type="tel"
          name="phone"
          required
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        />

        {/* Role */}
        <select
          name="role"
          required
          value={formData.role}
          onChange={handleChange}
          className="mb-3 w-full px-2 py-1 border border-green-600 rounded-lg bg-black  text-white"
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className=" bg-emerald-600 text-white w-full py-2 rounded hover:bg-emerald-700"
        >
          Sign Up
        </button>

        <p className="text-center mt-4 text-sm text-white">
          Already have an account?{' '}
          <button
            type="button"
            className="text-emerald-600 underline"
            onClick={onBackToLogin}
          >
            Go to Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default Signup;
