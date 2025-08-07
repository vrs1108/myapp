 import React from "react";
 import '../App.css';
 
 function Samplecomp() {
      const Name = "Sudha";
      const age = 20;
      return (
         <div className = "Samplecomp">
        
         {age >= 18 ? (
            <h2> you are eligible to vote </h2>
         ) : (
              <h2> you are not eligible to vote </h2>
         
         )} 
         </div>
      );
 }
 export default Samplecomp;