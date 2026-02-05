import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext';
import { motion } from "motion/react"

const Login = () => {



     const [state, setstate] = useState('Login')
     const {setShowLogin} = React.useContext(AppContext);

   useEffect(()=>{
       document.body.style.overflow = 'hidden';
       return () => {
         document.body.style.overflow = 'unset';
       };
   },[])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-10 bg-black/30 backdrop-blur-sm flex justify-center items-center'>
      
       <motion.form
         initial={{scale:0.5, opacity:0}}
         animate={{scale:1, opacity:1}}
         transition={{duration:0.3}}
         viewport={{once: true}}
       className='relative bg-white p-10 rounded-xl text-slate-500'>
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
        <p className='text-sm'>Welcome Back! Please sign in to continue</p>
         {state !== 'Login' && <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
            <img src={assets.user_icon} alt="" />
            <input type="text" className='outline-none text-sm' placeholder='Full Name' required />
         </div>}

         <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
            <img src={assets.email_icon} alt="" />
            <input type="Email" className='outline-none text-sm' placeholder='Email ID' required />
         </div>

         <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
            <img src={assets.lock_icon} alt="" />
            <input type="Password" className='outline-none text-sm' placeholder='Password' required />
         </div>

         <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot Password</p>

         <button className='bg-blue-600 text-white w-full py-2 rounded-full '>{state === 'Login' ? 'Login' : 'Create account'}</button>

          {state === 'Login' ?<p className='mt-5 text-center'>Don't have an account? <span className='text-blue-600 cursor-pointer' onClick={()=>setstate('Sign Up')}>Sign Up</span></p>
          :

          <p className='mt-5 text-center'>Already have an account <span className='text-blue-600 cursor-pointer' onClick={()=>setstate('Login')}>Login</span></p>}

<img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" className='absolute top-4 right-4 cursor-pointer' />
       </motion.form>



    </div>
  )
}

export default Login
