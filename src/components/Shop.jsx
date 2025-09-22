import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import chicken from "../assets/images/c1.webp";
import mutton from "../assets/images/c2.webp";
import fish from "../assets/images/c3.jpg";
import readyCook from "../assets/images/c4.webp";
import eggs from "../assets/images/c5.jpg";
import seafood from "../assets/images/c6.jpg";
import img7 from '../assets/images/c7.webp';
import img8 from '../assets/images/c8.avif';
import img9 from '../assets/images/c9.avif';
import img10 from '../assets/images/c10.avif';
import img11 from '../assets/images/c11.avif';
import img12 from '../assets/images/c12.avif';
import CountUp from "react-countup";
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



const allProducts = [
    { id: 1, name: "Fresh Chicken", price: 250, category: "Chicken", image: chicken },
    { id: 2, name: "Goat Mutton", price: 600, category: "Mutton", image: mutton },
    { id: 3, name: "Fresh Fish", price: 400, category: "Fish", image: fish },
    { id: 4, name: "Ready to Cook Pack", price: 300, category: "Ready to Cook", image: readyCook },
    { id: 5, name: "Organic Eggs (12)", price: 120, category: "Eggs", image: eggs },
    { id: 6, name: "Seafood Mix", price: 450, category: "Seafood", image: seafood },
        { id: 7, name: "Boneless Skin Chicken", price: 450, category: "Seafood", image: img7 },
    { id: 8, name: "Fresh Pork Back Ribs", price: 150, category: "Seafood", image: img8 },
    { id: 9, name: "Honey Garlic Sausage", price: 120, category: "Seafood", image: img9 },
    { id: 10, name: "Organic Chicken Thighs", price: 200, category: "Seafood", image: img10 },
    { id: 11, name: "Bonless Chicken Breast", price: 110, category: "Seafood", image: img11 },
    { id: 12, name: "Keto Box", price: 170, category: "Seafood", image: img12 },

  ];

  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === filter);


  const stats = [
    { number: 10000, label: "Happy Customers", suffix: "+" },
    { number: 25, label: "Years of Experience", suffix: "+" },
    { number: 50000, label: "Orders Delivered", suffix: "+" },
    { number: 200, label: "Products Available", suffix: "+" },
  ];

  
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
   <header className="bg-warning mt-5 mb-5 text-white text-center p-5">
        <h1>🥩 Prime Cuts Butcher Shop</h1>
        <p>Fresh • Local • Quality Meats Delivered Daily</p>
        <button className="btn btn-danger mt-3">Shop Now</button>
      </header>



  
    <div className="container  my-5">
      <h2 className="text-center text-light mb-4">Shop Our Products</h2>

      {/* Filter Buttons */}
      <div className="d-flex justify-content-center mb-4 flex-wrap gap-2">
        {["All", "Chicken", "Mutton", "Fish", "Ready to Cook", "Eggs", "Seafood"].map((cat) => (
          <button
            key={cat}
            className={`btn ${filter === cat ? "btn-warning" : "btn-outline-warning"} btn-sm`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="row">
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid"
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h6 className="fw-bold">{product.name}</h6>
                <p className="text-muted mb-2">₹{product.price}</p>
                <button className="btn btn-outline-danger btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
 <section className="container my-5">
  <h4 className="text-center text-light mb-4">🔥 Deals of the Day</h4>
  <div className="row">
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm border-danger">
        <div className="card-body text-center">
          <h6 className="fw-bold">Chicken Combo Pack</h6>
          <p className="text-muted"><del>₹500</del> <span className="text-danger">₹399</span></p>
          <button className="btn btn-danger btn-sm">Grab Now</button>
        </div>
      </div>
    </div>
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm border-danger">
        <div className="card-body text-center">
          <h6 className="fw-bold">Seafood Sunday Special</h6>
          <p className="text-muted"><del>₹800</del> <span className="text-danger">₹649</span></p>
          <button className="btn btn-danger btn-sm">Shop Now</button>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="container my-5">
  <h4 className="text-center text-light mb-4">✨ Why Shop With Us?</h4>
  <div className="row text-center">
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm p-3 h-100">
        <h6>🚚 Fast Delivery</h6>
        <p className="text-muted">Delivered within 2 hours in your city.</p>
      </div>
    </div>
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm p-3 h-100">
        <h6>🥩 100% Fresh</h6>
        <p className="text-muted">Sourced daily for maximum freshness.</p>
      </div>
    </div>
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm p-3 h-100">
        <h6>🧼 Hygienic Packaging</h6>
        <p className="text-muted">Sealed and sanitized before delivery.</p>
      </div>
    </div>
  </div>
</section>
<section className="container my-5">
  <h4 className="text-center text-light mb-4">❓ Frequently Asked Questions</h4>
  <div className="accordion" id="faqAccordion">
    <div className="accordion-item">
      <h2 className="accordion-header" id="q1">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a1">
          Do you deliver same day?
        </button>
      </h2>
      <div id="a1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div className="accordion-body">
          Yes, all orders placed before 5 PM are delivered the same day.
        </div>
      </div>
    </div>
    <div className="accordion-item">
      <h2 className="accordion-header" id="q2">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a2">
          Is your meat halal certified?
        </button>
      </h2>
      <div id="a2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div className="accordion-body">
          Yes, all our meat is 100% halal certified and quality checked.
        </div>
      </div>
    </div>
  </div>
</section>



 

  


    <section className="py-5  text-white">
      <div className="container text-center">
        <h2 className="mb-5 text-light">Our Achievements</h2>
        <div className="row">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3 mb-4">
              <h3 className="fw-bold text-light">
                <CountUp end={stat.number} duration={3} suffix={stat.suffix} />
              </h3>
              <p className='text-light'>{stat.label}</p>
            </div>
          ))}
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
  
  export default Shop;
  