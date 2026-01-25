import React from 'react'
import '../../style/global.css';

const News_letter = () => {
    return (
        <div className='w-3/4 news_letter h-auto rounded-xl flex justify-between items-center flex-wrap mx-auto p-12 my-56'>
            <div className='msg_container w-full'>
                <h3 className='text-5xl my-10 font-bold'>Excited to work together? Let's connect</h3>
                <p className='text-xl'>Excited to collaborate? Drop me a email and let's explore how we can bring your ideas to life. Whether you have a project in mind or just want to chat tech, I'm all ears.</p>
            </div>

            <div className="email_wrapper mt-12">
                <button className="email_button">Get in touch</button>
            </div>

        </div>
    )
}

export default News_letter