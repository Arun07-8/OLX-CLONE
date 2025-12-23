import React from 'react'
import './navbar.css'
import { useLocation } from "react-router-dom";
import logo from '../../assets/olx_logo_2025.svg'
import search from '../../assets/search1.svg'
import arrow from '../../assets/arrow-down.svg'
import searchwt from '../../assets/search.svg'
import sell_btn from '../../assets/addButton.png'
import { useAuthState } from 'react-firebase-hooks/auth'
import fav from '../../assets/favorite.svg'
import { auth , logout } from '../Firebase/Firebase'
import avatar from "../../assets/avatar.png"
import chat from "../../assets/text-bubble.png"
import notification from  "../../assets/3119338.png"
import { Link } from "react-router-dom";


const Navbar = ({ toggleModal, toggleModalSell }) => {
 const [user, loading] = useAuthState(auth)
  const location = useLocation();

  const hideSellButton = location.pathname === "/my-products";

  return (
    <div>

      <nav className="fixed top-0 left-0 z-50 w-full
                      flex items-center gap-3
                      overflow-visible p-2 pl-3 pr-3
                      shadow-md bg-slate-100
                      border-b-4 border-b-white">
      <Link to="/"> 
        <img src={logo} alt="logo" className="w-12 shrink-0" />
      </Link>
     
        <div className="relative location-search ml-3 hidden sm:block">
          <img src={search} alt="" className="absolute top-4 left-2 w-5" />
          <input
            placeholder="Search city, area, or locality..."
            className="w-[150px] md:w-[250px] lg:w-[270px]
                       p-3 pl-8 pr-8 border-2 border-black rounded-md
                       focus:outline-none focus:border-teal-300"
            type="text"
          />
          <img src={arrow} alt="" className="absolute top-4 right-3 w-5 cursor-pointer" />
        </div>


        <div className="relative flex-1 ml-3">
          <input
            placeholder="Find Cars, Mobile Phones, and More..."
            className="w-full p-3 border-2 border-black rounded-md
                       focus:outline-none focus:border-teal-300"
            type="text"
          />
          <div
            style={{ backgroundColor: '#002f34' }}
            className="absolute top-0 right-0 h-full w-12
                       flex items-center justify-center rounded-e-md">
            <img className="w-5 filter invert" src={searchwt} alt="" />
          </div>
        </div>


        <div className="flex items-center ml-auto">

  
          <div className="hidden md:flex items-center gap-1 cursor-pointer mr-6">
            <p className="font-bold">English</p>
            <img src={arrow} alt="" className="w-5" />
          </div>


          <img
            src={fav}
            alt="fav"
            className="w-5 cursor-pointer hidden sm:block mr-6"
          />
          {user && (
 <>
 
 
 
 <img
 src={chat}
 alt="fav"
 className="w-5 cursor-pointer hidden sm:block mr-6"
/>
<img
 src={notification}
 alt="fav"
 className="w-5 cursor-pointer hidden sm:block mr-6"
/>
 
 </>



  ) }

      {loading ? null : !user ? (
            <p
              onClick={toggleModal}
              className="font-bold underline cursor-pointer mr-6"
              style={{ color: '#002f34' }}
            >
              Login
            </p>
          ) : (
            <div className="relative group -translate-x-2 mr-6">
 
              <div className="flex items-center gap-2 py-2 cursor-pointer">
                <img
                  src={avatar}
                  alt="user"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <p
                  style={{ color: "#002f34" }}
                  className="font-bold whitespace-nowrap hidden sm:block"
                >
                  {user.displayName?.split(" ")[0]}
                </p>

                <img
                  src={arrow}
                  alt="arrow"
                  className="w-4 transition-transform duration-200
                             group-hover:rotate-180"
                />
              </div>

              <div
                className="absolute top-full right-0
                           opacity-0 invisible
                           group-hover:opacity-100 group-hover:visible
                           transition-opacity duration-200
                           bg-white border border-gray-300
                           rounded-md shadow-lg z-50"
              >


<Link to="/my-products">
               <button
                
                  className="block w-full px-4 py-2 text-sm
                             text-left font-bold
                             hover:bg-gray-100 whitespace-nowrap"
                >
                My Products
                </button>
                </Link>

                <button
                 onClick={logout}
                  className="block w-full px-4 py-2 text-sm
                             text-left font-bold
                             hover:bg-gray-100 whitespace-nowrap"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
      {!hideSellButton&&
          <img
            src={sell_btn}
            onClick={user ? toggleModalSell : toggleModal}
            className="w-24 shadow-xl rounded-full cursor-pointer"
            alt=""
          />
      }
        </div>
      </nav>

      {/* SUB NAV (desktop only) */}
      <div className="hidden md:flex w-full relative z-0
                      shadow-md p-2 pt-20
                      pl-10 pr-10 sm:pl-44 sm:pr-44 sub-lists">
        <ul className="list-none flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <p className="font-semibold uppercase">All categories</p>
            <img className="w-4" src={arrow} alt="" />
          </div>

          <li>Cars</li>
          <li>Motorcycles</li>
          <li>Mobile Phones</li>
          <li>For sale : Houses & Apartments</li>
          <li>Scooter</li>
          <li>Commercial & Other Vehicles</li>
          <li>For rent : Houses & Apartments</li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
