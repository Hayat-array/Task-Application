import React, { useState } from 'react';
import PropTypes from 'prop-types';

function Login({ handleLogin, onShowSignup }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(identifier, password);
    setIdentifier('');
    setPassword('');
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-1000">
      <form onSubmit={submitHandler} className="bg-black border border-emerald-600 p-8 rounded-lg shadow-md w-full text-black max-w-sm">
        <h2 className="text-2xl border-emerald-600 font-bold mb-6 text-center">Login</h2>

        <input
          type="text"
          placeholder="ID, Email or Phone"
          value={identifier}
          required
          onChange={(e) => setIdentifier(e.target.value)}
          className="mb-3 w-full px-4 py-2 border rounded border-emerald-600"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          autoComplete="current-password"
          onChange={(e) => setPassword(e.target.value)}
          className="mb-3 w-full px-4 py-2 border rounded border-emerald-600"
        />

        <button
          type="submit"
          className="bg-emerald-600 text-white w-full py-2 rounded hover:bg-emerald-700"
        >
          Login
        </button>

        <div className="text-center mt-4">
          <p className="text-sm">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onShowSignup}
              className="text-emerald-600 hover:underline font-medium"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}

Login.propTypes = {
  handleLogin: PropTypes.func.isRequired,
  onShowSignup: PropTypes.func.isRequired,
};

export default Login;

