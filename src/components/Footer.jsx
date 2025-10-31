// // Footer.jsx
// import React from "react";
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-light pt-5 pb-3 mt-5">
//       <div className="container">
//         <div className="row">
//           {/* About */}
//           <div className="col-md-4 mb-4">
//             <h5 className="mb-3">travelBuckey</h5>
//             <p>
//               travelBuckey is dedicated to providing the best products and services
//               to our customers. Quality and trust are at the core of everything
//               we do.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="col-md-4 mb-4">
//             <h5 className="mb-3">Quick Links</h5>
//             <ul className="list-unstyled">
//               <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
//               <li><Link to="/about" className="text-light text-decoration-none">About</Link></li>
//               <li><Link to="#contact" className="text-light text-decoration-none">Contact</Link></li>
//             </ul>
//           </div>

//           {/* Follow Us */}
//           <div className="col-md-4 mb-4">
//             <h5 className="mb-3">Follow Us</h5>
//             <div className="d-flex gap-3">
//               <Link to="http://github.com/axehacker418/" target="_blank" rel="noopener noreferrer" className="text-light fs-5"><FaGithub /></Link>
//               <Link to="https://www.instagram.com/saurabh_lakshkar_418/" target="_blank" rel="noopener noreferrer" className="text-light fs-5"><FaInstagram /></Link>
//               <Link to="https://www.linkedin.com/in/saurabh-lakshkar-77ab90268/" target="_blank" rel="noopener noreferrer" className="text-light fs-5"><FaLinkedinIn /></Link>
//             </div>
//           </div>
//         </div>

//         <hr className="bg-light" />

//         <div className="row">
//           <div className="col text-center">
//             <p className="mb-0">&copy; {new Date().getFullYear()} travelBuckey. All Rights Reserved.</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;





import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = ({ onAboutClick }) => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          {/* About CYberLAB */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3 text-uppercase fw-bold">CYberLAB</h5>
            <p className="text-light-50">
              CYberLAB is a virtual Linux Forensics Laboratory built to help learners and
              professionals gain hands-on experience in digital investigations
              through real-world forensic simulations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3 text-uppercase fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                {/* 👇 Clicking About triggers the in-page About section in Home.jsx */}
                <button
                  onClick={onAboutClick}
                  className="btn btn-link text-light text-decoration-none p-0"
                  style={{ cursor: "pointer" }}
                >
                  About
                </button>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-light text-decoration-none"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3 text-uppercase fw-bold">Follow Us</h5>
            <div className="d-flex gap-3">
              <a
                href="http://github.com/axehacker418/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light fs-5"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.instagram.com/saurabh_lakshkar_418/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light fs-5"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/in/saurabh-lakshkar-77ab90268/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light fs-5"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <hr className="bg-light" />

        <div className="row">
          <div className="col text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} CYberLAB. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
