import React from 'react'
import Header from '../components/Header'
import bgDesktop from '../assets/home/background-home-desktop.jpg'
import bgMobile from '../assets/home/background-home-mobile.jpg'
import bgTablet from '../assets/home/background-home-tablet.jpg'
import { NavLink } from 'react-router'
export default function Dashboard() {
  return (
    <>
      <img src={bgDesktop} alt="" className='fixed left-0 hidden lg:block object-cover w-full h-screen' />
      <img src={bgMobile} alt="" className='fixed left-0 block sm:hidden object-cover w-full h-screen' />
      <img src={bgTablet} alt="" className='fixed left-0 hidden sm:block lg:hidden  object-cover w-full h-screen' />
      <div className="">

        <Header></Header>
        <main className='w-full  min-h-[calc(100vh-80px)] text-center lg:text-left flex flex-wrap items-center bg-blue-300 '>

          <section className='lg:w-[50%] px-5 w-full  text-white relative z-2 flex flex-col justify-center items-center '>
            <div className='w-fit '>
              <h2 className='text-2xl'>SO YOU WANT TO TRAVEL TO</h2>
              <h1 className='text-[120px]/35  '>SPACE</h1>
              <p className='max-w-[450px]'>Let’s face it; if you want to go to space, you might as well genuinely go to
                outer space and not hover kind of on the edge of it. Well sit back, and relax
                because we’ll give you a truly out of this world experience!</p>
            </div>
          </section>
          <section className='lg:w-[50%] w-full relative z-2  flex flex-col justify-center items-center'>
            <NavLink to={'/destinations'} className='w-[250px] h-[250px] text-3xl font-smeibold bg-white rounded-full flex justify-center cursor-pointer hover:scale-110 hover:bg-gray-700 hover:text-white transition-all duration-700 items-center '>
              EXPLORE
            </NavLink>
          </section>
        </main>
      </div>
    </>
  )
}
