import React, { useEffect, useState } from "react"

const useRestaurantlist= ()=> {
 

    const [restrolist,setRestrolist]= useState([])

    useEffect(()=>{
        fetchData()},[])

        const fetchData =async () => {

            const data= await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.7283829&lng=83.22338719999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
            const json= await data.json();
            
        
            setRestrolist(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)

            
        }
    
    
    return restrolist
    
}

export default useRestaurantlist;


