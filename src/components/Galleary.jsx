import React from "react";

const ImageCard = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "650px",
        border: "2px solid #000000",
        // borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src="/Gallery.PNG"
        alt="gallery"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </div>
  );
};

export default ImageCard;
