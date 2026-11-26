"use client";
import Image from 'next/image'
import React from 'react'
import '../../style/home.css';
import { FaArrowRight } from "react-icons/fa6";
import { CiCamera } from "react-icons/ci";
import { motion } from "framer-motion";

const Hero_section = () => {
    return (
        <div className='flex justify-center items-center h-screen w-full m-auto parent_hero_section'>

            <motion.div
                className='relative'
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >

                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} >
                    <Image
                        src='/Personal/me.png'
                        alt="Hero Image"
                        width={350}
                        height={350}
                        loading="lazy"
                        className='my_img rounded-full'
                    />
                </motion.div>

                <motion.div
                    className='badge experience_badge'
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <Image 
                        src='/other/sparkles.png' 
                        alt="star" 
                        width={15} 
                        height={15}
                        loading="lazy" 
                        className='mr-2' 
                    />
                    <span>3+ Year Experience</span>
                </motion.div>

                <motion.div
                    className='badge project_badge absolute bottom-24 right-3/4'
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <Image 
                        src='/other/sparkles.png' 
                        alt="star" 
                        width={15} 
                        height={15} 
                        loading="lazy"
                        className='mr-2' 
                        />
                    <span>More than 5 Project Delivered</span>
                </motion.div>

            </motion.div>

            {/* Right - Bio Section */}
            <div className='my_bio h-full w-1/2 px-4 text-center flex justify-center flex-col'>


                <motion.p
                    className='text-lg mb-5'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    Hi, I'am Abhinav Vishwakarma
                </motion.p>


                <motion.h1
                    className='text-5xl font-bold'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                >
                    Software Engineer &
                </motion.h1>

                <motion.p
                    className='text-5xl font-bold mb-5 higlight_txt'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                >
<<<<<<< HEAD
                    Experienced in Android Develment
=======
                    Experienced in Android Development
>>>>>>> origin/master
                </motion.p>


                <motion.p
                    className='text-lg mt-5'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                >
                    Passionate developer from Varanasi, building startups into success stories.
                </motion.p>


                <motion.div
                    className='skills_badges w-full flex justify-center mt-5'
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.2 }
                        }
                    }}
                >
                    {["android.png", "kotlin.png", "java.png", "compose.png", "android_studio.png"].map((icon, i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0 }
                            }}
                        >
                            <Image 
                                src={`/Tools/${icon}`} 
                                alt={icon} 
                                className="mr-6" 
                                width={50} 
                                height={50}
                                loading="lazy" 
                                />
                        </motion.div>
                    ))}
                </motion.div>


                <div className='mt-10 flex justify-center items-center'>
                    <motion.div
                        className='explore_btn flex items-center'
                        whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0,255,255,0.6)" }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <CiCamera className='mr-2 text-2xl' /> Explore my work
                    </motion.div>

                    <motion.div
                        className='contact_btn ml-2 flex items-center'
                        whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(0,255,255,0.6)" }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        Contact Me <FaArrowRight className='ml-2 text-2xl' />
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Hero_section;
