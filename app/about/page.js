import React, { Suspense } from 'react'
import '../../style/about.css';
import about from "../../public/project_data/about";
import ProfileHeader from '@/components/About/ProfileHeader'
import Summary from '@/components/About/Summary'
import WorkExperience from '@/components/About/WorkExperience'
import Skills from '@/components/About/Skills'
import News_letter from '@/components/common/News_letter'
import SocialMediaBtn from '@/components/common/SocialMediaBtn'
// import My_tools from '@/components/Home/My_tools';
const My_tools = React.lazy(() => import('@/components/Home/My_tools'));


const page = () => {
    return (
        <div className='gradient_img pb-1'>
            <SocialMediaBtn />
            <div className="h-full w-4/5 m-auto pt-40">
                <ProfileHeader props={about.profile_header} />
                <Summary summary={about.summary} />
                <WorkExperience experience={about.experience} />
                <Skills skills_data={about.skills} />
                {/*<My_tools /> */}
            </div>
            <News_letter />
        </div>
    )
}

export default page;