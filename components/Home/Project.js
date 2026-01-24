'use client'
import React from 'react';
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import '../../style/project.css';
import projects from "../../public/project_data/project";
import Link from 'next/link';


const Project = ({ is_home }) => {

  return (
    <div className={`project_text h-auto w-full text-center block ${is_home != 1 ? "pt-32" : ""}`}>
      <h3 className='text-5xl font-bold mb-10'>Check out my latest work</h3>
      <p className='w-1/2 m-auto text-xl mb-20'>My goal is to create effective digital experiences that make people’s lives easier and better. I hope my work is a reflection of this.</p>

      <div className={`${is_home == 1 ? "block" : "hidden"} mb-60`}>
        <Swiper
          slidesPerView={4}
          autoplay={true}
          spaceBetween={20}
          className="projects-swiper"
          breakpoints={{
            0: { slidesPerView: 1, },
            700: { slidesPerView: 2, },
            1024: { slidesPerView: 3, },
            1280: { slidesPerView: 4, },
          }}
        >

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center'>
                <div className=''>
                  <Image 
                    alt="company logo" 
                    src="/Projects/rider_logo.png" 
                    height={70} 
                    width={70}
                    loading="lazy"  
                    />
                </div>

                <div className='flex flex-col items-start'>
                  <span className='text-xl'>Rider Beauty Perfume</span>
                  <p className='font-light'>Ecommerce Platform</p>
                </div>
              </div>

              <div className='w-full'>
                <Image
                  src="/Projects/rider_thumbnail.jpg"
                  alt="app images"
                  height={300}
                  width={300}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>
              <div className='flex justify-end items-center'>
                <Link href={`/work/rider`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</Link>
                <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>Visit</div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center mt-6'>
                <div className=''>
                  <Image 
                    alt="company logo" 
                    src="/Projects/vmm_logo.jpg" 
                    height={50} 
                    width={50} 
                    className='rounded-lg'
                    loading="lazy"
                     />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Veer Maratha Matrimony</span>
                  <p className='font-light ml-2'>Dating Platform</p>
                </div>
              </div>

              <div className='w-full mt-6'>
                <Image
                  src="/Projects/vmm_thumbnail.png"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-16'>
                <Link href={`/work/vmm`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</Link>
                <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>Visit</div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center'>
                <div className=''>
                  <Image 
                    alt="company logo" 
                    src="/Projects/kisani_logo.png" 
                    height={50} 
                    width={50}
                    loading="lazy" 
                    className='rounded-lg' />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Kisani Urjaa</span>
                  <p className='font-light ml-2'>Management Process</p>
                </div>
              </div>

              <div className='w-full mt-4'>
                <Image
                  src="/Projects/kisani_thumbnail.jpg"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center'>
                <Link href={`/work/kisani`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</Link>
                <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>Visit</div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center'>
                <div className=''>
                  <Image 
                  alt="company logo" 
                  src="/Projects/yalla_logo.png" 
                  height={50} 
                  width={50} 
                  loading="lazy"
                  className='rounded-lg' />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Yalla Seva Application</span>
                  <p className='font-light ml-2'>Nearby Service</p>
                </div>
              </div>

              <div className='w-full mt-4'>
                <Image
                  src="/Projects/yalla_thumbnail.png"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-4'>
                <Link href={`/work/ezeenow`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>View</Link>
                <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>Visit</div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className={` work_card`}>

              <div className='flex justify-start items-center mt-4'>
                <div className=''>
                  <Image 
                    alt="company logo" 
                    src="/Projects/civilia_logo.png" 
                    height={50} 
                    width={50} 
                    className='rounded-lg'
                    loading="lazy"
                     />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Civilia Application</span>
                  <p className='font-light ml-2'>Job Portal</p>
                </div>
              </div>

              <div className='w-full mt-4 mb-20'>
                <Image
                  src="/Projects/civilia_thumbnail.png"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center'>
                <Link href={`/work/civilia`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>View</Link>
                <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>Visit</div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <div className={`work_showcase w-full flex justify-center items-start flex-wrap ${is_home == 1 ? "hidden" : ""}`}>

        {projects.map((item, index) => {
          return (
            <div key={index} className='work_card'>

              <div className='info flex justify-start items-center mt-4'>
                <div className=''>
                  <Image 
                  alt="company logo" 
                  src={item.logo_img} 
                  height={50} 
                  width={50} 
                  className='rounded-lg' 
                  loading="lazy" 
                  />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>{item.title}</span>
                  <p className='font-light ml-2'>{item.platform_type}</p>
                </div>
              </div>

              <div className='banner w-full'>
                <Image
                  src={item.thumbnail}
                  alt="app images"
                  height={item.thumbnail_height}
                  width={item.thumbnail_width}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='bottom_btn flex justify-end items-center'>
                <Link href={`/work/${item.slug_name}`}>
                  <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</div>
                </Link>
                <div className={`h-8 w-20 bg-white text-black rounded-md m-2 p-1 button ${item.vist_status}`}>Visit</div>
              </div>

            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Project;







