const HoodText = () => {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "350px",
        background: "#000000",
        paddingBottom: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        boxSizing: "border-box",
      }}
    >
      {/* Top Green Line */}
      <div
        style={{
          width: "100%",
          height: "4px",
          background: "#B4FF00",
        }}
      ></div>

      {/* Main Text */}
      <h2
        style={{
          color: "#B4FF00",
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "45px",
          fontWeight: "900",
          letterSpacing: "2px",
          textAlign: "center",
          margin: 0,
        }}
      >
        $HOODLIZARD ★ IT ALL CONNECTS ★ VERY SUS ★ CONFIRMED ★
      </h2>

      <div
        style={{
          width: "100%",
          height: "2px",
          background: "#d0ff63",
        }}
      ></div>

      {/* Official Links */}
      <h3
        style={{
          color: "#B4FF00",
          fontSize: "12px",
          fontWeight: "900",
          margin: "20px 0 0",
          letterSpacing: "3px",
        }}
      >
        OFFICIAL LINKS
      </h3>

      {/* Plug In */}
      <p
        style={{
          color: "#ddd",
          fontSize: "48px",
          fontWeight: "700",
          fontFamily: "emoji",
          margin: 0,
          letterSpacing: "2px",
        }}
      >
        PLUG IN
      </p>

      {/* Search Bar */}
      <div
        style={{
          width: "1000px",
          height: "85px",
          display: "flex",
          alignItems: "center",
          background: "#111",
          border: "4px solid #060606",

          boxShadow: "5px 5px 0px #B4FF00",
          borderRadius: "49px",
          overflow: "hidden",
        }}
      >
        <input
          type="text"
          value="THIS WEBSITE HAS BEEN CREATED BY TOUSEEF UR REHMAN WAHEED "
          readOnly
          style={{
            flex: 1,
            height: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#343c20",
            backgroundColor: "#B4FF00",
            paddingLeft: "20px",
            fontSize: "18px",
            fontWeight: "800",
            letterSpacing: "2px",
          }}
        />

        {/* Copy Button */}
        <button
          style={{
            height: "100%",
            width: "80px",
            background: "#B4FF00",
            color: "#000000",
            borderRadius: "0%",
            border: "2px solid #B4FF00",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          COPY
        </button>
      </div>
      {/* 3 Green Boxes */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "40px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {["INSTAGRAM", "TELEGRAM", "DEXSCREENER"].map((item) => (
          <div
            key={item}
            style={{
              width: "250px",
              height: "80px",
              background: "#000",
              color: "#B4FF00",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "22px",
              fontWeight: "900",
              letterSpacing: "2px",
              cursor: "pointer",
              transition: "0.3s",
              border: "3px solid #B4FF00",
              borderRadius: "20px",
              boxShadow: "5px 5px 0px #B4FF00",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#B4FF00";
              e.currentTarget.style.color = "#000";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#000";
              e.currentTarget.style.color = "#B4FF00";
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HoodText;
