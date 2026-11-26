import React from 'react'
import { RxLapTimer } from "react-icons/rx";
import { BsSpeedometer2 } from "react-icons/bs";
import { CiTextAlignRight } from "react-icons/ci";
import '../../style/home.css';
import Image from 'next/image';

const Why_me = () => {
    return (
        <div className='why_me flex justify-center h-screen items-start w-full px-10 mx-auto'>

            <div className='all_in_one w-1/2 px-4'>
                <p className='text-5xl font-bold'>I'm your <span style={{ color: "#14b8a6" }}>all-in-one</span> project solution</p>
                <p className='font-light mt-6'>Let's talk about everything! Get in touch</p>

                <div className='flex justify-center items-start flex-col mt-10'>
                    <div className='positive_points'>
                        <div className='icon'><RxLapTimer /></div>
                        <div className='ml-5'>
                            <span className="font-bold text-2xl">Excellence</span>
                            <p>I take pride in doing things well. All client work is done with the best quality possible.</p>
                        </div>
                    </div>
                    <div className='positive_points'>
                        <div className='icon'><BsSpeedometer2 /></div>
                        <div className='ml-5'>
                            <span className="font-bold text-2xl">Speed</span>
                            <p>I like to work hard and fast. I know how important deadlines are to my clients.</p>
                        </div>
                    </div>
                    <div className='positive_points'>
                        <div className='icon'><CiTextAlignRight /></div>
                        <div className='ml-5'>
                            <span className="font-bold text-2xl">Responsiveness</span>
                            <p>You can rely on me to be responsive and clear whenever we work together.</p>
                        </div>
                    </div>
                </div>

                <Image
                    src="/other/hand_written.png"
                    alt = "text"
                    height={300}
                    width={300}
                    loading='lazy'
                />
            </div>
            <div className='w-1/2 px-4'>
                <p className='text-3xl font-normal mb-5'>Experience the advantage of an all-inclusive project solution, where excellence, speed, and responsiveness converge to ensure the highest quality outcome.</p>
                <Image 
                    src = "/other/peoples.jpg"
                    alt = "meeting peoples image"
                    height = {500}
                    width = {500}
                    loading='lazy'
                    className='mt-10 rounded-md mx-auto'
                />
            </div>
        </div>
    )
}

export default Why_me;
