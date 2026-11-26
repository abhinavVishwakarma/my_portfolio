import React from 'react'
import Image from 'next/image';

const Experience_card = ({data}) => {
    return (
        <div className='experience_card h-auto min-w-[447px] my-4 mr-10 border border-white p-4 rounded-xl'>
            <div className='flex'>
                <div className='thumbnail border border-[#ccc] p-5 rounded-xl mr-5'>
                    <Image
                        src={data.company_logo}
                        height={60}
                        width={60}
                        loading="lazy"
                        alt='organization_thumbail'
                    />
                </div>
                <div>
                    <h3 className='text-2xl mb-4'>{data.position}</h3>
                    <p className=''>{data.company_name}</p>
                    <p className=''>{data.duration}</p>
                </div>
            </div>
        </div>
    )
}

export default Experience_card;