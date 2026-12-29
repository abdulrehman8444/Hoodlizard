const BlackStrip = () => {
  return (
    <div
      style={{
        width: "100%",
        Padding: "6px 24px",
        backgroundColor: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
      }}
    >
      <p
        style={{
          color: "#B4FF00",
          fontSize: "16px",
          fontFamily: "monospace",
          fontWeight: "500",
          margin: 0,
          padding: "8px",
          letterSpacing: "0.5px",
          gap: "1px",
        }}
      >
        STREET LIZARD · FROM THE GUTTER TO THE JUNGLE · $HOODLIZARD
      </p>
    </div>
  );
};

export default BlackStrip;
