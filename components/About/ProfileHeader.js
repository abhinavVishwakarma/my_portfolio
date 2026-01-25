import React from 'react'
import Image from 'next/image';
import { PiMapPinSimpleArea } from "react-icons/pi";
import { FiPhoneCall } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import { GoDownload } from "react-icons/go";

import Link from 'next/link';

const ProfileHeader = ({ props }) => {
    return (
        <div className='profile_headline flex items-start w-full relative'>
            <div className='mr-10 profile_pic'>
                <Image
                    src={props.profile_pic}
                    height={200}
                    width={200}
                    alt="profile_img"
                    loading="lazy"
                    className='min-w-[186px] rounded-lg'
                />
            </div>
            <div className='w-full flex justify-between flex-wrap'>
                <div className='mr-10'>
                    <h3 className='text-4xl mb-2'>Hi, I am {props.name}</h3>
                    <span className='text-2xl text-[#39ddf9]'>{props.position} @{props.company}</span>
                    <p className='mb-1 flex items-center text-xl mt-4'><PiMapPinSimpleArea className='mr-4' />{props.location}</p>
                    <p className='mb-1 flex items-center text-xl'><FiPhoneCall className='mr-4' />{props.phone}</p>
                    <p className='mb-1 flex items-center text-xl'><MdEmail className='mr-4' />{props.email}</p>
                </div>
                <div className='resume_btn'>
                    <Link href={props.resume_link}>
                        <span className='px-14 py-3 flex justify-center items-center text-lg bg-white text-black rounded-lg'>
                            <GoDownload className='mx-2'/> Resume
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ProfileHeader