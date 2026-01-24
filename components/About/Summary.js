import React from 'react'

const Summary = ({summary}) => {
    return (
        <div className='mt-10'>
            <h2 className='text-4xl mb-6'>Profile Summay</h2>
            <p className=' text-lg tracking-wide'>{summary}</p>
        </div>
    )
}

export default Summary