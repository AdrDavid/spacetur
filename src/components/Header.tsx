import React, { useState } from 'react'
import logo from '../assets/shared/logo.svg'
import hamb from '../assets/shared/icon-hamburger.svg'
import closeIcon from '../assets/shared/icon-close.svg'
import { NavLink } from 'react-router'
export default function Header() {

  const [sidebar, setSidebar] = useState(false)
  

  return (
    <>
      <header className='w-full hidden sm:flex  justify-between items-center relative z-2'>

        <div className='w-[10%] flex justify-center px-5'>
          <img src={logo} alt="" />
        </div>
        <div className='lg:w-[40%] hidden lg:block h-[1px] bg-white'></div>
        <div className='lg:w-[50%] w-[90%] h-[80px] bg-white/5 backdrop-blur-lg flex text-white font-semibold items-center justify-around'>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} h-full flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            01 HOME
          </NavLink>
          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} h-full flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            02 DESTINATION
          </NavLink>
          <NavLink
            to="/crew"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} h-full flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            03 CREW
          </NavLink>
          <NavLink
            to="/technology"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} h-full flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            04 TECHNOLOGY
          </NavLink>
        </div>
      </header>

      <picture className='w-full sm:hidden block py-5 flex justify-between px-5 relative z-2'>
        <img src={logo} alt="" />
        <button onClick={() => setSidebar(true)} className=''>
          <img src={hamb} alt="" className='w-[30px] h-[30px]' />
        </button>

      </picture>
      <header onClick={() => setSidebar(false)} className={`${sidebar? 'w-full' : 'w-0'} overflow-hidden  fixed transition-all duration-300 h-screen flex justify-end top-0 right-0 z-20 `}>
        <div onClick={(e) => e.stopPropagation()} className='w-[260px] h-full backdrop-blur-lg '>
        <div className='w-full flex justify-end py-2 px-2'>
          <br />
            <button onClick={() => setSidebar(false)} className=''>
          <img src={closeIcon} alt="" className='w-[30px] h-[30px]' />
        </button>
        </div>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} py-1 w-[200px] text-white  flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            01 HOME
          </NavLink>
          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} py-1 w-[200px] text-white flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            02 DESTINATION
          </NavLink>
          <NavLink
            to="/crew"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} py-1 w-[200px] text-white flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            03 CREW
          </NavLink>
          <NavLink
            to="/technology"
            className={({ isActive }) =>
              `px-2 border-b-2 ${isActive ? 'border-white' : 'border-transparent'} py-1 w-[200px] text-white flex items-center hover:bg-white/15 transition-colors duration-300`
            }
          >
            04 TECHNOLOGY
          </NavLink>
        </div>
      </header>
    </>
  )
}
