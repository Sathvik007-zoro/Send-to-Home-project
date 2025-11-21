import React from "react";
import { LOGO_URL } from "../utils/constants";
import User from "./ClassComponentUser";

const About= ()=>{
    return(
        <div>
       
        <div id="about">
        <br></br>
            <h1>About Us</h1><br></br>
            <p id="abt"><b>About Us – Send To Home</b><br></br><br></br>
                At Send To Home, we keep things simple: good food, delivered the way it’s always been meant to be — fresh, fast, and without fuss.
                We’re not here to reinvent the wheel; we’re here to make sure the wheel reaches your doorstep hot and on time.<br></br>
                
                Built with the belief that food delivery should feel personal, not robotic, we partner with trusted local kitchens, home chefs, and restaurants who know their craft. Every order we deliver reflects the age-old values we stand by: quality, honesty, and consistency.

<br></br><br></br><b>What We Stand For</b><br></br><br></br>

✔ Reliability First<br></br>
If we commit, we deliver. No excuses, no runarounds — just dependable service you can bank on.<br></br>

✔ Fresh & Authentic Food<br></br>
Every dish comes from kitchens that meet our quality benchmarks. No shortcuts. No compromise.<br></br>

✔ Local Kitchens, Big Impact<br></br>
We support neighborhood cooks and restaurants, giving them a platform to reach more homes.<br></br>

✔ Transparent Service<br></br>
Clear pricing. Live tracking. Real updates. Everything out in the open — the way it should be.<br></br>

<br></br><br></br><b>Our Mission</b><br></br><br></br>

To make great food accessible to every household without the usual delivery drama.<br></br>
Whether it’s a daily meal, a sudden craving, or a late-night hunger strike — Send To Home steps in as the dependable friend who always shows up.<br></br>

<br></br><br></br><b>Our Vision</b><br></br><br></br>

To become the most trusted home-delivery partner by building a service that feels human, grounded, and genuinely helpful — not just another flashy app on your phone.<br></br>

<br></br><br></br><b>Why Choose Us</b><br></br><br></br>

No over-the-top fees<br></br>

Partnered with verified kitchens<br></br>

Simple ordering experience<br></br>

Timely and respectful delivery<br></br>

Customer support that actually responds</p><br></br>
            <h2>Fastest Food Ordering App</h2><br></br>
            <h3>Send to Home</h3>
            <img src={LOGO_URL} width="200"></img>
            </div>
            
            <div>
                 <User info={{"name":"Sathvik","role":"Devloper","loc":"Vizag","contact":"Insta:@sathvik_u_v"}}></User>
                <User info={{"name":"Hiranmayee","role":"Designer","loc":"Vizag","contact":"Insta:@Hiranmayee_Biscuityiee"}}></User>
            </div>
        </div>
    )
}

export default About;