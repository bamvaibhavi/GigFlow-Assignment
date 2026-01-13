import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            // Backend la data pathvat aahot
            await axios.post("http://localhost:5000/api/auth/register", {
                name,
                email,
                password
            })
            alert("Registration Successful! Please Login.")
            navigate('/login')
        } catch (err) {
            console.error(err)
            alert("Registration Failed! (Check if backend is running)")
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>
                <form onSubmit={handleRegister} className="space-y-4">
                    <input
                        type="text" placeholder="Full Name" className="w-full p-2 border rounded"
                        onChange={(e) => setName(e.target.value)} required
                    />
                    <input
                        type="email" placeholder="Email" className="w-full p-2 border rounded"
                        onChange={(e) => setEmail(e.target.value)} required
                    />
                    <input
                        type="password" placeholder="Password" className="w-full p-2 border rounded"
                        onChange={(e) => setPassword(e.target.value)} required
                    />
                    <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
                        Register
                    </button>
                </form>
                <p className="mt-4 text-center text-sm">
                    Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
                </p>
            </div>
        </div>
    )
}
export default Register