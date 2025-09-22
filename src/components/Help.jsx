import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Help() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const [formData, setFormData] = useState({
    name: "",
    email: "",
    issue: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Support Ticket:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", issue: "", message: "" });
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
 
 <section className="container my-5 text-light" data-aos="fade-up">
      <h2 className="text-center mb-4">Help & Support</h2>

      {/* FAQ Section */}
      <div className="accordion mb-5" id="faqAccordion">
        <div className="accordion-item">
          <h2 className="accordion-header" id="q1">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#a1"
            >
              What are your delivery hours?
            </button>
          </h2>
          <div
            id="a1"
            className="accordion-collapse collapse show"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              We deliver daily from 8 AM – 8 PM.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="q2">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#a2"
            >
              Do you offer same-day delivery?
            </button>
          </h2>
          <div
            id="a2"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Yes, for orders placed before 5 PM.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="q3">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#a3"
            >
              What payment methods do you accept?
            </button>
          </h2>
          <div
            id="a3"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              We accept cash on delivery, UPI, debit, and credit cards.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="q4">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#a4"
            >
              How do I cancel or modify an order?
            </button>
          </h2>
          <div
            id="a4"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Contact us by phone within 30 minutes of placing your order.
            </div>
          </div>
        </div>
      </div>

      {/* Support Contact */}
      <div className="text-center mb-5">
        <h4>Need More Help?</h4>
        <p>📞 Call us: +91 9442283810</p>
        <p>📧 Email: support@meatly.com</p>
        <p>💬 WhatsApp: +91 9442283810</p>
      </div>

      {/* Ticket Form */}
      <div className="row justify-content-center" data-aos="fade-up">
        <div className="col-md-8">
          <h4 className="mb-3">Submit a Support Ticket</h4>
          {submitted && (
            <div className="alert alert-success">
              ✅ Your support request has been submitted. We’ll get back to you
              soon!
            </div>
          )}
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Issue Type</label>
              <select
                name="issue"
                className="form-control"
                value={formData.issue}
                onChange={handleChange}
                required
              >
                <option value="">Select Issue</option>
                <option value="order">Order Issue</option>
                <option value="payment">Payment Problem</option>
                <option value="delivery">Delivery Delay</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                name="message"
                className="form-control"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-danger w-50">
              Submit Ticket
            </button>
          </form>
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
  
  export default Help;
  