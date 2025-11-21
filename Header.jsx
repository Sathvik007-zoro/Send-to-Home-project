import React from "react";
import {LOGO_URL} from "../utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header= () => {
const [button,setbutton]= useState("Login")


return (<div className="flex p-2.5 sticky top-0 z-999 shadow-[0px_0px_20px_black] bg-gray-50">
    
    <div className="logo-cont">
        <img className="w-[100px] shake" src={LOGO_URL} alt="X_X"/>
    </div>
    <h1 id="appname" className="relative left-0.5 top-6 text-[2em] font-bold "><span className="text-sthcolor text-[1.25em]" >S</span>end to <span  className="text-sthcolor text-[1.25em]">H</span>ome</h1>
    
        <ul className="flex items-center  relative left-[40em] text-[17.7px]">
            <Link to="/"><li className="p-5 hover:text-sthcolor hover:cursor-pointer">Home</li></Link>
           <Link to="/about" ><li className="p-5  hover:text-sthcolor">About us</li></Link> 
           <Link to="/contact" > <li className="p-5  hover:text-sthcolor">Contact</li></Link>
            <li className="p-[19px]  hover:text-sthcolor hover:cursor-pointer"><i className="fa-solid fa-cart-shopping" ></i></li>
            <button className="ml-3 border rounded-lg p-1.5 w-[5em] hover:bg-sthcolor hover:text-amber-50 hover:cursor-pointer" onClick={()=>{
                button==="Login" ? setbutton("Logout"): setbutton("Login")
            }}>{button}</button>
        </ul> 
   

</div>)}


export default Header;