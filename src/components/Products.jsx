import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image2 from '../assets/images/p1.jpg';
import image3 from '../assets/images/p2.jpg';
import image4 from '../assets/images/p3.jpg';
import image5 from '../assets/images/p4.jpg';
import image6 from '../assets/images/p5.jpg';
import image7 from '../assets/images/p6.jpg';
import image8 from '../assets/images/p7.jpg';
import image9 from '../assets/images/p8.jpg';
import image10 from '../assets/images/p9.jpg';
import image11 from '../assets/images/p10.jpg';
import image18 from '../assets/images/creame.jpg';





function product()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'palevioletred' }}

>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
         SWEET SCOOP
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/Products" className="nav-link text-black d-flex align-items-center">Products</Link>
        </li>
        <li className="nav-item mx-2">
                  <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                </li>
                <li className="nav-item mx-2">
                                  <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
                         </li>
                          <li className="nav-item mx-2">
                                           <Link to="/Offers" className="nav-link text-black d-flex align-items-center">Offers</Link>
                                  </li>
        
        </ul>
    </div>
  </div>
</nav>
<div class="container mt-4 ml-2 ">
    <h4 className="text-center mb-2 fw-bold mb-4 mt-2">Our Ice Cream Products</h4>
    <div class="row justify-content-center g-4">

<div class="col-md-4 col-6 mb-4 mt-3 ">
      <div class="card position-relative h-100">
        
        <img src={image2} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Chocolate Bliss</h5>
          <p class="card-text">₹199</p>
          <button class="btn btn-success" onclick="addCart('Snake Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

    <div class=" col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image3} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
           <h5 class="card-title">Vanilla Dream</h5>
          <p class="card-text">149</p>
          <button class="btn btn-success" onclick="addCart('Peace Lily')">Add to Cart</button>
        </div>
      </div>
    </div>
    <div class=" col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image4} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
         <h5 class="card-title">Strawberry Swirl</h5>
          <p class="card-text">₹179</p>
          <button class="btn btn-success" onclick="addCart('Aloe Vera')">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100"> 
        <img src={image5} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Mango magic</h5>
          <p class="card-text">₹149</p>
          <button class="btn btn-success" onclick="addCart('Money Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image6} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Butterscotch Crunch</h5>
          <p class="card-text">₹200</p>
          <button class="btn btn-success" onclick="addCart('Bamboo Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image7} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Pista Delight</h5>
          <p class="card-text">₹150</p>
          <button class="btn btn-success" onclick="addCart('Rose Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image8} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Cookies & Cream</h5>
          <p class="card-text">₹149</p>
          <button class="btn btn-success" onclick="addCart('Cactus')">Add to Cart</button>
        
        </div>
      </div>
    </div>
<div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image9} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
         <h5 class="card-title">Blueberry Burst</h5>
          <p class="card-text">190</p>
          <button class="btn btn-success" onclick="addCart('Areca Palm')">Add to Cart</button>
        
        </div>
      </div>
    </div>

    <div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image10} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
          <h5 class="card-title">Kulfi Special</h5>
          <p class="card-text">₹70</p>
          <button class="btn btn-success" onclick="addCart('Spider Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>
<div class="col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image11} class="img-fluid" alt="ice"/>
        <div class="card-body text-center">
         <h5 class="card-title">Caramel Treat</h5>
          <p class="card-text">₹159</p>
          <button class="btn btn-success" onclick="addCart('Tulsi Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>
    </div>
</div>

<div className="mt-3 mb-3">
        < img src={image18} className="d-block w-100" alt="ice"/>
    </div>

<section class="container py-5">
  <h2 class="text-center text-primary mb-4">Our Categories</h2>
  <div class="row text-center g-4">

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>🍦 Classic Scoops</h5>
        <p>Timeless flavors like Vanilla, Chocolate, and Strawberry for everyday joy.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>✨ Premium Delights</h5>
        <p>Rich, creamy, and exotic flavors made with premium ingredients.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>🌱 Vegan Scoops</h5>
        <p>Dairy-free and plant-based ice creams for healthy and happy treats.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>🥭 Kulfi Specials</h5>
        <p>Traditional Indian kulfi flavors with rich malai and dry fruits.</p>
      </div>
    </div>

  </div>
</section>



<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p>“We craft joyful ice creams with quality ingredients and love.”
            </p>
        </div>

        <div className="footer-col">
            <h4>Quick lines</h4>
            <ul>
                <li><a href="/Home">Home </a></li>
                <li><a href="/products">Product</a></li>
                <li><a href="/About">About</a></li>
                <li><a href="/Contact">contact</a></li>
                <li><a href="/Offers">offers </a></li>
    
            </ul>
        </div>
        <div className="footer-col">
            <h4>Explore</h4>
            
                <p>New flavors </p>
                <p>Sweet offers </p>
                <p>Custom creations</p>
                <p>Happy moments</p>
            
            
        </div>

        <div className="footer-col">
            <h4>Contact</h4>
              
        <p>12, Bliss Street, Ice Cream Nagar, Chennai</p>
        <p>+91 98765 43210</p>
        <p>scoopbliss@gmail.com</p>
        <p>Mon – Sun: 10:00 AM – 10:00 PM</p>
              
        </div>

    </div>
</footer>
 

</>

    );
}
export default product;