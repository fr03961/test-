import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Fotter() {
    return(

   <div className="Fotter">
  <div className="container ">
    <div className="row">
     
      <div className=" main  p-5 text-white">
        
        <div className="first-text">
          <h3>LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>

        <div className="secend-text ">
          <h3>AROUND THE WEB</h3>
          <div>
            <i className="fa-brands fa-facebook"></i>
          </div>
        </div>

        <div className="third-text ">
          <h3>ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>

      </div>
    </div>
  </div>
</div>
    )
}
