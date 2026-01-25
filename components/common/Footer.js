import React from 'react'
import { BsArrow90DegRight } from "react-icons/bs";
import { TiLocationArrow } from "react-icons/ti";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { PiGithubLogoFill } from "react-icons/pi";
import { FaDribbble } from "react-icons/fa";

import "../../style/global.css"

const Footer = () => {
    return (
        <div className='footer h-auto w-full pb-24'>
            <div className='w-3/5 mx-auto text-center font-bold'>
                <h3 className='text-6xl text-blue'>LET'S MAKE SOMETHING GREAT TOGETHER</h3>
                <p className='text-2xl mt-10 flex justify-center item-center'> <BsArrow90DegRight className='m-4'/> abhinavkvish@gmail.com</p>
                <div className='connect_btn'>Connect with me <TiLocationArrow className='ml-2 text-xl' /> </div>
                <div className='flex justify-center mt-10'>
                    <FaLinkedinIn className='h-10 w-10 p-2 border rounded ml-6 '/>
                    <FaXTwitter className='h-10 w-10 p-2 border rounded ml-6 '/>
                    <PiGithubLogoFill className='h-10 w-10 p-2 border rounded ml-6 '/>
                    <FaDribbble className='h-10 w-10 p-2 border rounded ml-6 '/>
                </div>
            </div>
        </div>
    )
}

export default Footer