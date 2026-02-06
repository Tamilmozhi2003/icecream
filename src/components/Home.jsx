import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/ice.jpg';



function Home()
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
          <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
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

<div className="head">
<div className="container mt-2">
    <h2 className="mt-2 mb-2 fw-bold">Welcome to ScoopBliss</h2>
<div className="container mt-3 mb-3">
  <div className="row align-items-center">

    <div className="col-6 col-lg-7 text-start">
      <h2 className="fw-bold fs-12 fs-lg-3 ">
        “Sweet Scoops, Cool Smiles & Fresh.
      </h2>
      <p className="fst-italic small fs-lg-5 fw-bold text-center">Where every scoop brings happiness🍦.
        
      </p>
      <div className="text-center my-3">
  <Link to="/About" className="btn btn-danger">ORDER NOW</Link>
</div>
    </div>
    <div className="col-6 col-lg-5 text-end">
      <img src={image1} alt="ice" class="img-fluid"/>
    </div>
</div>
  </div>
</div>
</div>
<section>
 
    <div className="text-center">
      <h1 className="fw-bold text-success">Green & Fresh ScoopBliss</h1>
      
      <p className="fw-bold text-black">

      ScoopBliss Ice Cream brings you fresh, creamy, and delicious flavors made with love.
    Our shop is inspired by green freshness and joyful moments, serving smiles in every scoop.
  

      </p>
      <Link to="/Products" className="btn btn-danger">
        Shop Now
      </Link>
    </div>
</section>

<section class="container py-5">
  <h2 class="text-center text-primary mb-4">Our Services</h2>
  <div class="row text-center g-4">
    <div class="col-md-3">
      <div class="card p-3 shadow-sm h-100">
        <h5>🍦 Fresh Scoops</h5>
        <p>Enjoy freshly prepared ice cream scoops in classic and premium flavors every day.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card p-3 shadow-sm h-100">
        <h5>🎉 Party Orders</h5>
        <p>Make your birthdays and events special with ScoopBliss party packs and combos.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card p-3 shadow-sm h-100">
        <h5>🚚 Home Delivery</h5>
        <p>Get your favorite ice creams delivered fresh and chilled to your doorstep.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card p-3 shadow-sm h-100">
        <h5>🍨 Custom Flavors</h5>
        <p>Create your own flavor mix with toppings, syrups, and crunchy add-ons.</p>
      </div>
    </div>
  </div>
</section>

<div className="container my-5 text-center">
  <h2>Today’s Offers </h2>
 <p>Buy 1 Get 1 Free on Chocolate Scoops</p>
  <p>Flat 20% OFF on Family Packs</p>
  <Link to ="Offers" className="btn btn-danger mt-2" onclick="showTodayOffer()">Show Today Offer</Link>
  <p id="todayOffer" className="fw-bold text-success mt-3"></p>
</div>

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
export default Home;





