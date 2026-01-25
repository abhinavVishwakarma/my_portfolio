'use client';
import { FiPhoneCall } from "react-icons/fi";
import { CiMenuKebab } from "react-icons/ci";
import React, { useState, useEffect } from 'react';
import '../../style/navbar.css';
import Link from "next/link";
import NavSlider from "./NavSlider";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [sliderOpen, setSliderOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  // 🔥 Hide loader when route changes
  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  const navClass = (path) =>
    `mx-4 font-bold cursor-pointer px-4 py-2 rounded-lg transition
     ${pathname === path || (pathname === '/' && path === '/home')? 'bg-white text-black' : 'hover:bg-gray-700'}`;

  return (
    <>
      <nav className="navbar h-20 flex justify-between items-center w-full fixed top-0 z-10 px-32">

        <div className='text-lg logo'>
          <span>Abhinav Vishwakarma</span>
        </div>

        <div className='flex items-center text-lg ml-24 navigation'>
          <Link href='/' className={navClass('/home')} onClick={() => setLoading(true)}>
            Home
          </Link>

          <Link href="/about" className={navClass('/about')} onClick={() => setLoading(true)}>
            About
          </Link>

          <Link href="/work" className={navClass('/work')} onClick={() => setLoading(true)}>
            Work
          </Link>

          <div className='contact-btn flex justify-center items-center cursor-pointer px-4 py-2 rounded-lg hover:bg-gray-700'>
            <Link href="/contact" onClick={() => setLoading(true)} className="font-medium">
              connect with me
            </Link>
            <FiPhoneCall className='ml-2' />
          </div>
        </div>

        <div className="hidden menu" onClick={() => setSliderOpen(true)}>
          <CiMenuKebab className='text-3xl cursor-pointer' />
        </div>
      </nav>

      {/* 🔄 Loader */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="h-10 w-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <NavSlider isOpen={sliderOpen} onClose={() => setSliderOpen(false)} />
    </>
  );
};

export default Navbar;
