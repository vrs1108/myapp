import React from "react";
import '../App.css';
const Secondchildcomp = ({Name, Model, Year, Price}) => {
    return (
        <div className="Secondchildcomp"> 
        <h2> Second child Component </h2>
        <p> Name : {Name}</p>
        <p> Model : {Model}</p>
        <p> Year  : {Year}</p>
        <p> Price : {Price} </p>
        </div>
    );
}
export default Secondchildcomp;