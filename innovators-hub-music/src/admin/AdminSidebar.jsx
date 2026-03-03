import React from 'react'
import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] w-[20%] bg-slate-600 px-4 py-8 flex flex-col shrink-0 sticky top-[70px]'>
    <ul className='flex flex-col gap-2'>
      <li>
        <NavLink to="/admin" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;

        }}> DashBoard </NavLink>
      </li>
      <li>
        <NavLink to="/admin/add-album" end className={(obj)=>{
          let{isActive}=obj;
          return `hover:bg-blue-800 w-[100%]  px-2 font-semibold py-2 rounded-lg flex items-center gap-2 ${
            isActive && "bg-blue-600"
          } `;

        }}> Add Album </NavLink>
      </li>
      </ul>
    </div>

  )
}

export default AdminSidebar