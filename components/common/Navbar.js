'use client';
import { FiPhoneCall } from "react-icons/fi";
import { CiMenuKebab } from "react-icons/ci";
import React, { useState } from 'react'
import '../../style/navbar.css';
import Link from "next/link";
import NavSlider from "./NavSlider";

const Navbar = () => {
  const [sliderOpen, setSliderOpen] = useState(false);
  return (
    <>
      <nav className="navbar h-20 flex justify-between items-center w-full border-b-white fixed top-0 z-10 px-32">

        <div className='text-lg logo'>
          <span className=''>Abhinav Vishwakarma</span>
        </div>

        <div className='flex items-center text-lg ml-24 navigation'>
          <Link href='/' className='mx-4 font-bold cursor-pointer'>Home</Link>
          <Link href="/about" className='mx-4 font-bold cursor-pointer'>About</Link>
          <Link href="/work" className='mx-4 font-bold cursor-pointer'>Work</Link>
          
          <div className='contact-btn flex justify-center items-center cursor-pointer'>
            <Link href="/contact" className="font-medium">connect with me</Link><FiPhoneCall className='ml-2' />
          </div>

        </div>

        <div className="hidden menu" onClick={() => setSliderOpen(true)}>
          <CiMenuKebab className='text-3xl cursor-pointer' />
        </div>
      </nav>

      <NavSlider isOpen={sliderOpen} onClose={() => setSliderOpen(false)} />
    </>

  )
}

export default Navbar
