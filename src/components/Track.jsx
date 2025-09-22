import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Track() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState(null);

  // Dummy order statuses
  const orderData = {
    "12345": "✅ Delivered",
    "23456": "🚚 Out for Delivery",
    "34567": "📦 Packed & Ready",
    "45678": "🛒 Order Received",
  };

  const handleTrack = (e) => {
    e.preventDefault();
    if (orderData[orderId]) {
      setStatus(orderData[orderId]);
    } else {
      setStatus("❌ Order ID not found. Please check again.");
    }
  };


  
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
 
 
    <section className="container my-5 mt-5 mb-5">
      <h2 className="text-center mb-4 text-light">Track My Order</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={handleTrack} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Enter Your Order ID</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., 12345"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-warning w-100">
              Track Order
            </button>
          </form>

          {status && (
            <div className="alert alert-info mt-4 text-center">{status}</div>
          )}
        </div>
      </div>
    </section>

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
  
  export default Track;
  