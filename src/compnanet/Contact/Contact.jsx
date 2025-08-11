import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Contact() {
  return (
    <div className="container mt-5">
        <div>

      <h2 className=" sec mb-5 text-center p-3 ">conatct section</h2>
        </div>
    <div className="d-flex justify-content-center align-items-center ">

      <form className="p-5 w-75">
        <div className="mb-5">
          <input
            type="text"
           className="form-control underline-input"
            
            placeholder="User Name"
          />
        </div>

        <div className="mb-5">
          <input
            type="number"
             className="form-control underline-input"
            placeholder="User Age"
          />
        </div>

        <div className="mb-5">
          <input
            type="email"
             className="form-control underline-input"
            placeholder="Email"
          />
        </div>

        <div className="mb-5">
          <input
            type="password"
             className="form-control underline-input"
            placeholder="Password"
          />
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
    </div>
  );
}