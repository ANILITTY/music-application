import React from 'react'
import { NavLink } from 'react-router-dom'
import { SlPicture } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdAccountBalance } from "react-icons/md";

const UserSidebar = () => {
  return (
    <div className='h-[100%] w-[20%] bg-slate-600 px-4 py-8 flex flex-col shrink-0'>
      <ul>
      <li>
        <NavLink to="/user-profile" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;

        }}><span><MdAccountBalance /> </span> My Account </NavLink>
      </li>
      <li>
        <NavLink to="/user-profile/update-profile" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;}}> <span> <CgProfile />
</span>Profile

        </NavLink>
      </li>
      <li>
        <NavLink to="/user-profile/update-picture" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%] px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;}}> <span><SlPicture /></span>picture

        </NavLink>
      </li>
      <li>
        <NavLink to="/user-profile/update-password" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;}}> <span><RiLockPasswordFill /></span>Password

        </NavLink>
      </li>
      <li>
        <NavLink to="/user-profile/delete-user" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;}}> <span> <CgProfile />
</span>Delete User

        </NavLink>
      </li>
      </ul>
    </div>
  )
}

export default UserSidebar