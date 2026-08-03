import DataImage from './data';
import {listProgramming, listWeb, listControl, listDesign, listDatabase, listDataML ,listProyek} from './data';
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

function App() {
  return (
    <>
    <div className="hero min-h-screen grid lg:grid-cols-2 grid-cols-1 items-center gap-14 pt-20">
      {/* LEFT */}
      <div className="animate__animated animate__fadeInLeft">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 px-5 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <p className="text-sm">
            Available for Internship & Full-Time
          </p>
        </div>
        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-5">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-green-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Dhea
          </span>
          <span className="ml-2">👋</span>
        </h1>
        {/* Subtitle */}
        <h2 className="text-2xl font-semibold text-green-300 mb-6">
          Informatics Graduate • Product Enthusiast • Data Analytics
        </h2>
        {/* Description */}
        <p className="text-gray-400 leading-8 max-w-xl mb-10">
          I am an Informatics graduate from Universitas Pembangunan Nasional
          "Veteran" Yogyakarta with a strong interest in Product Management,
          Data Analytics, and Digital Innovation. Passionate about solving
          real-world problems through technology, data-driven decision making,
          and user-centered design.
        </p>
        {/* Button */}
        <div className="flex flex-wrap gap-4">
          <a href="/assets/cv/CV-Rolly Dhea Venesia Sibuea.pdf" download
            className="px-7 py-4 rounded-xl bg-gradient-to-r from-green-400 to-cyan-400 text-black font-semibold hover:scale-105 duration-300 shadow-lg shadow-green-400/30">
            Download CV
          </a>
          <a href="#proyek"
            className="px-7 py-4 rounded-xl border border-green-400 hover:bg-green-400 hover:text-black duration-300">
            View Projects
          </a>
        </div>
        {/* Social */}
        <div className="flex gap-5 mt-10 text-2xl">
          <a href="https://github.com/dheaaavs" target="_blank"
            className="hover:text-green-400 duration-300">
            <i className="ri-github-fill"></i>
          </a>
          <a href="https://www.linkedin.com/in/rolly-dhea-venesia-sibuea-903592293/" target="_blank"
            className="hover:text-green-400 duration-300">
            <i className="ri-linkedin-box-fill"></i>
          </a>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex justify-center animate__animated animate__fadeInRight">
        <div className="relative">
          {/* Blur */}
          <div className="absolute -inset-6 bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 rounded-full blur-3xl opacity-20"></div>
          {/* Image */}
          <img src={DataImage.HeroImage}
            alt="Hero"
            className="relative w-[430px] lg:w-[520px] drop-shadow-2xl hover:scale-105 duration-500 animate-float"
          />
        </div>
      </div>
    </div>

    {/* tentang */}
    <div className="tentang mt-32 py-10" id='tentang'>
      <div className='xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-400 rounded-lg' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
        <img src={DataImage.HeroImage} alt="Image" className='w-12 rounded-md mb-10 sm:hidden' loading='lazy' />
        <p className='text-base/loose mb-10'>
          Hi! I'm Rolly Dhea Venesia Sibuea, a fresh graduate in Informatics from Universitas Pembangunan Nasional "Veteran" Yogyakarta. I have a strong interest in Product Analysis, Data Analytics, and digital product development. Through academic projects and the Bangkit Academy Machine Learning program, I developed analytical thinking, problem-solving, and collaboration skills to create technology solutions that address real user needs.
        </p>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-6'>
            <div>
              <h1 className='text-4xl mb-1'>
                6<span className='text-violet-500'>+</span>
              </h1>
              <p>Academy Project</p>
            </div>
            <div>
              <h1 className='text-4xl mb-1'>
                1 <span className='text-violet-500'></span>
              </h1>
              <p>Capstone Project</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Tools */}
      <div className="tools mt-32" id="skills">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            Skills & Tools
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-400 leading-8" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
            Technologies and tools I use to build web applications, analyze data, and create digital solutions.
          </p>
        </div>
        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Programming */}
          <div
            className="group bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/60 hover:shadow-xl hover:shadow-green-500/10"
            data-aos="fade-up" data-aos-duration="1000">
            <h2 className="flex items-center gap-3 text-xl font-semibold mb-6">
              <i className="ri-code-s-slash-line text-green-400 text-2xl"></i>
              Programming Languages
            </h2>
            <div className="flex flex-wrap gap-3">
              {listProgramming.map((item) => (
                <div key={item.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-transparent transition-all duration-300 hover:bg-zinc-700 hover:border-green-400 hover:shadow-md hover:shadow-green-500/20">
                  <img
                    src={item.gambar} alt={item.nama} className="w-5 transition-transform duration-300 hover:scale-110"
                  />
                  <span>{item.nama}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Web Development */}
          <div className="group bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/60 hover:shadow-xl hover:shadow-green-500/10"
            data-aos="fade-up" data-aos-duration="1000" data-aos-delay="150">
            <h2 className="flex items-center gap-3 text-xl font-semibold mb-6">
              <i className="ri-global-line text-green-400 text-2xl"></i>
              Web Development
            </h2>
            <div className="flex flex-wrap gap-3">
              {listWeb.map((item) => (
                <div key={item.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-transparent transition-all duration-300 hover:bg-zinc-700 hover:border-green-400 hover:shadow-md hover:shadow-green-500/20">
                  <img src={item.gambar} alt={item.nama}
                    className="w-5 transition-transform duration-300 hover:scale-110"/>
                  <span>{item.nama}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Database */}
          <div className="group bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/60 hover:shadow-xl hover:shadow-green-500/10"
            data-aos="fade-up" data-aos-duration="1000">
            <h2 className="flex items-center gap-3 text-xl font-semibold mb-6">
              <i className="ri-database-2-line text-green-400 text-2xl"></i>
              Database
            </h2>
            <div className="flex flex-wrap gap-3">
              {listDatabase.map((item) => (
                <div key={item.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-transparent transition-all duration-300 hover:bg-zinc-700 hover:border-green-400 hover:shadow-md hover:shadow-green-500/20">
                  <img src={item.gambar} alt={item.nama}
                    className="w-5 transition-transform duration-300 hover:scale-110"/>
                  <span>{item.nama}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Data Analytics */}
          <div className="group bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/60 hover:shadow-xl hover:shadow-green-500/10"
            data-aos="fade-up" data-aos-duration="1000" data-aos-delay="150">
            <h2 className="flex items-center gap-3 text-xl font-semibold mb-6">
              <i className="ri-bar-chart-box-line text-green-400 text-2xl"></i>
              Data Analytics & Machine Learning
            </h2>
            <div className="flex flex-wrap gap-3">
              {listDataML.map((item) => (
                <div key={item.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 border border-transparent transition-all duration-300 hover:bg-zinc-700 hover:border-green-400 hover:shadow-md hover:shadow-green-500/20">
                  <img src={item.gambar}alt={item.nama} 
                  className="w-5 transition-transform duration-300 hover:scale-110"/>
                  <span>{item.nama}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    
    {/* proyek */}
    <div className="proyek mt-32 py-10" id='proyek'>
      <h1 className='text-center text-4xl font-bold mb-2' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Proyek</h1>
      <p className='text-base/loose text-center opacity-50'>Berikut beberapa proyek yang saya sudah buat.</p>
      <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {listProyek.map((proyek)=> (
            <div key={proyek.id} className='p-4 bg-zinc-700 rounded-md' data-aos="fade-up" data-aos-duration="1000" data-aos-delay={proyek.dad} data-aos-once="true">
              <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 3000, disableOnInteraction: false,}} loop={true} className="rounded-lg overflow-hidden">
                {proyek.gambar.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img src={img} alt={`Project ${index}`} className="w-full h-56 object-cover"/>
                  </SwiperSlide>))}
              </Swiper>
              <div>
                <h1 className='text-2xl font-bold my-4'>{proyek.nama}</h1>
                <p className='text-base/loose mb-4'>{proyek.desk}</p>
                <div className='flex flex-wrap gap-2'>
                  {proyek.tools.map((tool, index)=> (
                    <p className='py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold' key={index}>{tool}</p>
                  ))}
                </div>
                {proyek.link && (
                <div className="mt-8 text-center">
                  <a href={proyek.link} target="_blank" rel="noopener noreferrer" className="bg-violet-300 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-200">
                    Lihat Website
                  </a>
                </div>
              )}
              </div>
          </div>
          ))}
      </div>
    </div>
    </div>
    </>
  )
}

export default App