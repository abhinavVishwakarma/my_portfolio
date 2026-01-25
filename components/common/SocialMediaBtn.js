import React from 'react';
import { FaLinkedinIn } from "react-icons/fa";
import { FcReddit } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";
import '../../style/about.css';


const SocialMediaBtn = () => {
    return (
        <div className='social_links fixed right-0 top-1/3'>
            <div className='rounded-lg text-5xl p-2 mb-4 border border-white'><FaLinkedinIn /></div>
            <div className='rounded-lg text-5xl p-2 mb-4 border border-white'><FcReddit /></div>
            <div className='rounded-lg text-5xl p-2 mb-4 border border-white'><FiGithub /></div>
        </div>
    )
}

export default SocialMediaBtn