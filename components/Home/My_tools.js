"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import "../../style/home.css";

let tools_data = [
    { path: "/Tools/android.png", alt: "mysql-icon", height: 50, width: 50, position: 'bottom-2' },
    { path: "/Tools/kotlin.png", alt: "react-icon", height: 50, width: 50, position: 'bottom-10' },
    { path: "/Tools/compose.png", alt: "aws-icon", height: 50, width: 50, position: 'bottom-20' },
    { path: "/Tools/android_studio.png", alt: "mongodb-icon", height: 50, width: 50, position: 'bottom-20' },
    { path: "/Tools/firebase.png", alt: "node-icon", height: 50, width: 50, position: 'bottom-10' },
    { path: "/Tools/flutter.png", alt: "Next.js icon", height: 100, width: 100, position: 'bottom-2' },
    { path: "/Tools/xml.png", alt: "JS icon", height: 150, width: 100, position: 'bottom-10' },
    { path: "/Tools/react_native.png", alt: "html-icon", height: 100, width: 100, position: 'bottom-20' },
    // { path: "/Tools/css.png", alt: "css-icon", height: 100, width: 100, position: 'bottom-32' },
    { path: "/Tools/java.png", alt: "java-icon", height: 100, width: 100, position: 'bottom-24' },
    { path: "/Tools/github.png", alt: "github-icon", height: 100, width: 100, position: 'bottom-20' },
    { path: "/Tools/git.png", alt: "git-icon", height: 100, width: 100, position: 'bottom-20' },
];

const My_tools = () => {
    return (
        <>
            <div className={`h-sceen flex relative justify-center items-center mt-${52} my_tools`}>

                {tools_data.map((data, index) => (
                    <motion.div
                        key={index}
                        className={`tools_icon relative ${data.position}`}
                        initial={{ y: 0 }}
                        animate={{ y: [0, -45, 0] }}   // floating effect
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: index * 0.2,        // wave pattern
                            ease: "easeInOut"
                        }}
                    >
                        <Image
                            src={data.path}
                            alt={data.alt}
                            loading="lazy"
                            height={data.height}
                            width={data.width}
                            className="rounded-full"
                        />
                    </motion.div>
                ))}
            </div>
            <div className='my_icon_img relative mb-64'>
                <Image
                    src='/other/day_to_day_use.png'
                    alt='hand_written_text'
                    height={300}
                    width={300}
                    loading="lazy"
                    className='absolute left-1/2 transform -translate-x-1/2'
                />
            </div>
        </>
    );
};

export default My_tools;
