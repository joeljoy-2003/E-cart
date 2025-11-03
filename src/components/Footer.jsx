import { faFacebook, faGithub, faInstagram, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-violet-800 text-white py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="flex items-center text-lg font-semibold mb-3">
            <i className="fa-solid fa-truck mr-2"></i> Daily Cart
          </h2>
          <p className="text-sm leading-relaxed">
            Designed and built with all the love in the world by the Luminar team
            with the help of our contributors.
          </p>
          <p className="text-sm mt-2">
            Code licensed Luminar, docs CC BY 3.0.<br />Currently v5.3.2.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Links</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to={"/"}>Home Page</Link></li>
            <li><Link to={"/wishlist"}>Wishlist Page</Link></li>
            <li><Link to={"/cart"}>Cart Page</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Guides</h2>
          <ul className="space-y-2 text-sm">
            <li>React</li>
            <li>React Bootstrap</li>
            <li>React Router</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Contact Us</h2>
          <div className="flex items-center mb-3 bg-white text-black rounded-lg px-3 py-2">
            <input
              type="email"
              placeholder="Enter your email here"
              className="bg-transparent flex-grow outline-none text-sm"
            />
            <i className="fa-solid fa-envelope"></i>
          </div>

          <div className="flex space-x-4 text-xl">
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
            <FontAwesomeIcon icon={faPhone} />
            <FontAwesomeIcon icon={faGithub} />
          </div>
        </div>
      </div>

      <div className="border-t border-purple-600 mt-8 pt-4 text-center text-sm">
        © June 2025 Batch, Daily Cart. Built with React Redux.
      </div>
    </footer>
  );
}
