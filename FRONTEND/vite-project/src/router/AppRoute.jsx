import React from 'react'
import {  Routes , Route } from 'react-router-dom'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import FoodPartnerResgister from '../pages/FoodPartnerRegister'
import UserLogin from '../pages/UserLogin'
import UserRegister from '../pages/UserRegister'
import Home from '../pages/Home';
import CreateFood from '../pages/CreateFood';
import Choose from '../pages/Choose';
import FoodPartnerProfile from '../pages/FoodPartnerProfile'
const AppRoute = () => {
  return (
      
        <Routes>

        <Route path="/user/register" element={<UserRegister/>} />
        <Route path="/user/login" element={<UserLogin/>} />
        <Route path="/food-partner/register" element={<FoodPartnerResgister/>} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin/>} />
        <Route path="/user/profile/:id" element={<FoodPartnerProfile/>} />
        <Route path="/Home" element={<Home/>}/>
        <Route path="/CreateFood" element ={<CreateFood/>}/>
        <Route path="/" element ={<Choose/>}/>  
        {/* <Route path='/profile' element={<Profile/>}/>
         */}
        </Routes>

  
   
  )
}

export default AppRoute