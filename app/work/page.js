'use client';
import Project from '@/components/Home/Project'
import React from 'react'
import '../../style/project.css';
import Footer from '@/components/common/Footer';

const page = () => {
    return (
        <div className='gradient_img'>
            <Project is_home={2} />
            <Footer />
        </div>
    )
}

export default page
