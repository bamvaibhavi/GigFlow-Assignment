import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="text-center max-w-2xl">
                <h1 className="text-5xl font-extrabold text-blue-600 mb-6">
                    🚀 Welcome to GigFlow
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    The ultimate marketplace for Freelancers and Clients.
                    Post jobs, bid on projects, and get work done seamlessly.
                </p>

                <div className="flex gap-4 justify-center">
                    <Link to="/login">
                        <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg">
                            Login
                        </button>
                    </Link>
                    <Link to="/register">
                        <button className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg">
                            Register
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home