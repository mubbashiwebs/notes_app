import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, logout } from '../redux/userSlices';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isAuthenticated, user, error } = useSelector((state) => state.user);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/'); // Redirect to the home page if authenticated
    }
  }, [isAuthenticated, navigate]);

  const handleFormData = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    if (formData.username && formData.email && formData.password) {
      dispatch(registerUser(formData)).unwrap().then(()=>{
        toast.success('Successfully Registered')
      }).catch((error)=>{
        toast.error(error)
      })
    } else {
      // Handle form validation errors
      toast.error('Please fill all the fields')
    
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <h2>Welcome To Notes App!</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={(e) => handleFormData(e.target.name, e.target.value)}
              required
            /><br /><br />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleFormData(e.target.name, e.target.value)}
              required
            /><br /><br />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleFormData(e.target.name, e.target.value)}
              required
            /><br /><br />
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Registering...' : 'Register'}
            </button>
          </form>
          {/* {error && <p className="error">{error}</p>} */}
        </div>
      </div>
    </div>
  );
}

export default Register;
