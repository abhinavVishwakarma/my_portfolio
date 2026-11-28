'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import '../../style/project.css'
import projects from '../../public/project_data/project'


const Project = ({ is_home }) => {
  const [loading, setLoading] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setLoading(false)
  }, [pathname])

  const Loader = () => (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
    </div>
  )


  return (

    <div className={`project_text h-auto w-full text-center block ${is_home != 1 ? "pt-32" : ""}`}>
      <h3 className='text-5xl font-bold mb-10'>Check out my latest work</h3>
      <p className="w-full md:w-3/4 lg:w-1/2 mx-auto text-center text-xl mb-20">My goal is to create effective digital experiences that make people’s lives easier and better. I hope my work is a reflection of this.</p>

      <div className={`${is_home == 1 ? "block" : "hidden"} mb-60`}>
        <Swiper
          autoplay={true}
          slidesPerView={5}
          className="projects-swiper"
          breakpoints={{
            0: { slidesPerView: 1, },
            700: { slidesPerView: 2, },
            1024: { slidesPerView: 3, },
            1280: { slidesPerView: 4, },
          }}
        >
 <SwiperSlide>
            <div className={` work_card`}>

              <div className='flex justify-start items-center mt-4'>
                <div className=''>
                  <Image
                    alt="company logo"
                    src="/Projects/property_finder_logo.png"
                    height={50}
                    width={50}
                    className='rounded-lg'
                    loading="lazy"
                  />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Property finder</span>
                  <p className='font-light ml-2'>Real Estate</p>
                </div>
              </div>

              <div className='w-full mt-12'>
                <Image
                  src="/Projects/property_finder_thumbnail_.png"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-16'>
                <Link href={`/work/propertyfinder`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>View</Link>
                <Link href={`https://play.google.com/store/apps/details?id=ae.propertyfinder.propertyfinder`} className={'h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'} onClick={() => setLoading(true)}>Visit</Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className="flex justify-start items-center gap-3 mb-8 mt-6">

                {/* Logo Card */}
                <div className="">

                  <Image
                    alt="company logo"
                    src="/Projects/bharatphotonlogo.webp"
                    height={40}
                    width={40}
                    loading="lazy"
                    className='w-full rounded-lg'
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col items-start">
                  <span className="text-xl font-semibold">Bharat Photon Smart</span>
                  <p className="font-light">
                    Ecommerce, Shoping
                  </p>
                </div>
              </div>

              <div className='w-full'>
                <Image
                  src="/Projects/bharat_photon_thumbnail.webp"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>
              <div className='flex justify-end items-center mt-14'>
                <Link href={`/work/bharat_photon`} className={'h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'} onClick={() => setLoading(true)}>View </Link>
                <Link href={`https://play.google.com/store/apps/details?id=com.app.bharatphoton&pcampaignid=web_share`} className={'h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'} onClick={() => setLoading(true)}>Visit</Link>

              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center mt-6'>
                <div className=''>
                  <Image
                    alt="company logo"
                    src="/Projects/cba_logo.webp"
                    height={50}
                    width={50}
                    className='rounded-lg'
                    loading="lazy"
                  />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Clever Band Assist</span>
                  <p className='font-light ml-2'>Music, Band</p>
                </div>
              </div>

              <div className='w-full mt-6'>
                <Image
                  src="/Projects/cba_thumbnail.webp"
                  alt="app images"
                  height={400}z
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-16'>
                <Link href={`/work/CBA`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</Link>
                <Link href={`https://play.google.com/store/apps/details?id=de.cleverbandassist.app&pcampaignid=web_share`} className={'h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'} onClick={() => setLoading(true)}>Visit</Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center mt-6'>
                <div className=''>
                  <Image
                    alt="company logo"
                    src="/Projects/VRecruiteAI_logo.webp"
                    height={50}
                    width={50}
                    loading="lazy"
                    className='rounded-lg' />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>VRecruitAI</span>
                  <p className='font-light ml-2'>Health & Fitness</p>
                </div>
              </div>

              <div className='w-full mt-6'>
                <Image
                  src="/Projects/VRecruit_thumbnail.webp"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-16'>
                <Link href={`/work/VRecruit_AI`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</Link>
                <Link href={`https://play.google.com/store/apps/details?id=app.vRecruit&pcampaignid=web_share`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>Visit</Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className='work_card'>

              <div className='flex justify-start items-center mt-6'>
                <div className=''>
                  <Image
                    alt="company logo"
                    src="/Projects/rider_logo.png"
                    height={50}
                    width={50}
                    loading="lazy"
                    className='rounded-lg' />
                </div>

                <div className='flex flex-col items-start w-full'>
                  <span className='text-xl ml-2'>Rider</span>
                  <p className='font-light ml-2'>E-Commerce</p>
                </div>
              </div>

              <div className='w-full mt-6'>
                <Image
                  src="/Projects/rider_thumbnail_two.webp"
                  alt="app images"
                  height={400}
                  width={400}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='flex justify-end items-center mt-16'>
                <Link href={`/work/rider`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>View</Link>
                <Link href={`https://play.google.com/store/apps/details?id=app.riders&pcampaignid=web_share`} className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button transition-all'>Visit</Link>
              </div>
            </div>
          </SwiperSlide>

        </Swiper>
      </div>




      {/* // For work project list  */}

      <div className={`work_showcase w-full flex justify-center items-start flex-wrap ${is_home == 1 ? "hidden" : ""}`}>

        {projects.map((item, index) => {
          return (
            <div key={index} className='work_card'>

              <div className='info flex justify-start items-center mt-6'>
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

              <div className='banner w-full mt-8'>
                <Image
                  src={item.thumbnail}
                  alt="app images"
                  height={item.thumbnail_height}
                  width={item.thumbnail_width}
                  loading="lazy"
                  className='w-full rounded-lg'
                />
              </div>

              <div className='bottom_btn flex justify-end items-center mt-16'>
                <Link href={`/work/${item.slug_name}`}>
                  <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>View</div>
                </Link>
                <Link href={item.vist_status}>
                  <div className='h-8 w-20 bg-white text-black rounded-md m-2 p-1 button'>Visit</div>
                </Link>
              </div>

            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Project;







