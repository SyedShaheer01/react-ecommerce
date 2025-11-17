import React, { useState } from 'react'
import axios from "axios"
import Swal from 'sweetalert2'


function Login() {

  const [currState,setCurrState]=useState("Login")
      
  const [data,setData]=useState({
    name:"",
    email:"",
    password:"",
  })

  const changeHandle=(event)=>{

    let name = event.target.name
    let value = event.target.value

    setData(data=>({...data,[name]:value}))

    }

    const formSubmit= async(event)=>{
     event.preventDefault() 
    //  console.log(data)

    if(currState === "Signup"){
      try {
        await axios.post("https://react-ecommerce-backend-flame.vercel.app/user/signup",data)
        .then(res=>{

          console.log(res)
          
          setData({
            name:"",
            email:"",
            password:""
          })
          Swal.fire({
            title: "Good job!",
            text: res.data.message,
            icon: "success"
          });
          
        })
        
      } catch (error) {
        console.log(error)

          Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.response.data.message,
        });
         setData({
            name:"",
            email:"",
            password:""
          })
      }

    }

    if(currState === "Login"){
      try {
        await axios.post("https://react-ecommerce-backend-flame.vercel.app/user/login",data)
        .then(res=>{
          console.log(res)

           setData({
            name:"",
            email:"",
            password:""
          })


          Swal.fire({
            title: "Good job!",
            text: res.data.message,
            icon: "success"
          });

        })
        
      } catch (error) {
        console.log(error)

              Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.response.data.message,
        });

         setData({
            name:"",
            email:"",
            password:""
          })
        
      }
    }
    
    
   }

  return (
      <form onSubmit={formSubmit}  className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
        <div className='inline-flex items-center gap-2 mb-2 mt-10'>
          <p className='prata-regular text-3xl'>{currState}</p>
          <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
        </div>
        {currState === "Signup"? 
        <input onChange={changeHandle} value={data.name} type='text' name='name' className='w-full px-3 py-2 border border-gray-800'  placeholder='Name' required/>
          :''}
        <input onChange={changeHandle}  value={data.email} type='email' name='email' className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required/>
        <input onChange={changeHandle}  value={data.password} type='password' name='password' className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required/>
        <div className='w-full flex justify-between text-sm mt-[-8px]'>

          <p className='cursor-pointer'>Forget your password?</p>
          {currState === 'Login'?
          <p onClick={()=>setCurrState("Signup")} className='cursor-pointer'>Create account?</p>
          :
          <p onClick={()=>setCurrState("Login")}  className='cursor-pointer'>Login Here</p>
          }
        </div>
          <button className='bg-black text-white p-2 pl-8 pr-8 rounded mt-5'>Submit</button>
      </form>
      
      
  )
}

export default Login
