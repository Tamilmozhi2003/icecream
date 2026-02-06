import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image18 from '../assets/images/offer.jpg';




function Offers()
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
          <Link to="/products" className="nav-link text-black d-flex align-items-center">Product</Link>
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
<h2 className="mt-2 mb-2">Today's Special Offers</h2>
<div class="fw-bold text-center mb-0">
  🎉 Today Only: Buy 1 Get 1 Free on Chocolate Scoops! Don’t miss out!
</div>
<div className="mt-3 mb-3">
  < img src={image18} className="d-block w-100" alt="ice"/>
         </div>
<section class="container py-5">
  <h2 class="text-center text-primary mb-4">Today’s Offers</h2>
  <div class="row g-4 text-center">

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100 border-success">
        <h5>🍫 Buy 1 Get 1</h5>
        <p>On all Chocolate Scoops</p>
        <span class="badge bg-success">Today Only</span>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100 border-warning">
        <h5>👨‍👩‍👧 Family Pack</h5>
        <p>Flat 20% OFF on Family Tubs</p>
        <span class="badge bg-warning text-dark">Limited Time</span>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100 border-primary">
        <h5>🥭 Mango Special</h5>
        <p>Get Mango Scoop at ₹99</p>
        <span class="badge bg-primary">Hot Deal</span>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100 border-danger">
        <h5>🎉 Party Combo</h5>
        <p>Free Toppings on Party Orders</p>
        <span class="badge bg-danger">Special Offer</span>
      </div>
    </div>

  </div>
</section>
<section class="container py-5">
  <h2 class="text-center text-primary mb-4">What Our Customers Say</h2>
  <div class="row g-4">

    <div class="col-md-4">
      <div class="card p-4 shadow-sm h-100">
        <p>“The chocolate bliss flavor is my favorite. Super creamy!”</p>
        <h6 class="mb-0"> Aarthi</h6>
        <small class="text-muted">⭐⭐⭐⭐</small>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card p-4 shadow-sm h-100">
        <p>“Nice place for family and kids. Loved the mango special.”</p>
        <h6 class="mb-0"> Preethi</h6>
        <small class="text-muted">⭐⭐⭐⭐⭐</small>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card p-4 shadow-sm h-100">
        <p>“Friendly staff and quick delivery. Will order again!”</p>
        <h6 class="mb-0"> Meena</h6>
        <small class="text-muted">⭐⭐⭐</small>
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
export default Offers;