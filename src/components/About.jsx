import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import abImg from '../assets/images/a.jpg';
import image from '../assets/images/a1.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  
  return (
      <>
        {/* Navbar */}


    <nav
      className="navbar navbar-expand-lg px-4 shadow-sm"
      style={{
        backgroundColor:'darkred'
      }}
      data-aos="fade-right"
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
          MEATLY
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
              <Link to="/" className="nav-link text-white d-flex align-items-center">
               Home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/shop" className="nav-link text-white d-flex align-items-center">
              Our Product
              </Link>
            </li>

          
            <li className="nav-item mx-2">
              <Link to="/about" className="nav-link text-white d-flex align-items-center">
               About Us
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/contact" className="nav-link text-white d-flex align-items-center">
            Get in Touch
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/track" className="nav-link text-white d-flex align-items-center">
            Track By Order
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/help" className="nav-link text-white d-flex align-items-center">
                Help && Support
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/signin" className="nav-link text-white d-flex align-items-center">
                 Get Started
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/login" className="btn btn-primary fw-bold px-3 py-1 ms-2 d-flex align-items-center">
             Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  <div className="container mt-5 mb-5" data-aos="zoom-in">
   <img
               src={abImg}
               alt="About Us"
               className="img-fluid rounded shadow"
               style={{ borderRadius: "16px" }}
             />
  </div>
<section className="container my-5 mt-5 mb-5 text-light" data-aos="slide-left">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src={image}
              alt="Butcher Shop"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6 text-light">
            <h2>About Us</h2>
            <p>
              At <strong>MEATLY</strong>, we believe that great
              meals start with the finest ingredients. For over 25 years, our
              family has been serving the community with hand-selected meats,
              sourced from trusted local farms.
            </p>
            <p>
              Every cut is prepared with care, ensuring freshness, hygiene, and
              unbeatable flavor. Whether you're cooking a family dinner, weekend
              BBQ, or a festive feast – we’re here to bring you the best cuts,
              always.
            </p>

            <h5 className="mt-4">Our Values</h5>
            <ul className='list-unstyled'>
              <li>🥩 Freshness Daily – We only sell what’s cut fresh.</li>
              <li>🌱 Trusted Sourcing – Partnering with local farms.</li>
              <li>😊 Customer First – Personalized service & delivery.</li>
              <li>🔪 Craftsmanship – Traditional skills, modern standards.</li>
            </ul>
          </div>
        </div>
      </section>
 <div className="container text-center text-light mt-5 mb-5" data-aos="fade-right" >
        <h2 className="mb-4">Our Vision & Mission</h2>
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm h-100 p-4">
              <h4>🌟 Our Vision</h4>
              <p>
                To be the most trusted neighborhood butcher, known for
                delivering fresh, high-quality meats that bring families and
                communities together at the table.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm h-100 p-4">
              <h4>🎯 Our Mission</h4>
              <p>
                To provide customers with ethically sourced, fresh, and
                hygienically prepared meats every day – combining traditional
                craftsmanship with modern food safety standards, while
                supporting local farmers and promoting healthy eating.
              </p>
            </div>
          </div>
        </div>
      </div>
        <div className="col text-light" data-aos="fade-right">
          <h2 className="mb-3">Our Story</h2>
          <p className="text-light">
            What started as a small family-owned shop with a passion for fresh,
            hygienic, and tasty meat has now grown into a trusted online
            destination for thousands of families. 
          </p>
          <p className="text-light">
            We believe in delivering not just food, but care. From carefully
            sourcing our products to ensuring top-notch packaging and fast
            delivery, everything we do is to bring freshness and quality to your
            table.
          </p>
          <button className="btn btn-danger mt-2 mb-5">Read More</button>
        </div>
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               MEATLY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Certificate</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>MEATLY&copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  