 import React from "react" 
import useRestaurantlist from "../utils/useRestaurantlist"
import { useState,useEffect } from "react";
import Shimmer2 from "./Shimmer2";


    const Restorcard0= (props)=>{

        const reslist= useRestaurantlist();

        


            const [resname, setresname]= useState([]);
        
            useEffect(() => {
                setresname(reslist)
            }, [reslist]);
        
            console.log(resname)

            return(reslist.length===0?<Shimmer2></Shimmer2>:<div id="resname">

                <h1>{resname[props.index]?.info?.name}</h1>
                <h3>{resname[props.index]?.info?.aggregatedDiscountInfoV3?.header}  {resname[props.index]?.info?.aggregatedDiscountInfoV3?.subHeader}</h3>
                <h4>{resname[props.index]?.info.sla.lastMileTravelString} <span><br></br> </span> {resname[props.index]?.info.sla.slaString}</h4>
                <h4><mark>{resname[props.index]?.info.avgRating}⭐</mark></h4><p>{resname[props.index]?.info.totalRatingsString} Ratings</p>

               {
                    resname[props.index]?.info.areaName === resname[props.index]?.info.locality
                        ? <h4 id="area">{resname[props.index]?.info.areaName}</h4>
                        : <h4 id="area">{resname[props.index]?.info.areaName}, {resname[props.index]?.info.locality}</h4>
                }

            </div>)}

            export default Restorcard0;