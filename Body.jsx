import Restrocard from "./Restrocard";
import React from "react";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useRestaurantlist from "../utils/useRestaurantlist";

const Body= () =>{


    const [searchText,setSearchtext]=useState("")

    const [cards2,setCards]= useState([])

   

    const [noresults,setNoresults]= useState(false);

   const reslist= useRestaurantlist();

    const original= reslist

    useEffect(() => {
        setCards(reslist);
    }, [reslist]);
 


   return cards2.length===0?<Shimmer></Shimmer> : <div id="body">
        <div className="flex">

             <div id="search" >
                <input className="w-[19em] m-[1em] h-[3em] shadow-[0px_0px_10px_black] p-3 rounded-r-2xl rounded-l-2xl" type="text" placeholder="Search your favourite Food/Restraunt..." value={searchText} onChange={(e)=>{
                    setSearchtext(e.target.value);
                    if(e.target.value===""){setCards(original)
                        setNoresults(false)
                    }
                }}/>
            </div>
            <button className="shadow-[0px_0px_10px_black] w-[2em] h-[2em] relative top-[1.4em] hover:bg-sthcolor hover:text-amber-50 hover:cursor-pointer rounded-[50%]" onClick={()=>{
                    const searched = original.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase())||
                                    res.info.cuisines.join("").toLowerCase().includes(searchText.toLowerCase()))
                   
                    if(searched.length===0){setNoresults(true)}
                    else{setCards(searched)}
                }}><i className="fa-solid fa-magnifying-glass" id="search-icon"></i></button>

            <div id="filter" className="relative top-[1.2em] left-[2em] mx-[1em]">
            

                <button className="p-[0.5em] shadow-[0px_0px_10px_black] mx-[0.5em] rounded-2xl hover:bg-sthcolor hover:text-white hover:cursor-pointer" onClick={()=>{
                    const top_rated_restraunts= original.filter(restaurants => restaurants.info.avgRating > 4.4)
                    setCards(top_rated_restraunts)
                }} >Top Rated Restaurants</button>


                <button  className="p-[0.5em] shadow-[0px_0px_10px_black] mx-[0.51em] rounded-2xl hover:bg-sthcolor hover:text-white hover:cursor-pointer" onClick={()=>{
                    const nearest= original.filter(restaurant=>restaurant.info.sla.lastMileTravel<=8)
                    setCards(nearest)
                }}>Restaurants Near me!</button>


                <button  className="p-[0.5em] shadow-[0px_0px_10px_black] mx-[0.51em] rounded-2xl hover:bg-sthcolor hover:text-white hover:cursor-pointer" onClick={()=>{
                    const faster= original.filter(restaurant=> restaurant.info.sla.deliveryTime<30)
                    setCards(faster)
                }}>Fast Delivery</button>


                <button className="p-[0.5em] shadow-[0px_0px_10px_black] mx-[0.5em] rounded-2xl hover:bg-sthcolor hover:text-white hover:cursor-pointer" onClick={()=>{
                    const all= original
                    setCards(all)
                }}>Remove Filters</button>

                



            </div>
            
            <i className="fa-solid fa-location-dot relative left-[17em]  top-[1.4em] " id="loc-logo"></i>
                    
            <div className="relative left-[18em]  top-[0.6em] ">
                    
                    <select className="p-2.5">
                        <option disabled>Select your Location</option>
                        <option>Vizag</option>
                        <option>Hyderabad</option>
                        <option>Banglore</option>
                        <option>Chennai</option>
                        <option>Delhi</option>
                    </select>
            </div>
        </div>

        

            <div className="grid grid-cols-3 grid-rows-2 mx-[6em] my-[2em] ">
                {noresults===true? (<h1 id="No-restros"><i class="fa-solid fa-face-sad-tear"></i> No Restraunts found</h1>):

                    cards2.map((restaurant,index) => {
                        const key =
                            restaurant?.info?.id ||
                            restaurant?.id
                       const names = ["first","second","third","fourth","fifth","sixth","seventh","eighth"];
                    const restronum = names[index]
                           
                            console.log(key)
                        return(
                            
                <Link to={`/restaurant-menu-${restronum}`} key={key} className="restro-link">   
                
                
                 <Restrocard info={restaurant.info || restaurant}/>
                 
                 </Link>)
})
        
                 
                }

            </div>

   </div> 
}

export default Body;