import React from "react";

const HOODLIZ = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "800px",
        border: "2px solid #000000",
        // borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src="/h2.png"
        alt="HOODLIZ ON ROBINHOOD"
        style={{
          width: "120%", // Image aur wide hogi
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          marginLeft: "-10%", // Center me rakhne ke liye
        }}
      />
    </div>
  );
};

export default HOODLIZ;
