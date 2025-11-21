import React from "react"



const RestaurantMenu=({details}) =>{
    
    
    
    return(
        <div>
            
            

           <div className="Menu-card">
            
            <div className="item-details">
                
                <h2>{details.menuItems[0].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[0].price} <b>₹</b></h3>
                <h4>{details.menuItems[0].description}</h4>
                
                {details.menuItems[0].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[0].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum1= Number(document.getElementById("item-count").textContent)
                    if (sum1 < 7) sum1++;
                    document.getElementById("item-count").textContent= sum1
                    
                }} >+</button>
                
                <h4 id="item-count">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum1 = Number(document.getElementById("item-count").textContent) || 0;
                    if (sum1 > 0) sum1--;
                    document.getElementById("item-count").textContent = sum1;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[1].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[1].price} <b>₹</b></h3>
                <h4>{details.menuItems[1].description}</h4>
                
                {details.menuItems[1].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[1].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum2= Number(document.getElementById("item-count2").textContent)
                    if (sum2 < 7) sum2++;
                    document.getElementById("item-count2").textContent= sum2
                    
                }} >+</button>
                
                <h4 id="item-count2">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum2 = Number(document.getElementById("item-count2").textContent) || 0;
                    if (sum2 > 0) sum2--;
                    document.getElementById("item-count2").textContent = sum2;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[2].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[2].price} <b>₹</b></h3>
                <h4>{details.menuItems[2].description}</h4>
                
                {details.menuItems[2].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[2].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count3").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count3").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count3">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count3").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count3").textContent = sum;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[3].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[3].price} <b>₹</b></h3>
                <h4>{details.menuItems[3].description}</h4>
                
                {details.menuItems[3].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[3].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count4").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count4").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count4">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count4").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count4").textContent = sum;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[4].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[4].price} <b>₹</b></h3>
                <h4>{details.menuItems[4].description}</h4>
                
                {details.menuItems[4].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[4].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count5").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count5").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count5">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count5").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count5").textContent = sum;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[5].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[5].price} <b>₹</b></h3>
                <h4>{details.menuItems[5].description}</h4>
                
                {details.menuItems[5].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[5].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count6").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count6").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count6">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count6").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count6").textContent = sum;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[6].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[6].price} <b>₹</b></h3>
                <h4>{details.menuItems[6].description}</h4>
                
                {details.menuItems[6].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[6].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count7").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count7").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count7">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count7").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count7").textContent = sum;
                }}>-</button></div>
            </div>

            </div>

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[7].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[7].price} <b>₹</b></h3>
                <h4>{details.menuItems[7].description}</h4>
                
                {details.menuItems[7].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[7].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count8").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count8").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count8">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count8").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count8").textContent = sum;
                }}>-</button></div>
            </div>

            </div> 

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[8].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[8].price} <b>₹</b></h3>
                <h4>{details.menuItems[8].description}</h4>
                
                {details.menuItems[8].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[8].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count9").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count9").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count9">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count9").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count9").textContent = sum;
                }}>-</button></div>
            </div>

            </div> 

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[9].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[9].price} <b>₹</b></h3>
                <h4>{details.menuItems[9].description}</h4>
                
                {details.menuItems[9].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[9].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count10").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count10").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count10">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count10").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count10").textContent = sum;
                }}>-</button></div>
            </div>

            </div> 

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[10].name}</h2>
                <div className="item-details2"><h3>{details.menuItems[10].price} <b>₹</b></h3>
                <h4>{details.menuItems[10].description}</h4>
                
                {details.menuItems[10].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[10].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count11").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count11").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count11">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count11").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count11").textContent = sum;
                }}>-</button></div>
            </div>

            </div> 

            <div className="Menu-card">
            <div className="item-details">
                <h2>{details.menuItems[11].name}</h2>
                <div className="item-details2">
                <h3>{details.menuItems[11].price} <b>₹</b></h3>
                <h4>{details.menuItems[11].description}</h4>
                
                {details.menuItems[11].isVegetarian===true?<h4>🟢 Veg</h4>:<h4>🧧 Non-veg</h4>}</div>
            </div>
            <div className="imgandcounter">
                <img src={details.menuItems[11].image} width={200} className="item-img"/>
                <div className="counter">
                <button className="counterbutton" onClick={()=>{
                    let sum= Number(document.getElementById("item-count12").textContent)
                    if (sum < 7) sum++;
                    document.getElementById("item-count12").textContent= sum
                    
                }} >+</button>
                
                <h4 id="item-count12">0</h4>
                
                <button className="counterbutton" onClick={()=>{
                    let sum = Number(document.getElementById("item-count12").textContent) || 0;
                    if (sum > 0) sum--;
                    document.getElementById("item-count12").textContent = sum;
                }}>-</button></div>
            </div>

            </div> 


            </div> 
            
    )
}

export default RestaurantMenu;