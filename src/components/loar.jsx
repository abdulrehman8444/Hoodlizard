import React from "react";

const Lore = () => {
  const pStyle = {
    fontSize: "20px",
    fontFamily: "Poppins, sans-serif",
    lineHeight: "1.8",
    fontWeight: "400",
    marginBottom: "25px",
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#ffffff",
        color: "#000000",
        padding: "60px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "62px",
            marginBottom: "30px",
            fontWeight: "900",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          The Lore.
        </h1>

        <p style={pStyle}>Hoodlizard isn’t some random character.</p>

        <p style={pStyle}>
          He was born into the world of Matt Furie’s “The Night Riders” book — a
          dreamlike midnight adventure filled with frogs, rats, dragons, caves,
          creatures, chaos, and the kind of weird magic that only Furie can
          create.
        </p>

        <p style={pStyle}>Hoodlizard has real character provenance.</p>

        <p style={pStyle}>
          He’s mischievous, unpredictable, and impossible to box in. The wild
          card of the crew. The one who turns a simple ride into a full-blown
          adventure. Wherever Hoodlizard goes, the story gets louder, weirder,
          and harder to ignore.
        </p>

        <p style={pStyle}>
          But underneath the chaos is loyalty. Hoodlizard doesn’t disappear when
          things get dangerous. He rides with the group, faces the unknown, and
          never leaves the crew behind.
        </p>

        <p style={pStyle}>
          That’s the lore. Not a mascot slapped on a chart — a character with a
          world, a vibe, and a story that’s been weird from the jump.
        </p>
      </div>
    </div>
  );
};

export default Lore;
