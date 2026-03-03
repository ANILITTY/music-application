import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { UserContextAPI } from "../../context/UserContext";

const UserAccount = () => {
  let { authUser } = useContext(AuthContextAPI);
  let {userProfile}=useContext(UserContextAPI);
  return (
    <section className="h-[100%] w-[100%]  flex items-center justify-center">
      <article className="min-h-[340px] w-[40%] rounded-xl p-4 ">
        <header className="h-[100%] w-[100%] bg-slate-700 rounded-t-xl  flex flex-col items-center">
          <img
            src={authUser?.photoURL}
            className="h-28 w-28 rounded-full -mt-16"
            alt=""
          />
          <h2>{authUser?.displayName}</h2>
          <p>{authUser?.email}</p>
        </header>
        {userProfile ? (
          <div className="mt-4">
            <h2 className="text-xl text-indigo-200 mb-2 text-center">Personal Info</h2>
            <article className="flex flex-wrap gap-4 ">
              <div className="w-[47%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-500  font-semibold">Phone Number</h3>
                <p>{userProfile?.phonenumber}</p>
              </div>
              <div className="w-[47%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-500  font-semibold">DateOfBirth</h3>
                <p>{userProfile?.dob}</p>
              </div>
              <div className="w-[47%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-500  font-semibold">Language</h3>
                <p>{userProfile?.language}</p>
              </div>
              <div className="w-[47%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-500  font-semibold">Gender</h3>
                <p>{userProfile?.gender}</p>
              </div><div className="w-[100%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-500  font-semibold">Address</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <>
            <div className="h-[150px] w-[100%] flex items-center justify-center gap-4 flex-col">
              <h1 className="text-lg">User data not present</h1>
              <NavLink
                to="/user-profile/update-profile"
                className="bg-blue-800 p-2 rounded-lg">
                Add user data
              </NavLink>
            </div>
          </>
        )}
      </article>
    </section>
  );
};

export default UserAccount;