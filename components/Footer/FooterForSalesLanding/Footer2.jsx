"use client";

import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { useState } from "react";
import "./footer2.scss";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed with:", email);
    setEmail(""); // Clear input after submission
  };

  return (
    <footer className="footer_container">
      <div className="footer_container_top">
        <div>
          <h4 className="font-bold text-lg mb-2">General</h4>
          <ul className="flex flex-col md:flex-row lg:flex-col xl:flex-col justify-center md:justify-start lg:justify-start items-center md:items-start md:gap-4">
            <li>
              <Link href="/about" className="hover:text-gray-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-gray-300">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/courses" className="hover:text-gray-300">
                Courses
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-2">Policies</h4>
          <ul className="flex flex-col md:flex-row lg:flex-col xl:flex-col justify-center lg:justify-start items-center md:items-start md:gap-4">
            <li>
              <Link href="/security" className="hover:text-gray-300">
                Security safeguards
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gray-300">
                Terms of service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-gray-300">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-gray-300">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-2 lg:mb-4">Get in touch</h4>
          <p className="text-sm md:mb-4">
            Follow us on social media and stay updated with the latest information about our services
          </p>
          <div className="flex justify-center md:justify-start lg:justify-start space-x-6">
            <Link href="#" className="footer2-social-icon hover:text-gray-300">
              <FaFacebookF size={24} />
            </Link>
            <Link href="#" className="footer2-social-icon hover:text-gray-300">
              <FaTwitter size={24} />
            </Link>
            <Link href="#" className="footer2-social-icon hover:text-gray-300">
              <FaInstagram size={24} />
            </Link>
            <Link href="#" className="footer2-social-icon hover:text-gray-300">
              <FaYoutube size={24} />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-2 lg:mb-4">Subscribe to our Newsletter</h4>
          <p className="text-sm mb-4">
            Stay updated with our latest news and offers.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 text-white flex-grow"
              id="email-input"
              required
            />
            <button
              type="submit"
              className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white transition duration-300"
              id="subscribe-btn"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 pb-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Lorem all rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
