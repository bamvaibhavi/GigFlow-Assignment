import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function PostJob() {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [budget, setBudget] = useState("")
    const navigate = useNavigate()

    const handlePost = async (e) => {
        e.preventDefault()
        try {
            const user = JSON.parse(localStorage.getItem("user")) // Kon login ahe te check kele

            await axios.post("http://localhost:5000/api/gigs", {
                title,
                description,
                budget,
                clientId: user._id,
                clientName: user.name
            })

            alert("Job Posted Successfully!")
            navigate('/dashboard')
        } catch (err) {
            console.error(err)
            alert("Failed to post job!")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">📢 Post a New Job</h2>

                <form onSubmit={handlePost} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Job Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Build a React Website"
                            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Description</label>
                        <textarea
                            placeholder="Describe the work..."
                            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows="4"
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Budget (₹)</label>
                        <input
                            type="text"
                            placeholder="e.g. 5000"
                            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setBudget(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 transition">
                        Publish Job
                    </button>
                </form>
            </div>
        </div>
    )
}

export default PostJob