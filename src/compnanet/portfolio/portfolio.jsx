import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Portfolio() {
  return (
    
    <div className="portfolio py-5">
      <h2 className="sec text-center">portfolio component</h2>
      <div class="container py-5">
  <div class="row g-5">
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/poert1.png" class="img-fluid w-100 d-block" alt="Image 1" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/port2.png" class="img-fluid w-100 d-block" alt="Image 2" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/port3.png" class="img-fluid w-100 d-block" alt="Image 3" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>

    
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/poert1.png" class="img-fluid w-100 d-block" alt="Image 4" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/port2.png" class="img-fluid w-100 d-block" alt="Image 5" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="position-relative overflow-hidden rounded">
        <img src="/images/port3.png" class="img-fluid w-100 d-block" alt="Image 6" />
        <div class="overlay d-flex justify-content-center align-items-center">
          <p class="text-white fw-bold"></p>
        </div>
      </div>
    </div>
  </div>
</div>
    </div>
  );
}