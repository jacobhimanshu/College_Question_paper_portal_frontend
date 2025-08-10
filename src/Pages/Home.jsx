// src/pages/Home.jsx
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to College Question Paper Portal</h1>
        <p className="text-gray-600 mb-8">View or upload previous year question papers.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link to="/papers" className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-2xl font-semibold text-blue-600">CSE Papers</h2>
            <p className="text-gray-500 mt-2">Browse all uploaded Computer Science papers.</p>
          </Link>

        

          <Link to="/register" className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-2xl font-semibold text-purple-600">Upload Paper</h2>
            <p className="text-gray-500 mt-2">Upload a question paper (login required).</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
