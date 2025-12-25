import { useEffect, useState } from 'react'
import axios from 'axios'
import bgDesktop from '../assets/destination/background-destination-desktop.jpg'
import bgMobile from '../assets/destination/background-destination-mobile.jpg'
import bgTablet from '../assets/destination/background-destination-tablet.jpg'
import Header from '../components/Header'
import type { SpaceData } from '../Types'

export default function Destination() {
  const [dataDestination, setDataDestination] = useState<SpaceData | null>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const reqData = async () => {
      const response = await axios.get('/data.json')
      console.log(response.data)
      setDataDestination(response.data)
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
        {dataDestination?.destinations?.map((destination, index) => (

          <section
            key={index}
            className={`
          w-full min-h-[calc(100vh-80px)] absolute top-0] flex flex-wrap items-start justify-center gap-20 lg:gap-0 py-10  z-10
          transition-opacity duration-500
          ${index === current
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
              }
          `}
          >


            <div className='w-full text-white px-5'>
              <h1 className='font-semibold max-w-[1300px] mx-auto text-center lg:text-left'>
                <span className='text-[#888]'>01</span> PICK YOUR DESTINATION
              </h1>
            </div>
            <picture className={`
            lg:w-[50%] lg:max-w-[50%] w-full md:max-w-[350px] max-w-[250px] mx-auto flex justify-center
            transition-all duration-700 ease-out
            ${index === current ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}
          `}>
              <img src={destination.images.png} alt={destination.name} />
            </picture>

            <div className='lg:w-[50%] w-full  px-5 text-white text-center lg:text-left flex items-start lg:justify-start justify-center '>
              <div>
                <div className='flex gap-6 mb-8 lg:justify-start justify-center'>
                  {dataDestination?.destinations?.map((dest, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrent(idx)}
                      className={`
                    uppercase tracking-wider cursor-pointer relative z-9 pb-2 transition-all
                    ${current === idx
                          ? 'border-b-2 border-white text-white'
                          : 'text-gray-400 hover:border-b-2  hover:border-gray-400'
                        }
                    `}
                    >
                      {dest.name}
                    </button>
                  ))}
                </div>

                <h1 className='sm:text-[80px] lg:text-[150px] uppercase font-serif mb-4'>
                  {destination.name}
                </h1>
                <p className='max-w-[450px] text-gray-300 leading-relaxed mb-8'>
                  {destination.description}
                </p>

                <div className='border-t justify-center lg:justify-start  border-gray-600 pt-6 flex gap-12'>
                  <div className=''>
                    <p className='text-sm text-gray-400 uppercase tracking-wider mb-2'>
                      Avg. Distance
                    </p>
                    <p className='text-3xl uppercase font-serif'>
                      {destination.distance}
                    </p>
                  </div>
                  <div className=''>
                    <p className='text-sm text-gray-400 uppercase tracking-wider mb-2'>
                      Est. Travel Time
                    </p>
                    <p className='text-3xl  uppercase font-serif'>
                      {destination.travel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>
    </>
  )
}