import React from 'react'
import {Link} from 'react-router-dom'
const NotFound = () => {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-6">
  <div className="text-center max-w-xl">
    <h1 className="text-8xl font-extrabold text-indigo-600">404</h1>

    <h2 className="mt-4 text-3xl font-bold text-gray-900">
      Page Not Found
    </h2>

    <p className="mt-4 text-gray-600">
      Sorry, the page you are looking for doesn't exist or has been moved.
    </p>

    <div className="mt-8 flex justify-center gap-4">
      <Link to='/home' className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition">
        Go Home
      </Link>

      <Link to='/jobs' className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition">
        Browse Jobs
      </Link>
    </div>
  </div>
</section>
  )
}

export default NotFound