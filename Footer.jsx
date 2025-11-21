import React from "react";
import { LOGO_URL } from "../utils/constants";

const Footer=()=>{
    return(
        <div id="footer">
            <h4>Contact us: 191-0170051620</h4>
             <h4>Email ID: SendtoHome@gmail.com</h4>
             <h4> Address: IT park, Highhills block, Send to Home, Visakhapatnam.</h4>
             
            <h5>Copy rights claimed by @Sathvik.U.V</h5><br></br>
            <img src={LOGO_URL} width="100"/>
        </div>
    

    )
}

export default Footer;