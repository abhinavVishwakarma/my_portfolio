import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6"
import projects from "../../../public/project_data/project";
import "../../../style/project.css";
import Link from "next/link";
import Side_bar from "@/components/Work/Side_bar";


const page = ({ params }) => {
    const project = projects.find((p) => p.slug_name === params.slug_name);
    return (

        <div className="h-auto w-full pt-20 flex">
            <div className="project_detail w-3/4">
            
                <div className="w-11/12 mx-auto p-5 my-5 flex justify-between items-start detail_section">
                    
                    <div className="flex mx-5">
                        <Image
                            height={150}
                            width={150}
                            src={project.logo_img}
                            alt="app_logo"
                            className="rounded-xl"
                            loading="lazy"
                        />

                        <div className="ml-8 mt-5">
                            <h3 className="text-2xl">{project.title}</h3>
                            <p className="text-2xl">{project.platform_type}</p>
                            <span className="text-xl mt-5 inline-block">05/2023 - 2024</span>
                        </div>

                    </div>

                    <Link href='/' className={`${project.vist_status == "" ? "visit_btn" : project.vist_status}`}>
                        Visit <FaArrowUpRightFromSquare className="ml-3" />
                    </Link>
                </div>
                <div className="w-11/12 mx-auto p-5 my-5">
                    <h3 className="font-semibold text-3xl mb-4">Project Summary</h3>
                    <p className="text-2xl">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                </div>
                <div className="w-11/12 mx-auto p-5 my-5">
                    <h3 className="text-2xl font-semibold mb-2">Included Features</h3>
                    <ul className="text-lg list-disc list-inside space-y-1">
                        <li>Secure User Authentication (JWT)</li>
                        <li>Integrated Payment Gateway</li>
                        <li>Advanced Search & Filter Functionality</li>
                        <li>Real-time Notifications with Firebase</li>
                        <li>Automated Billing & Invoice Generation</li>
                        <li>Webhook Handling for Third-party Integrations</li>
                        <li>Developed Scalable RESTful APIs</li>
                        <li>Implemented CI/CD Pipeline</li>
                        <li>Deployed Application on AWS (EC2, S3)</li>
                    </ul>

                    <h3 className="text-2xl font-semibold mb-2 mt-10">Tools & Skills</h3>
                    <ul className="text-lg list-disc list-inside space-y-1">
                        <li>Skills              :- Node.js, Express</li>
                        <li>Databse             :- MongoDB</li>
                        <li>Server clound       :- {`AWS (EC2, S3 Bucket, ..etc)`}</li>
                        <li>Version controlling :- Git, BitBucket </li>
                        <li>Tools               :- Postman</li>
                    </ul>

                </div>
                <div className="w-11/12 mx-auto p-5 my-5">
                    <h3 className="text-2xl font-semibold mb-2">My Personal Experience on this project.</h3>
                    <p className="text-xl space-y-1">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s</p>
                </div>
            </div>
            <div className="project_scroll w-1/4 h-screen border-white border-l overflow-y-auto fixed right-0">
                {projects.map((item, index) => { return (<Side_bar data={item} key={index} />) })}
            </div>
        </div>
    )
}

export default page;