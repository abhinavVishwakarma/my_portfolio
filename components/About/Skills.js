import React from 'react'

const Skills = ({ skills_data }) => {
    return (
        <div>
            <h2 className='text-4xl mt-20'>Key Skills</h2>
            <div className="inline-block text-2xl mr-8 font-bold">
                {skills_data.map((skill, index) => (
                    <div key={index} className='skill_row flex justify-start items-start'>
                        <h3 className="mt-2 min-w-32 text-[rgb(37,99,235)]">{skill.title}</h3>
                        <p className='skill_category mt-2'>{`--> ${skill.details}`}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Skills