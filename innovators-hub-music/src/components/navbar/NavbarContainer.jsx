import React from "react";
import Logo from "./Logo";
import Menu from "./Menu";

const NavbarContainer =()=>{
    return (
<header className="h-[70px] w-[100%] bg-slate-700 shadow-2xl sticky top-0 z-10">
    <article className="w-[90%] h-[100%] m-auto flex items-center justify-between" >
        <Logo/>
        <Menu/>
    </article>
</header>
)}

export default NavbarContainer