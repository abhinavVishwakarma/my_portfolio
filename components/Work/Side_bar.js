import Image from 'next/image'
import React from 'react'
import '../../style/project.css';
import Link from 'next/link';

const Side_bar = ({ data }) => {
    return (
        <div className="mx-auto my-4 h-80 w-3/4 border-white border rounded-xl p-5">
            <div className="flex justify-start items-center">
                <div>
                    <Image
                        src={data.logo_img}
                        height={80}
                        width={80}
                        alt="project_logo"
                        loading='lazy'
                        className='rounded-2xl'
                    />
                </div>
                <div className='ml-5'>
                    <h2 className='text-xl'>{data.title}</h2>
                    <span>{data.platform_type}</span>
                </div>
            </div>
            <p className='mt-6'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s</p>
            <Link href={`/work/${data.slug_name}`}>
                <span className='bg-[#39ddf9] text-black px-10 py-2 rounded-sm mt-4 inline-block'>View</span>
            </Link>
        </div>
    )
};

export default Side_bar;

