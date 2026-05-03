import React from 'react'
import { Link } from 'react-router-dom'
const Choose = () => {
  return (
    <div className='min-h-screen bg-blue-950'>
        <div>
            <h1 className='text-white text-3xl font-bold underline text-center pt-20'>Choose Your Role</h1>
        </div>
        <div className='flex justify-center items-center gap-20 mt-40'> 
        </div>

    <div className='flex justify-center items-center gap-20 '>
       
        <Link to="/user/register" className="bg-blue-950 text-white rounded-md p-4">User Register</Link>
        
        <Link to="/food-partner/register" className="bg-blue-950 text-white rounded-md p-4">Food Partner Register</Link>        
    </div>
        
    </div>
  )
}

export default Choose