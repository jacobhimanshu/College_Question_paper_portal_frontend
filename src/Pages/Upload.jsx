
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [formData, setFormData] = useState({
    branch: '',
    semester: '',
    subject: '',
    year: '',
    paperfile: null,
  });
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'paperfile') {
      setFormData({ ...formData, paperfile: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('branch', formData.branch);
    data.append('semester', formData.semester);
    data.append('subject', formData.subject);
    data.append('year', formData.year);
    data.append('paperfile', formData.paperfile);

    try {
      const res = await axios.post('/api/paper/upload', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (res.data.success) {
        setSuccess('✅ Upload successful!');
        setError('');
        setFormData({
          branch: '',
          semester: '',
          subject: '',
          year: '',
          paperfile: null,
        });
      } else {
        setError(res.data.message || ' Upload failed');
        setSuccess('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
      setSuccess('');
    }
  };

  const handleLogout = async() => {
    try {
      const res = await axios.post('/api/v1/user/logout',{})
      console.log("logout",res)
    } catch (error) {
        console.log("logout",error)
    }
  localStorage.removeItem('token'); 
  navigate('/');
};

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">
          Upload Question Paper <span className="text-3xl">+</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="branch"
            placeholder="Branch"
            value={formData.branch}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="semester"
            placeholder="Semester"
            value={formData.semester}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="file"
            name="paperfile"
            accept="application/pdf"
            onChange={handleChange}
            required
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border file:border-gray-300 file:rounded-md file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition duration-200"
          >
            Upload
          </button>
        </form>

        {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
        {success && <p className="mt-4 text-green-600 text-sm">{success}</p>}
            <br/>
<div className="flex justify-end mb-4">
  <button
    onClick={handleLogout}
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm shadow"
  >
    Logout
  </button>
</div>


      </div>
    </div>
  );
};

export default Upload;
