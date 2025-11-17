import React from 'react'
import Title from '../Title'
import { assets } from '../forever-assets/assets/frontend_assets/assets'

function Contact() {
  return (
    <div>
      <div className='text-2xl pt-8 border-t text-center'>
          <Title text1={"CONTACT"} text2={"US"}/>      
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[400px]' src={assets.contact_img} alt=''/>
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='text-gray-600 font-semibold text-xl'>Our Store</p>
          <p className='text-gray-500'>54799 williom station <br/> suite 350, Washington, USA</p>
          <p className='text-gray-500'>Tel: (245) 555-22-333 <br/> Email: Washington@gmail.com</p>
          <p className='text-gray-600 font-semibold text-xl'>Careers at forever</p>
          <p className='text-gray-500'>Learn more about our teams and job openings</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
    </div>
  )
}

export default Contact
