 import React from "react";
 import ReactDOM from "react-dom/client";
 import Header from "./components/Header";
 import Body from "./components/Body";
 import Footer from "./components/Footer";
 import { createBrowserRouter, RouterProvider, Outlet} from "react-router-dom";
 import About from "./components/about";
 import Contact from "./components/Contact";
 import Error from "./components/Error";
 import "../react.css";


 
 import menuData from "./menuData.json";
 import Restorcard0 from "./components/Restrocard0";
  import useOnlinestatus from "./utils/useOnlinestatus";
  import { lazy,Suspense } from "react";
import Shimmer from "./components/Shimmer";


 const root= ReactDOM.createRoot(document.getElementById("sat4")) ;


 const RestaurantMenu = lazy(()=>import("./components/RestaurantMenu"))



 const App= () => {

  const onlinestatus=useOnlinestatus();

   if(onlinestatus===false){
    return(
  <div id="offline">
    <h2>😵</h2>
    <h1>Looks like you are offline</h1>
    <h3>Please check your network connection</h3>
  </div>)
 }

 const restronumber = ["first","second","third","fourth","fifth","sixth","seventh","eighth"];

  return  (<div className="app">
    <Header/><br></br>
    <Outlet/><br></br>
    <Footer/>

    </div>)
 }

 console.log(menuData)

 const routes= createBrowserRouter([
  {path:"/",
    element:<App />,
    children:[
      {path:"/",
       element:<Body />},

      {path:"/about",
        element:<About/>
      },

     {
      path:"/contact",
      element:<Contact />
      },

      {
        path:"/restaurant-menu-first",
      
        element:
        <div>
          
        <Restorcard0 index={0}></Restorcard0>
       <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.first}/></Suspense>
        </div>
      
      },

      {
        path:"/restaurant-menu-second",
        element:
        <div>
          <Restorcard0 index={1}></Restorcard0>
          <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.second}/></Suspense>
        </div>
      },

      {
        path:"/restaurant-menu-third",
        element:
        <div>
        <Restorcard0 index={2}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.third}/></Suspense>
        </div>
      },

      {
        path:"/restaurant-menu-fourth",
        element:
        <div>
        <Restorcard0 index={3}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.fourth}/></Suspense>
        </div>
      },

      {
        path:"/restaurant-menu-fifth",
        element:
        <div>
        <Restorcard0 index={4}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.fifth}/></Suspense>
        </div>
      },
      
       {
        path:"/restaurant-menu-sixth",
        element:
        <div>
        <Restorcard0 index={5}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.sixth}/></Suspense>
        </div>
      },

       {
        path:"/restaurant-menu-seventh",
        element:
        <div>
        <Restorcard0 index={6}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.seventh}/></Suspense>
        </div>
      },

       {
        path:"/restaurant-menu-eighth",
        element:
        <div>
        <Restorcard0 index={7}></Restorcard0>
        <Suspense fallback={<Shimmer></Shimmer>}> <RestaurantMenu details={menuData.eighth}/></Suspense>
        </div>
      },
    ],
    errorElement:<Error />
  },
 ]);

 root.render(<RouterProvider router={routes} />) 