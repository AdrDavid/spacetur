import { useEffect, useState } from 'react'
import axios from 'axios'
import bgDesktop from '../assets/technology/background-technology-desktop.jpg'
import bgMobile from '../assets/technology/background-technology-mobile.jpg'
import bgTablet from '../assets/technology/background-technology-tablet.jpg'
import Header from '../components/Header'
import type { SpaceData } from '../Types'

export default function technology() {
  const [dataTech, setDataTech] = useState<SpaceData | null>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const reqData = async () => {
      const response = await axios.get('/data.json')
      console.log(response.data)
      setDataTech(response.data)
    }

    reqData()
  }, [])



  return (
    <>
      <img src={bgDesktop} alt="" className='fixed left-0 hidden lg:block object-cover w-full h-screen' />
      <img src={bgMobile} alt="" className='fixed left-0 block sm:hidden object-cover w-full h-screen' />
      <img src={bgTablet} alt="" className='fixed left-0 hidden sm:block lg:hidden object-cover w-full h-screen' />

      <Header />

      <main className='relative'>
        {dataTech?.technology?.map((tech, index) => (

          <div
            key={index}
            className={`
          w-full min-h-[calc(100vh-80px)] absolute top-0] flex flex-wrap  justify-center gap-20 lg:gap-0 py-10  z-10
          transition-opacity duration-500
          ${index === current
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
              }
          `}
          >



            <section className='lg:w-[50%] w-full lg:min-h-full  px-5 text-white text-center lg:order-1 order-2 lg:text-left flex items-center lg:justify-center justify-center '>
              <div className=' h-full flex flex-col justify-between'>

                <h1 className='font-semibold max-w-[1300px] w-full mb-20 lg:block hidden lg:mb-0 mx-auto text-center lg:text-left'>
                  <span className='text-[#888]'>03</span> SPACE LAUNCH 101
                </h1>



                <section className='flex lg:flex-row flex-col gap-10 items-center '>
                  <div className='flex flex-row lg:flex-col gap-6 mb-8 lg:justify-start justify-center'>
                    {dataTech?.technology?.map((tech, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`
                      uppercase tracking-wider cursor-pointer relative text-semibold w-[50px] rounded-full h-[50px] flex items-center justify-center z-9  transition-all
                      ${current === idx
                            ? 'border-3 border-gray-400 text-black bg-white'
                            : 'text-white border-2 border-gray-400  hover:border-white'
                          }
                      `}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className=''>
                    <h1 className='sm:text-[40px] lg:text-[70px] uppercase font-serif mb-4'>
                      {tech.name}
                    </h1>
                    <p className='max-w-[450px] text-gray-300 leading-relaxed mb-8'>
                      {tech.description}
                    </p>

                  </div>

                </section>

                <div></div>

              </div>
            </section>
            <picture className={`
            lg:w-[50%] w-full  mx-auto flex flex-wrap justify-center
            transition-all duration-700 ease-out lg:order-2 order-1
            ${index === current ? 'opacity-100' : 'opacity-0'}
          `}>
              <h1 className='font-semibold max-w-[1300px] w-full mb-20 lg:hidden text-white block lg:mb-0 mx-auto text-center lg:text-left'>
                <span className='text-[#888]'>01</span> PICK YOUR DESTINATION
              </h1>
              <img className='lg:hidden block w-full' src={tech.images.landscape} alt={tech.name} />
              <img className='lg:block hidden ' src={tech.images.portrait} alt={tech.name} />
            </picture>
          </div>
        ))}
      </main>
    </>
  )
}