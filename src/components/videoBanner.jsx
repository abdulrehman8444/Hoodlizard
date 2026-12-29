const HoodLizardVideo = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "840px",
        background: "#111",
        padding: "8px",
        borderRadius: "2px",
        boxShadow: "5px 5px 0px #000",
        overflow: "hidden",
        paddingTop: "147px",
      }}
    >
      <iframe
        width="100%"
        height="100%"
        src="https://www.youtube.com/embed/9wEiWZkhC4E?autoplay=1&mute=1&loop=1&playlist=9wEiWZkhC4E"
        title="HoodLizard Video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={{
          border: "none",
          // borderRadius: "3px",
        }}
      ></iframe>
    </div>
  );
};

export default HoodLizardVideo;
