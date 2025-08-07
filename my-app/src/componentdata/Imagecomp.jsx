import React from "react";
import '../App.css';
import image from "./image_3.jpg";

function Imagecomp() {
    return (
        <div className="Imagecomp">
            <img className="photo" src={image}></img>
        </div>
    )
}
export default Imagecomp;