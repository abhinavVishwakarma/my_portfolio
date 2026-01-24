import dynamic from 'next/dynamic'
const Hero_section = dynamic(() => import('@/components/Home/Hero_section'), { ssr: false })
import Why_me from "@/components/Home/Why_me";
const My_tools = dynamic(() => import('@/components/Home/My_tools'), { ssr: false })
const Project = dynamic(() => import('@/components/Home/Project'), { ssr: false })
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <>
      <Hero_section />
      <Why_me />
      <My_tools />
      <Project is_home={1} />
      <Footer/>
    </>
  );
}
