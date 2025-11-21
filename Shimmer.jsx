import React from "react";

const Shimmer= () =>{
    return(
        <div id="shimmer">

           <div id="shimmer-search-cont"> 
            <input type="text" id="shimmer-search" disabled/> 
           <button id="shimmer-search-btn"></button>
           <button className="filters" disabled>       </button>
           <button className="filters" disabled>       </button>
           <button className="filters" disabled>       </button>
           <button className="filters" disabled>       </button>
            <select id="shimmer-loc" disabled></select>
            </div>
            

        <div id="shimmer-cards">
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
            <div id="shimmer-card">
                <div id="shimmer-img"></div><br></br>
                <div id="shimmer-name"></div><br></br>
                <div id="shimmer-details"></div>
            </div>
         </div>

        </div>
    )
}

export default Shimmer;