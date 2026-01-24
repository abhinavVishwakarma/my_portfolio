import React from 'react'
import Experience_card from '@/components/About/Experience_card';

const WorkExperience = ({experience}) => {
    return (
        <div className='w-full'>
            <h2 className='text-4xl mt-20 mb-6'>Working Experience</h2>
            <div className='mt-10 flex items-start flex-wrap'>
                {experience.map((item, index) => {
                    return <Experience_card key={index} data={item} />
                })}
            </div>
        </div>
    )
}

export default WorkExperience