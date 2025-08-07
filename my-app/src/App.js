import React from "react";
import './App.css';
import Menucomp from "./componentdata/Menucomp";
import Imagecomp from"./componentdata/Imagecomp";
import Childcomp from "./componentdata/Childcomp";
import Secondchildcomp from "./componentdata/Secondchildcomp";

function App() {
     const Name = "Sudha";
     const Userdetails = {
      Name : "Sudha",
      Age : 25,
      Location :  "Hyd",
      Occupation :  "doctor"

     };

     const bikeDetails = {
      Name : "KTM",
      Model : "Duke 390",
      Year : 2023,
      Price : 250000,
      Color :" Orange"
     };

     return (
        <div>
        <h1  className = "App">Welcome to KLM Shopping mall</h1>
        <h2  className = "App"> {Name}  </h2>
       
        <Menucomp /> 
        <Imagecomp/>
        <Childcomp
         Name={Userdetails.Name}
          Age={Userdetails.Age}
           Location={Userdetails.Location}
            Occupation={Userdetails.Occupation}
        
        />
        <Secondchildcomp 
        Name = {bikeDetails.Name}
        Model={bikeDetails.Model}
        Year={bikeDetails.Year}
        Price={bikeDetails.Price}
        />
       
        </div> 
     );
}
export default App;