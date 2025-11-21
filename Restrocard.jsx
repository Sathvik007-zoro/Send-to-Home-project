import React from "react";


const Restrocard = (prop) => {
    
let imgURL="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+prop.info.cloudinaryImageId

  return (
    <div className="w-[25em] shadow-[0px_0px_10px_black] p-[2em] my-[1em] rounded-3xl hover:bg-orange-200">
      <img src={imgURL} className="w-[16em] h-[14em] relative left-[2em] rounded-2xl " id="restro-img"/>
      <h3 className="text-[1.2em] my-2.5"><b>{prop.info.name}</b></h3>
      <h5 className="my-1">{prop.info.cuisines.slice(0,6).join(",")}</h5>
      <div className="text-gray-600 leading-[1.3em]">
        <p>{prop.info.sla.lastMileTravel}Km</p>
        <p> {prop.info.sla.deliveryTime}mins</p>
        <p className=" my-1.5"><mark className="p-1 rounded-lg text-white [-webkit-text-stroke:0.1px_black]  bg-green-500"><b>{prop.info.avgRating}⭐</b></mark></p>
      </div>
      <p id="area">{prop.info.areaName}</p>
    </div>
  );
};

export default Restrocard;