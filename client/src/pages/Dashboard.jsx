import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Dashboard() {
    const [jobs, setJobs] = useState([])
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))

    // Real Jobs Server varun aan-nyasathi
    useEffect(() => {
        if (!user) {
            navigate('/login') // Login nasel tar haklun lav
        }
        fetchJobs()
    }, [])

    const fetchJobs = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/gigs")
            setJobs(res.data)
        } catch (err) {
            console.error("Error fetching jobs:", err)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("user")
        navigate('/')
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm p-4 px-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">GigFlow</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-600">Hello, {user?.name}</span>
                    <Link to="/post-job">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                            + Post Job
                        </button>
                    </Link>
                    <button onClick={handleLogout} className="text-red-500 font-medium hover:text-red-700">
                        Logout
                    </button>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Active Gigs</h2>

                {jobs.length === 0 ? (
                    <p className="text-gray-500">No jobs posted yet. Be the first!</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {jobs.map((job) => (
                            <div key={job._id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                                <p className="text-gray-600 mt-2 text-sm line-clamp-2">{job.description}</p>
                                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                                    <div>
                                        <p className="text-xs text-gray-400">Client</p>
                                        <p className="font-medium text-gray-700">{job.clientName}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400">Budget</p>
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                                            ₹{job.budget}
                                        </span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-gray-900 text-white py-2 rounded hover:bg-black transition">
                                    Bid Now
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Dashboard