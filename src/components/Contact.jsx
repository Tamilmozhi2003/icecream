import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image17 from '../assets/images/cont.jpg';



function Contact()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor:'palevioletred' }}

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
<h1 className= "text-centermt-2">Contact ScoopBliss</h1>
<p className= "text-center text-primary fw-bold">ScoopBliss Ice Cream is always happy to hear from our customers.
Contact us for orders, party bookings, and custom flavor requests.
Our team is ready to help you choose the perfect treat.
We value your feedback and suggestions to improve our service.
Reach out and let us make your day sweeter.</p>
<div className=" mt-3 mb-3 ">
      <img src={image17} className="d-block w-100" alt="ice"/>
    </div>
<section class="py-5 bg-light">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
<h2 className="text-center">Get in Touch</h2>
 <form onsubmit="return submitForm()">
    <input class="form-control mb-2" placeholder="Your Name" required />
    <input class="form-control mb-2" placeholder="Your Email" required />
    <textarea class="form-control mb-2" placeholder="Message"></textarea>
    <div class="mb-3">
            <select class="form-select">
              <option selected>Choose a your favorite ice creame</option>
              <option>Chocolate</option>
        <option>Vanilla</option>
        <option>Strawberry</option>
        <option>Mango</option>
        <option>Butterscotch</option>
            </select>
          </div>
    <button class="btn btn-primary">Send</button>
  </form>
</div>
</div>
</div>
</section>
  


<section class="container py-5">
  <h2 class="text-center text-primary mb-4">Why Contact Us?</h2>
  <div class="row g-4 text-center">

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>📦 Order Support</h5>
        <p>Get help with placing orders, tracking deliveries, and bulk purchases.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>🎉 Party Bookings</h5>
        <p>Book ScoopBliss for birthdays, weddings, and special events.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>🍨 Custom Flavors</h5>
        <p>Request custom flavors and special combinations for your events.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6">
      <div class="card p-4 shadow-sm h-100">
        <h5>💬 Feedback & Suggestions</h5>
        <p>Share your feedback to help us improve our flavors and service.</p>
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
export default Contact;
