import React from 'react'
import { MdAccountBox } from 'react-icons/md';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-700 px-4 py-8">
      <ul className="flex flex-col gap-2">
        <li>
          <span className="">
            <NavLink
              to="/"
              end
              className={(obj) => {
                let { isActive } = obj;
                return `py-2 px-4 font-semibold w-[100%] hover:bg-blue-950 rounded-lg flex items-center shriblue ${
                  isActive && "bg-blue-700"
                }`;
              }}
            >
              <span><MdAccountBox /></span>
              <span> Dashboard</span>
            </NavLink>
          </span>
        </li>
            
      </ul>
    </div>
  )
}

export default Sidebar