import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            // User verify karat aahot
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                email,
                password
            })
            // Jar success zale:
            localStorage.setItem("user", JSON.stringify(res.data.user)) // User save kela
            alert("Login Successful!")
            navigate('/dashboard')
        } catch (err) {
            console.error(err)
            alert("Invalid Email or Password!")
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Login to GigFlow</h2>
                <form onSubmit={handleLogin} className="space-y-6">
                    <input
                        type="email" placeholder="Email" className="w-full p-3 border rounded"
                        onChange={(e) => setEmail(e.target.value)} required
                    />
                    <input
                        type="password" placeholder="Password" className="w-full p-3 border rounded"
                        onChange={(e) => setPassword(e.target.value)} required
                    />
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700">
                        Login
                    </button>
                </form>
                <p className="mt-6 text-center text-gray-600">
                    New? <Link to="/register" className="text-blue-600 font-semibold">Create account</Link>
                </p>
            </div>
        </div>
    )
}
export default Login