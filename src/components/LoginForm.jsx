import React from "react";
 import { Link } from "react-router-dom";

const LoginForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pinke-100">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-pink-500 mb-2">
          Log In
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Welcome back! Please enter your details
        </p>

        <form className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div className="flex justify-between text-sm text-pink-500 ">
            <a href="#" className="hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-2 rounded-lg font-semibold hover:bg-pink-600 transition"
          >
            Log in
          </button>

          <div className="text-center text-gray-500 text-sm my-2">
            
            Or continue with
          </div>

          <div className="flex justify-center gap-4">
            <button className="border border-gray-300 rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-100">
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                
                alt="Google"
                className="w-5 h-5"
              />
              Google
            </button>
            <button className="border border-gray-300 rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-100">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Facebook_icon.svg"
                
                alt="Facebook"
                className="w-5 h-5"
              />
              Facebook
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
    
         {/* import { Link } from "react-router-dom"; */}


        <Link to="/signup" className="text-pink-500 hover:underline font-semibold">
        Sign up
        </Link>


        </p>
      </div>
    </div>
  );
};

export default LoginForm;
