import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image12 from '../assets/images/about.jpg';
import image13 from '../assets/images/insta1.jpg';
import image14 from '../assets/images/insta2.jpg';
import image15 from '../assets/images/insta3.jpg';
import image16 from '../assets/images/insta4.jpg';



function About()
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

<section>
    <h2 className= "fw-bold mt-2">About</h2>
    <p className="fw-bold text-danger">We focus on quality, hygiene, and customer happiness. Whether it’s a quick treat,
        a family outing, or a celebration, ScoopBliss is here to make your moments sweeter.
 </p>
    <div className="mt-3 mb-3">
        < img src={image12} className="d-block w-100" alt="ice"/>
    </div>
    <section class="container py-5">
  <h2 class="text-center text-primary">Party & Bulk Orders</h2>
  <div class="row g-4 text-center">
    <div class="col-md-4">
      <div class="card p-4 h-100 shadow-sm">
        <h5>🎉 Birthday Parties</h5>
        <p>Special ice cream combos for kids and birthday celebrations.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card p-4 h-100 shadow-sm">
        <h5>🏢 Corporate Events</h5>
        <p>Bulk ice cream tubs and sundaes for office events and meetings.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card p-4 h-100 shadow-sm">
        <h5>👨‍👩‍👧 Family Packs</h5>
        <p>Big tubs and family combos for get-togethers and functions.</p>
      </div>
    </div>
  </div>
</section>

    
      <h1 className="fw-bold text-primary">Made Fresh, Served Happy.”</h1>
      <p className="text-black fw-bold">
     ScoopBliss Ice Cream is a place where happiness is served in every scoop.
We craft our ice creams using fresh milk, natural ingredients, and rich flavors.
From classic favorites to premium and custom creations, we bring joy to every age group.
Our passion is to create moments of sweetness for families, friends, and celebrations.
We follow high standards of quality, hygiene, and taste in every product we make.
At ScoopBliss, every flavor is made with love and care.
Come, taste the bliss and enjoy a delightful ice cream experience with us.
      </p>
      <Link to="/Contact" className="btn btn-primary">
        Order Now
      </Link>
    
 



</section>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">Follow us on Instagram</h4>

  <div class="row g-3 justify-content-center">

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image13} class="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image14} class="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image15} class="img-fluid rounded" alt="Instagram 3"/>
    </div>


    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image16} class="img-fluid rounded" alt="Instagram 4"/>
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
export default About;