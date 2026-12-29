import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useMediaQuery } from "@mui/material";

const Navbar = () => {
  const logoRef = useRef(null);
  const [hover, setHover] = useState("");

  const mobile = useMediaQuery("(max-width:900px)");

  useEffect(() => {
    gsap.to(logoRef.current, {
      y: -8,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <nav
      style={{
        width: "100%",
        height: "70px",
        background: "#B4FF00",
        display: "flex",
        alignItems: "center",
        // justifyContent: "space-between",
        padding: mobile ? "0 20px" : "0 60px",
        boxSizing: "border-box",
        borderBottom: "1px solid #222",

        position: "fixed",
        top: "40px",
        left: 0,
        zIndex: 1000,
      }}
    >
      {/* Left Side */}
      <div
        style={{
          display: "flex",
          paddingLeft: mobile ? "0px" : "90px",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <img
          ref={logoRef}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzHANdJC12uNubx3hMmtb4bsTOmEVTiK069lmsHWz9Xj-Fb8nmji1V-zEy&s=10"
          alt="Hoodlizard"
          style={{
            width: mobile ? "45px" : "55px",
            height: mobile ? "45px" : "55px",
            borderRadius: "30%",
            background: "#111",
            padding: "8px",
            boxShadow: "5px 5px 0px #000",
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              color: "#0e0d0d",
              fontFamily: "sans-serif",
              fontSize: mobile ? "18px" : "24px",
              fontWeight: "900",
            }}
          >
            HOODLIZARD
          </h2>

          <p
            style={{
              margin: 0,
              color: "#737373",
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: mobile ? "9px" : "12px",
              letterSpacing: "2px",
              fontWeight: "700",
            }}
          >
            OFFICIAL DROP
          </p>
        </div>
      </div>
      {/* Right Side */}
      <div
        style={{
          display: mobile ? "none" : "flex",
          paddingLeft: "450px",
          alignItems: "center",
          gap: "35px",
          fontFamily: "Space Grotesk",
        }}
      >
        <a
          href="#"
          onMouseEnter={() => setHover("links")}
          onMouseLeave={() => setHover("")}
          style={{
            color: "#000000",
            textDecoration: hover === "links" ? "underline" : "none",
            textDecorationColor: "#000",
            textDecorationThickness: "3px",
            textUnderlineOffset: "20px",
            fontSize: "16px",
            fontWeight: "700",
          }}
        >
          LINKS
        </a>

        <a
          href="#"
          onMouseEnter={() => setHover("gallery")}
          onMouseLeave={() => setHover("")}
          style={{
            color: "#111",
            textDecoration: hover === "gallery" ? "underline" : "none",
            textDecorationColor: "#000",
            textDecorationThickness: "3px",
            textUnderlineOffset: "20px",
            fontSize: "16px",
            fontWeight: "700",
          }}
        >
          GALLERY
        </a>

        <a
          href="#"
          onMouseEnter={() => setHover("Lore")}
          onMouseLeave={() => setHover("")}
          style={{
            color: "#111",
            textDecoration: hover === "Lore" ? "underline" : "none",
            textDecorationColor: "#000",
            textDecorationThickness: "3px",
            textUnderlineOffset: "20px",
            fontSize: "16px",
            fontWeight: "700",
          }}
        >
          LORE
        </a>

        <a
          href="#"
          onMouseEnter={() => setHover("Buy")}
          onMouseLeave={() => setHover("")}
          style={{
            color: "#111",
            textDecoration: hover === "Buy" ? "underline" : "none",
            textDecorationColor: "#000",
            textDecorationThickness: "3px",
            textUnderlineOffset: "20px",
            fontSize: "16px",
            fontWeight: "700",
          }}
        >
          HOW TO BUY
        </a>

        <button
          style={{
            padding: "14px 28px",
            border: "none",
            borderRadius: "5px",
            background: "#111",
            color: "#B4FF00",
            fontWeight: "700",
            fontSize: "15px",
            cursor: "pointer",
            fontFamily: '"Space Grotesk", sans-serif',
            boxShadow: "5px 5px 0px #000",
          }}
        >
          BUY $HOODLIZARD
        </button>
      </div>

      {/* Mobile Menu Button */}
      {mobile && (
        <button
          style={{
            background: "#111",
            color: "#B4FF00",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            fontWeight: "800",
            cursor: "pointer",
            boxShadow: "4px 4px 0px #000",
          }}
        >
          MENU
        </button>
      )}
    </nav>
  );
};

export default Navbar;
