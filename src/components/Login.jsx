import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loginData, setLoginData] = useState({});
  const [error, setError] = useState({});
  let navigate= useNavigate();

  const handleChange = (e) => {
    console.log(e);
    console.log(e.target.value);

    let { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  console.log(loginData);

  const handleClick = (e) => {
    e.preventDefault();
    handleValidate(loginData);
    
  };

let handleValidate = (loginData)=>{
    let formError = {};
 
    if(!loginData.email){
      formError.email = "Email is Required";
    }
    if(!loginData.password){
      formError.password = "Password is Required";
    }
    else{
      console.log("Api Data",loginData);
      navigate("/panel/dashboard");
    }
    setError(formError);

  }

  return (
    <div className="grid grid-cols-3 gap-4 mt-10">
      <div className="..."></div>
      <div className="m-auto">
        <div className="card w-100 h-100 border-2 border-black-200 rounded-md shadow-xl/50">
          <h1 className="card-header text-center font-bold text-xl">Login</h1>
          <div className="card-body w-50 h-100 m-auto mt-8">
            <div className="mb-4">
              <div>
                <label htmlFor="" className="font-bold text-sm">
                  Email
                </label>
              </div>

              <input
                type="email"
                className="w-full border-1 border-black-500 h=8 rounded md"
                name="email"
                onChange={handleChange}
              />

              <p className="text-red-600">{error.email}</p>
            </div>
            <div className="mb-4">
              <div>
                <label htmlFor="" className="font-bold text-sm">
                  Password
                </label>
              </div>

              <input
                type="password"
                className="w-full border-1 border-black-500 h=8 rounded md"
                name="password"
                onChange={handleChange}
              />

              <p className="text-red-600">{error.password}</p>
            </div>
            <div className="mb-4">
              <div>
                <label htmlFor="" className="font-bold text-sm">
                  Confirm Password
                </label>
              </div>

              <input
                type="password"
                className="w-full border-1 border-black-500 h=8 rounded md "
                name="confirmPassword"
                onChange={handleChange}
              />

              <p className="text-red-600">{error.confirmPassword}</p>
            </div>
            <div className="mb-4">
              <button
                className="w-full bg-blue-500 text-white rounded-md h-8"
                onClick={handleClick}
              >
                Login
              </button>
            </div>
            <Link to="/Signup">Dont have an account</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
