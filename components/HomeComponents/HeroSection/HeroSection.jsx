"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import infinity from "../../../public/Images/websiteImages/infinity.png";
import rocket from "../../../public/Images/websiteImages/rocket.png";
import piggybank from "../../../public/Images/websiteImages/piggybank.png";
import caplogo from "../../../public/Images/websiteImages/caplogo.png";
import videocard from "../../../public/Images/websiteImages/video-card.png";
import "./heroSection.scss";

const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="heroSection-container">
      {/* Personal Assistant Section */}
      <div className="heroSection-personal-assistant">
        <Image
          className="heroSection-personal-assistant-img"
          src={infinity}
          alt="Infinity Icon"
          priority
        />
        <div className="heroSection-personal-assistant-btn">
          Loop Your Personal Assistant
        </div>
      </div>

      {/* Title & Description */}
      <div className="heroSection-container-title">
        Fund your next big idea into a <br /> Startup now!
      </div>
      <div className="heroSection-container-description">
        Welcome to The Capital Hub, our integrated platform where investors,
        startups, and professionals come together to unlock new opportunities
        and build meaningful connections. Whether you're seeking investment
        opportunities, looking to fund your startup, or eager to expand your
        network, our platform offers the perfect ecosystem to fulfill your goals.
      </div>

      {/* Cards Section */}
      <div className="heroSection-container-cards">
        {/* Startup Card */}
        <div className="heroSection-container-cards-card">
		  <Image src={rocket} alt="Startup Icon" width={86} height={87} />
          <div className="heroSection-container-cards-card-title">Startup</div>
          <div className="heroSection-container-cards-card-description">
            An anonymous description of your startup to get the investor interested.
          </div>
          <div className="heroSection-container-cards-card-tags">
            {["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map((tag, index) => (
              <div key={index} className="heroSection-container-cards-card-tags-tag">
                {tag}
              </div>
            ))}
          </div>
          <div className="heroSection-container-cards-card-button">Start Up</div>
        </div>

        {/* Register Now Card */}
        <div className="heroSection-container-cards-img-card">
          <div className="heroSection-container-cards-img-card-title">
            Register now as
          </div>
          <Image src={caplogo} alt="Capital Hub Logo" />
        </div>

        {/* Investor Card */}
        <div className="heroSection-container-cards-card">
          <Image src={piggybank} alt="Investor Icon" />
          <div className="heroSection-container-cards-card-title">Investor</div>
          <div className="heroSection-container-cards-card-description">
            Define your guardrails and create mandates to discover the right companies.
          </div>
          <div className="heroSection-container-cards-card-tags">
            {["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map((tag, index) => (
              <div key={index} className="heroSection-container-cards-card-tags-tag">
                {tag}
              </div>
            ))}
          </div>
          <div className="heroSection-container-cards-card-button">Investor</div>
        </div>
      </div>

      {/* Active Buyers Section */}
      <p className="heroSection-container-active-buyers-text">
        Join the largest network of active buyers
      </p>
      <div className="heroSection-container-tagbar">
        {["Coinbase", "COINIGY", "COINIGY", "Kraken", "BINANCE", "Collective"].map((company, index) => (
          <span key={index}>{company}</span>
        ))}
      </div>

      {/* Who Are We Section */}
      <div className="heroSection-container-who-are-we">
        <div className="heroSection-container-who-are-we-title">
          Who Are <span>We</span>?
        </div>
        <div className="heroSection-container-who-are-we-description">
          The Capital Hub team comprises exceptional individuals with diverse expertise,
          spanning investment banking, startup management, software development, advisory
          services, and more. Our collective dedication is aimed at empowering startups
          to flourish and thrive in today's dynamic market. Together, we are committed to
          providing the guidance and support needed for your startup to reach new heights of success.
        </div>
      </div>

      {/* Video Section */}
      <div className="heroSection-container-video">
        {!isPlaying ? (
          <div className="heroSection-container-video-thumbnail" onClick={() => setIsPlaying(true)}>
            <Image
              className="heroSection-container-video-img"
              src={videocard}
              alt="Video Thumbnail"
            />
            <div className="heroSection-container-video-overlay">
              <motion.div
                className="heroSection-container-video-play"
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.div>
            </div>
          </div>
        ) : (
          <iframe
            className="heroSection-container-video-iframe"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
            title="Video Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
