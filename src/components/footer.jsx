import React from "react";
import { X, Send, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const iconStyle = {
    width: "65px",
    height: "65px",
    border: "2px solid #3b3b3b",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  };

  const hoverEnter = (e) => {
    e.currentTarget.style.border = "2px solid #B4FF00";
    e.currentTarget.style.color = "#B4FF00";
  };

  const hoverLeave = (e) => {
    e.currentTarget.style.border = "2px solid #3b3b3b";
    e.currentTarget.style.color = "#fff";
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#000",
        padding: "80px 60px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "70px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Image */}
        <div
          style={{
            width: "430px",
            height: "430px", // apni image ki height yahan change kar lena
            border: "3px solid #B4FF00",
            borderRadius: "25px",
            overflow: "hidden",
            boxShadow: "5px 5px 0px #B4FF00",
            flexShrink: 0,
          }}
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzHANdJC12uNubx3hMmtb4bsTOmEVTiK069lmsHWz9Xj-Fb8nmji1V-zEy&s=10"
            alt="Hoodlizard"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* Right Side */}
        <div
          style={{
            width: "600px",
            display: "flex",
            flexDirection: "column",
            gap: "25px",
          }}
        >
          <div>
            <h1
              style={{
                color: "#B4FF00",
                fontSize: "72px",
                margin: 0,
                fontWeight: "900",
                fontFamily: "sans-serif",
                lineHeight: "1",
              }}
            >
              SOCIAL
            </h1>

            <p
              style={{
                color: "#FFFFFF",
                fontSize: "22px",
                marginTop: "15px",
                marginBottom: "0",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Join the pack
            </p>
          </div>

          {/* Icons */}
          <div
            style={{
              display: "flex",
              gap: "20px",
            }}
          >
            <div
              style={iconStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
            >
              <X size={30} />
            </div>

            <div
              style={iconStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
            >
              <Send size={28} />
            </div>

            <div
              style={iconStyle}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
            >
              <ArrowUpRight size={30} />
            </div>
          </div>
          {/* Disclaimer */}
          <p
            style={{
              color: "#9B9B9B",
              fontSize: "15px",
              lineHeight: "1.8",
              fontFamily: "Poppins, sans-serif",
              margin: 0,
              maxWidth: "580px",
            }}
          >
            $HOODLIZARD is a memecoin with no intrinsic value and no expectation
            of financial return. It exists for entertainment purposes only. Not
            affiliated with, endorsed by, or connected to Robinhood Markets,
            Inc. Always do your own research.
          </p>

          {/* Copyright */}
          <h3
            style={{
              color: "#B4FF00",
              fontSize: "20px",
              fontFamily: "Poppins, sans-serif",
              fontWeight: "700",
              margin: 0,
            }}
          >
            © 2026 Hoodlizard. All lizards reserved.
          </h3>

          {/* Designer */}
          <p
            style={{
              color: "#FFFFFF",
              fontSize: "14px",
              letterSpacing: "2px",
              fontFamily: "Poppins, sans-serif",
              margin: 0,
            }}
          >
            DESIGNED BY TOUSEEF WAHEED
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
