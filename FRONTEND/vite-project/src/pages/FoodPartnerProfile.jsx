import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {useNavigate, useParams } from 'react-router-dom'

const FoodPartnerProfile = () => {
    const {id} = useParams()
    const navigate = useNavigate()
   console.log("id",id)
    const [profile, setprofile] = useState(null)
    const [vedio, setvedio] = useState([])
    const [logout,setlogout] = useState()


const DeletaHandler = ()=>{

    axios.get("http://localhost:3000/user/logout",{withCredentials:true})
    .then((res)=>{
        setlogout(res.data)
        navigate("/")
    })
    .catch((err)=>{
        console.log(err)
    })

}
  

useEffect(() => {
    axios.get(`http://localhost:3000/user/profile/${id}`,{withCredentials:true})
    .then((res)=>{
        setprofile(res.data.foodPartner)
        setvedio(res.data.foodItems)
    })
    .catch((err)=>{
        console.log(err)
    })
}, [])

    return (
        <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6">
            <div className="max-w-6xl mx-auto">
                   <div className='flex justify-end'>
                      <button className='bg-red-400 py-2 px-2 rounded-lg text-white' onClick={DeletaHandler}>Logout</button>
                    </div>
                <section className="mb-8">
                    <div className="w-32 h-32 rounded-full bg-slate-700 border-4 border-slate-600 overflow-hidden flex items-center justify-center mx-auto md:mx-0">
                       <img src="https://blog.swiggy.com/wp-content/uploads/2024/02/Masala-Dosa-1024x538.jpg" alt="" />
                     
                    </div>
                   
                </section>

                    
                
                <section className="mb-8">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold mb-2">{profile?.name || 'test-food-partner'}</h1>
                            <p className="text-sm text-gray-300">{profile?.description || '001 feed served, sold only food'}</p>
                        </div>
                       
                        <div className="relative w-4 h-4 bg-red-500 rounded-full ml-4"></div>
                    </div>
                </section>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    <div className="bg-slate-700/40 p-6 rounded-lg backdrop-blur-sm border border-slate-600/50">
                        <div className="text-gray-400 text-sm font-medium mb-2">total meals</div>
                        <div className="text-2xl font-bold">{vedio.length || '0'}</div>
                    </div>
                 
                    <div className="bg-slate-700/40 p-6 rounded-lg backdrop-blur-sm border border-slate-600/50">
                        <div className="text-gray-400 text-sm font-medium mb-2">Rating</div>
                        <div className="text-2xl font-bold">{profile?.rating || '4.5'}</div>
                    </div>
                </div>

               
                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-6">Food Gallery</h2>
                    {vedio.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {vedio.map((v) => (
                                <div key={v._id} className="aspect-video rounded-xl bg-slate-700 border-2 border-slate-600 overflow-hidden hover:border-slate-500 transition-colors cursor-pointer group">
                                    <div className="w-full h-full flex items-center justify-center bg-black/50 group-hover:bg-black/30 transition-colors relative">
                                        <div className="text-center px-4">
                                            <div className="text-4xl mb-2">
                                                <video src={v.video} className="w-full h-full object-cover" />
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400">No food videos available.</p>
                    )}
                </div>  
            </div>
        </main>
    )
}

export default FoodPartnerProfile