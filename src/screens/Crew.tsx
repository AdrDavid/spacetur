import React, { useEffect, useRef, useState } from 'react'
import Header from '../components/Header'
import bgDesktop from '../assets/crew/background-crew-desktop.jpg'
import bgMobile from '../assets/crew/background-crew-mobile.jpg'
import bgTablet from '../assets/crew/background-crew-tablet.jpg'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import type { SpaceData } from '../Types'
import axios from 'axios'
// import 'swiper/css/pagination';

export default function Dashboard() {

  const [dataCrew, setDataCrew] = useState<SpaceData | null>(null)
  const swiperRef = useRef<SwiperType | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const reqData = async () => {
      const response = await axios.get('/data.json')
      console.log(response.data)
      setDataCrew(response.data)
    }

    reqData()
  }, [])
  return (
    <>
      <img src={bgDesktop} alt="" className='fixed left-0 hidden lg:block object-cover w-full h-screen' />
      <img src={bgMobile} alt="" className='fixed left-0 block sm:hidden object-cover w-full h-screen' />
      <img src={bgTablet} alt="" className='fixed left-0 hidden sm:block lg:hidden object-cover w-full h-screen' />

      <Header />

      <main className='w-full min-h-[calc(100vh-80px)] flex items-start justify-center  z-10'>
        <section className="w-full h-[calc(100vh-80px)] relative ">

        


          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            centeredSlides={false}
            centerInsufficientSlides={true}
            spaceBetween={50}
            slidesPerView={1}
            onSwiper={(s) => { (swiperRef.current = s), setActiveIndex(s.activeIndex) }}
            onSlideChange={(s) => {
              setActiveIndex(s.activeIndex)
            }}
            className="w-full h-full relative"
            pagination={{ el: '.crew-pagination', clickable: true }}
          // scrollbar={{ draggable: true }}
          // onSlideChange={() => console.log('slide change')}
          // onSwiper={(swiper) => console.log(swiper)}
          >

            {dataCrew?.crew.map((item, index) =>

              <SwiperSlide key={index} className='min-h-full '>
                <section className='crew-slide w-full  h-full flex flex-wrap items-start py-10 '>

                  <div className='lg:w-[50%] px-5 w-full lg:h-full text-white relative z-2 flex flex-col justify-center items-center '>

                    <div className='w-fit lg:min-h-full text-center lg:text-left flex flex-col justify-between items-start'>

                      <h1 className='font-semibold mx-auto text-center lg:mb-0 mb-10 w-full lg:text-left'>
                        <span className='text-[#888]'>02</span> MEET YOUR CREW
                      </h1>
                      <div>

                        <h2 className='text-2xl w-full uppercase'>{item.role}</h2>
                        <br />
                        <h1 className='sm:text-[40px] lg:text-[70px] uppercase'>{item.name}</h1>
                        <br />
                        <p className='max-w-[450px]'>{item.bio}</p>
                        <br />
                        <br />
                        {/* <div className="crew-pagination gap-6 mt-1 left-[30px]  z-9  flex justify-start" /> */}
                        <div className='flex justify-center lg:justify-start'>
                          {dataCrew.crew.map((_: any, index: any) => (
                            <button
                              key={index}
                              onClick={() => swiperRef.current?.slideTo(index)}
                              className={`mr-5 w-[10px] h-[10px] rounded-full ${activeIndex === index ? 'bg-white' : 'bg-gray-500'
                                }`}
                            >
                            </button>
                          ))}
                        </div>
                      </div>
                      <div></div>
                    </div>
                  </div>
                  <picture className='lg:w-[50%] w-full lg:px-0 px-8 pt-10  relative z-2  flex flex-col justify-center items-center'>
                    <img src={item.images.png} />
                  </picture>
                </section>
              </SwiperSlide>
            )}



          </Swiper>
        

        </section>

      </main>
    </>

  )
}