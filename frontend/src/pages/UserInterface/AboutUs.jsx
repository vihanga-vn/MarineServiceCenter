import React from "react";
import "./CSS/AboutUs.css";
import { Button, HStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

// Icons
import {
  FaShip,
  FaTools,
  FaLifeRing,
  FaShieldAlt,
  FaUsers,
  FaLeaf,
  FaUserTie,
  FaMapMarkerAlt,
} from "react-icons/fa";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* ================= HERO SECTION ================= */}
      <div className="about-hero">
        <h1>About Marine Service Center</h1>
        <p>Your trusted marine service partner at Bolgoda Lake since 1992</p>

        <HStack spacing={6} mt={6} justify="center">
          <Button colorScheme="blue" onClick={() => navigate("/services")}>
            Explore Our Services
          </Button>

          <Button
            colorScheme="green"
            onClick={() => window.open("https://wa.me/94755546813", "_blank")}
          >
            Contact via WhatsApp
          </Button>
        </HStack>
      </div>

      {/* ================= WHO WE ARE ================= */}
      <div className="about-section">
        <h2 className="do-light">Who We Are</h2>
        <p className="do-light">
          Marine Service Center is a well-established marine service yard located
          at the beautiful Bolgoda Lake in Sri Lanka. We specialize in spare parts
          supply, boat rides, jet ski rides, engine repairs, and advanced engine
          scanning services.
        </p>
      </div>

      {/* ================= OUR STORY ================= */}
      <div className="about-section light">
        <h2>Our Story</h2>
        <p>
          Founded in 1992 by <strong>Nelu Dushantha</strong>, Marine Service Center
          was created to fill a major gap in Sri Lanka’s marine industry. At a
          time when high-performance OBM engine repairs and genuine spare parts
          were rare, we stepped in with expertise, dedication, and passion.
        </p>
        <p>
          Over the decades, we have grown into a trusted name for recreational
          and professional marine services, serving thousands of satisfied
          customers.
        </p>
      </div>

      {/* ================= WHAT WE OFFER ================= */}
      <div className="about-section">
        <h2 className="do-light">What We Offer</h2>

        <ul className="about-list">
          <li><FaTools /> Genuine Spare Parts</li>
          <li><FaShip /> Boat Rides & Boat Repairs</li>
          <li><FaShip /> Jet Ski Rides & Jet Ski Repairs</li>
          <li><FaTools /> Engine Scanning & Diagnostics</li>
        </ul>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="about-section light">
        <h2>Why Choose Us</h2>

        <ul className="about-list">
          <li><FaShieldAlt /> More than 20 years of experience</li>
          <li><FaLifeRing /> Strict safety standards & equipment</li>
          <li><FaShip /> Well-maintained boats & jet skis</li>
          <li><FaUsers /> Affordable & transparent pricing</li>
          <li><FaUserTie /> Friendly professional service</li>
        </ul>
      </div>

      {/* ================= SAFETY & TRUST ================= */}
      <div className="about-section">
        <h2 className="do-light">Safety & Trust</h2>
        <p className="do-light">
          Safety is our top priority. Every ride and repair follows strict
          maritime safety regulations to ensure peace of mind.
        </p>

        <ul className="about-list">
          <li><FaLifeRing /> Life jackets & certified safety gear</li>
          <li><FaShieldAlt /> Licensed and experienced captains</li>
          <li><FaTools /> Regular boat & jet ski inspections</li>
          <li><FaShieldAlt /> Compliance with maritime rules</li>
        </ul>
      </div>

      {/* ================= MISSION & VALUES ================= */}
      <div className="about-section light">
        <h2>Our Mission & Values</h2>

        <ul className="about-list">
          <li><FaLifeRing /> Customer safety above everything</li>
          <li><FaLeaf /> Environmental responsibility</li>
          <li><FaUsers /> Honest and fair pricing</li>
          <li><FaShip /> Unforgettable water experiences</li>
        </ul>
      </div>

      {/* ================= WHO WE SERVE ================= */}
      <div className="about-section">
        <h2 className="do-light">Who We Serve</h2>

        <ul className="about-list">
          <li><FaUsers /> Families</li>
          <li><FaUsers /> Tourists</li>
          <li><FaUsers /> Couples</li>
          <li><FaUsers /> Adventure seekers</li>
          <li><FaUsers /> Corporate & group bookings</li>
        </ul>
      </div>

      {/* ================= FOUNDER ================= */}
      <div className="about-section light">
        <h2>Meet Our Founder</h2>
        <p>
          <strong>Nelu Dushantha</strong> founded Marine Service Center in 1992
          with a vision to deliver reliable, high-performance OBM engine repairs
          and genuine marine spare parts in Sri Lanka.
        </p>
        <p>
          His decades of hands-on experience and passion for marine excellence
          continue to guide our team today.
        </p>
      </div>

      {/* ================= LOCATION ================= */}
      <div className="about-section">
        <h2 className="do-light">
          <FaMapMarkerAlt /> Our Location
        </h2>
        <p className="do-light">Visit us at Bolgoda Lake, Sri Lanka</p>

        <div className="map-container">
          <iframe
            title="Marine Service Center Location"
            src="https://www.google.com/maps?q=Bolgoda%20Lake%20Sri%20Lanka&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* ================= CALL TO ACTION ================= */}
      <div className="about-cta">
        <h2>Ready for Your Next Water Adventure?</h2>
        <p>Book your ride today or contact us for group bookings.</p>

        <HStack spacing={6} mt={6} justify="center">
          <Button colorScheme="blue" onClick={() => navigate("/services")}>
            Book Your Ride Today
          </Button>

          <Button
            colorScheme="green"
            onClick={() => window.open("https://wa.me/94755546813", "_blank")}
          >
            Contact Us on WhatsApp
          </Button>
        </HStack>
      </div>
    </div>
  );
};

export default AboutUs;
