import React from "react";
import "./CSS/Services.css";

import { Button, useToast } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

import serviceVideo from "../../Components/Assets/service-video.mp4";
import boatpakage from "../../Components/Assets/boatPakage.jpg";
import jetpakage from "../../Components/Assets/jetPakage.jpg";

import { useAuthStore } from "../../store/auth"; // ✅ Import auth store

const Services = () => {
  const navigate = useNavigate();
  const toast = useToast();

  // ✅ Get logged-in user
  const { user } = useAuthStore();

  const handleProceed = () => {
    if (!user) {
      toast({
        title: "Please log in first",
        status: "warning",
        isClosable: true,
      });
      navigate("/LoginPage");
      return;
    }

    const phone = "94755546813"; // WhatsApp number

    const message = `
Hello, I want to know more about your BoatRide packages.

My Details:
User Name: ${user.name}
Email: ${user.email}
`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    toast({
      title: "Redirecting to WhatsApp...",
      status: "success",
      isClosable: true,
    });

    window.open(url, "_blank");
  };

  return (
    <div className="services-page">
      <h1>BOAT RIDES</h1>

      {/* ===== SECTION 1 : BOAT RIDES ===== */}
      <div className="services-container">
        {/* Left - Video */}
        <div className="services-video">
          <video
            src={serviceVideo}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noplaybackrate"
          />
        </div>

        {/* Right - Content */}
        <div className="services-content">
          <p>
            Experience unforgettable water adventures with our premium boat
            rides. Safety, comfort, and fun are our top priorities.
          </p>

          <p>
            Choose from a variety of boats and jet skis, each maintained to
            the highest standards.
          </p>

          {/* Pricing */}
          <div className="pricing-section">
            <h2>Boat Ride Packages</h2>

            <div className="pricing-grid">
              {/* Boat Card */}
              <div className="pricing-card">
                <img src={boatpakage} alt="Boat Package" />

                <div className="card-content-row">
                  <div className="card-content">
                    <h3>RED BOAT</h3>
                    <p>⏱ Duration: <strong>1 Hour</strong></p>
                    <p>👥 Capacity: <strong>5 Persons</strong></p>
                    <div className="price">Rs. 15,000</div>
                  </div>

                  <div className="card-content">
                    <h3>BLUE BOAT</h3>
                    <p>⏱ Duration: <strong>1 Hour</strong></p>
                    <p>👥 Capacity: <strong>8 Persons</strong></p>
                    <div className="price">Rs. 10,000</div>
                  </div>
                </div>

                <Button
                  mt={3}
                  bg="#39c06aff"
                  color="white"
                  size="lg"
                  borderRadius="md"
                  _hover={{ bg: "#1de46dff", transform: "scale(1.03)" }}
                  _active={{ bg: "#166d34ff" }}
                  onClick={handleProceed}
                >
                  For More Details (WhatsApp)
                </Button>

              </div>

              {/* Jet Ski Card */}
              <div className="pricing-card">
                <img src={jetpakage} alt="Jet Ski" />

                <div className="card-content-row">
                  <div className="card-content-jett">
                    <h3>JET SKI RIDE</h3>
                    <p>⏱ Duration: <strong>15 Minutes</strong></p>
                    <p>👥 Capacity: <strong>2 Persons</strong></p>
                    <div className="price">Rs. 12,000</div>
                  </div>

                  {/* Empty column to keep same layout */}
                  <div className="card-content empty"></div>
                </div>

                <Button
                  mt={3}
                  bg="#39c06aff"
                  color="white"
                  size="lg"
                  borderRadius="md"
                  _hover={{ bg: "#1de46dff", transform: "scale(1.03)" }}
                  _active={{ bg: "#166d34ff" }}
                  onClick={handleProceed}
                >
                  For More Details (WhatsApp)
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr />

      <h1>Keep Your Engines Running at Peak Performance!</h1>
      {/* ===== SECTION 2 : BOAT REPAIR ===== */}
      <div className="services-container">
        {/* Left - Content */}
        <div className="services-content">

          <p>
            At Marine Service Center, we specialize in high-performance OBM engine repairs for boats and jet skis.
             From Yamaha and Suzuki outboard engines to Yamaha jet skis,
              our expert technicians handle everything big or small with precision and care.
          </p>
          <p>
            We don't just fix engines—we diagnose them too. Using advanced scanning technology, 
            we inspect both boat and jet ski engines, identify problems quickly, and provide reliable solutions so you can enjoy safe, 
            smooth rides on the water.
          </p>
          <p>
            Whether it's routine maintenance, high-horsepower tuning, or complex repairs, 
            trust us to keep your watercraft running like new. Ride with confidence, knowing your engine is in expert hands.
          </p>
        </div>

        {/* Right - Video */}
        <div className="services-video">
          <video
            src={serviceVideo}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
