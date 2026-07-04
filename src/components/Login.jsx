import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import axios from "axios";


const Login = () => {

  const navigate = useNavigate();

  let [loginData, setloginData] = useState({});
  let [error, setError] = useState({});

  let handleChange = (e) => {
    let { name, value } = e.target;
    setloginData({ ...loginData, [name]: value });
  };


  let handleValidate = () => {
    let formError = {};

    if (!loginData.email) {
      formError.email = "Email is Required";
    }

    if (!loginData.password) {
      formError.password = "Password is Required";
    }

    setError(formError);

    return Object.keys(formError).length === 0;
  };

  const handleClick = () => {
    if (!handleValidate()) {
      return;
    }

    axios
      .post("http://localhost:3000/api/login", loginData)
      .then((res) => {

        const { success, message, token } = res.data;

        if (success) {
          alert(message);

          localStorage.setItem("auth_token", token);

          navigate("/panel/dashboard");
        }

      })
      .catch((err) => {
        const { message } = err.response.data;
        alert(message);
      });
  };


  return (
    <div>

      <div className="grid grid-cols-3 gap-4">
        <div className="..."></div>

        <div className="m-auto mt-5">

          <div className="card w-100 h-auto border border-gray-300 rounded-md shadow-xl p-5 ">
            <h1 className="card-header text-center font-bold text-xl font-serif">Login Page</h1>
            <div className="card-body w-80 h-100 m-auto mt-5">

              <div className=' flex flex-col gap-1'>

                {/* Email */}
                <div>
                  <label className="font-bold text-sm font-serif">Email</label>
                </div>
                <input
                  name="email"
                  className="w-full border border-gray-300 h-8 rounded-md px-2"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange} />
                <p className="text-red-500 text-sm">{error.email}</p>



                {/* Password */}
                <div>
                  <label className="font-bold text-sm font-serif">Password</label>
                </div>
                <input
                  name="password"
                  className="w-full border border-gray-300 h-8 rounded-md px-2"
                  type="password"
                  placeholder="Enter your password"
                  onChange={handleChange} />
                <p className="text-red-500 text-sm">{error.password}</p>




                {/* Login Button */}
                <div className='mt-4'>
                  <button
                    onClick={handleClick}
                    className="w-full bg-blue-500 text-white h-8 rounded-md">Login</button>

                </div>

                {/* Link tag */}
                <div className="mt-4 text-blue-600 text-center">
                  <Link to='/SignUp'>Don't have an Account? SignUp</Link>
                </div>



              </div>

            </div>

          </div>

        </div>


        <div className="..."></div>





      </div>

    </div>
  )
}

export default Login