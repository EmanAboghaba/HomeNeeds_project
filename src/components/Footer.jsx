// src/components/Footer.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"; // Make sure to install react-icons: npm install react-icons

export default function Footer() {
  return (
    <>
      <footer className="bg-dark text-light text-center p-4">
        <div className="container">
          <p className="mb-0">
            Copyright &copy; 2025 HomeNeeds. All rights reserved.
          </p>
          <p>
            Designed by{" "}
            <a href="#" className="text-warning">
              Eman Mohamed
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
