import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.jpg';
import image7 from '../assets/images/m7.jpg';
import chicken from "../assets/images/c1.webp";
import mutton from "../assets/images/c2.webp";
import fish from "../assets/images/c3.jpg";
import readyCook from "../assets/images/c4.webp";
import eggs from "../assets/images/c5.jpg";
import seafood from "../assets/images/c6.jpg";
import img1 from '../assets/images/f1.jpg';
import img2 from '../assets/images/f2.jpg';
import img3 from '../assets/images/f3.jpg';
import img4 from '../assets/images/f4.jpg';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const categories = [
    { name: "Chicken", image: chicken },
    { name: "Mutton", image: mutton },
    { name: "fish", image: fish },
    { name: "Ready to cook", image: readyCook },
    { name: "Eggs", image: eggs },
    { name: "Seafood", image:seafood },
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
 

 <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100" alt="Slide 3" />
          </div>
          <div className="carousel-item">
            <img src={image4} className="d-block w-100" alt="Slide 4" />
          </div>
          <div className="carousel-item">
            <img src={image5} className="d-block w-100" alt="Slide 4" />
          </div><div className="carousel-item">
            <img src={image6} className="d-block w-100" alt="Slide 4" />
          </div><div className="carousel-item">
            <img src={image7} className="d-block w-100" alt="Slide 4" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                    <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="6"></button>

        </div>
      </div>    


 
    <div className="container py-5">
      <div className="row text-center">
        {categories.map((cat, index) => (
          <div className="col-6 col-md-3 mb-4" key={index}>
            <div className="category-card">
              <img
                src={cat.image}
                alt={cat.name}
                className="img-fluid rounded shadow" style={{borderRadius:'50%'}}
              />
              <p className="mt-2 fw-bold text-light">{cat.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  
      {/* About Preview */}
      <section className="container my-5 text-center">
        <h2 className='text-light'>About Us</h2>
        <p className='text-light'> 
          For over 25 years, Prime Cuts has been your trusted neighborhood butcher,
          bringing fresh, high-quality meats from farm to table. 
        </p>
        <Link to="/about" className="btn btn-outline-danger">Learn More</Link>
      </section>

  {/* Product Categories */}
<section className="container my-5">
  <h2 className="text-center text-light mb-4">Our Products</h2>
  <div className="row text-center">
    {[
      { name: "Beef", img: img1 },
      { name: "Poultry", img: img2 },
      { name: "Seafood", img: img3 },
      { name: "Sausuages", img: img4 },
    ].map((cat, i) => (
      <div key={i} className="col-6 col-md-3 mb-4">
        <div className="card border-0 shadow-sm h-100 p-3">
          <img
            src={cat.img}
            alt={cat.name}
            className="img-fluid rounded-circle mx-auto d-block category-img"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
          <div className="card-body text-center">
            <h6 className="fw-bold">{cat.name}</h6>
            <button className="btn btn-outline-danger btn-sm">View</button>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className='text-light'>Why Choose Us?</h2>
          <div className="row mt-4">
            <div className="col-md-4 text-light">
              <h5>🌱 Fresh Daily</h5>
              <p>Our meats are cut fresh every morning.</p>
            </div>
            <div className="col-md-4 text-light">
              <h5>🤝 Trusted Sourcing</h5>
              <p>We partner with local farms for the best quality.</p>
            </div>
            <div className="col-md-4 text-light">
              <h5>🚚 Home Delivery</h5>
              <p>Get your order delivered to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="container my-5 text-center">
        <h2 className='text-light'>Special Offers</h2>
        <div className="row justify-content-center">
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h5>🔥 Weekend BBQ Pack</h5>
              <p>Save 20% on sausages & ribs this weekend.</p>
              <Link to="/shop" className="btn btn-danger">Order Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="text-light py-5">
        <div className="container text-light text-center">
          <h2 className='text-light'>What Our Customers Say</h2>
          <div className="row mt-4">
            <div className="col-md-4 text-light">
              <blockquote>"Best butcher in town! Always fresh."</blockquote>
              <p>- Rahul K.</p>
            </div>
            <div className="col-md-4 text-light">
              <blockquote>"Love the home delivery option."</blockquote>
              <p>- Priya S.</p>
            </div>
            <div className="col-md-4 text-light">
              <blockquote>"Great quality and friendly service."</blockquote>
              <p>- Ahmed M.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="container my-5  text-light text-center">
        <h2>Get in Touch</h2>
        <p>123 Meat Street, Food City | 📞 +91 9442283810</p>
        <Link to="/contact" className="btn btn-danger">Contact Us</Link>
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
  
  export default Home;
  