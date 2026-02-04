import React, { useState } from 'react'
import axios from "axios"
import { backendUrl } from '../App.jsx';
import {toast} from "react-toastify"

const Login = ({setToken, token}) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const onSubmitHandler = async(e)=> {
      e.preventDefault();
        try {
            const responce = await axios.post(`${backendUrl}/api/user/admin`, {email, password})
             
            if(responce.data.success) {
              setToken(responce.data.token)
              console.log(token)
              toast.success(responce.data.message)
            } else {
              toast.error(responce.data.message)
            }
        }catch(error) {
        console.log(error)
        toast.error(error.message)
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Admin Panel
        </h1>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-600"
            >
              Admin Email
            </label>
            <input
              type="email"
              id="email"
              onChange={(e)=> setEmail(e.target.value)}
              value={email}
              placeholder="Enter your email"
              className="px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-600"
            >
              Admin Password
            </label>
            <input
              type="password"
              id="password"
              onChange={(e)=> setPassword(e.target.value)}
              value={password}
              placeholder="Enter your password"
              className="px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-amber-500 text-white py-2 rounded-lg font-medium hover:bg-amber-600 transition"
          >
            Login
          </button>
        </form>

      </div>
    </div>
  )
}

export default Login
