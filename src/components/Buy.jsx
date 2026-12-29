import React from "react";

const HowToBuy = () => {
  const steps = [
    {
      number: "1",
      title: "Create a wallet",
      text: "Grab the Robinhood Wallet app or the MetaMask extension and follow the steps to set up your wallet. Guard that seed phrase like a lizard guards its turf.",
    },
    {
      number: "2",
      title: "Get some $ETH",
      text: "Buy or bridge ETH over to the Robinhood Chain. Once it lands in your wallet, you’re ready to scurry.",
    },
    {
      number: "3",
      title: " Swap $ETH for $HOODLIZARD",
      text: "Head to your favourite DEX on the Robinhood Chain, paste the $HOODLIZARD token address into the swap menu and smash confirm.",
    },
    {
      number: "4",
      title: "You are now a $HOODLIZARD holder!",
      text: "Approve the transaction and leave a little ETH in the wallet for gas. Welcome to the alley — you’re one of us now.",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        background: "#000",
        padding: "100px 30px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          color: "#B4FF00",
          fontSize: "60px",
          fontWeight: "900",
          fontFamily: "Poppins, sans-serif",
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        HOW TO BUY?
      </h1>

      <p
        style={{
          color: "lightGrey",
          textAlign: "center",
          fontSize: "22px",
          fontFamily: "Poppins, sans-serif",
          marginBottom: "50px",
        }}
      >
        Here are the steps to buy $HOODLIZARD
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          Color: "#121212",
          gap: "25px",
          height: "400px",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              border: "2px solid #333",
              borderRadius: "20px",
              padding: "30px",
              minHeight: "260px",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = "2px solid #B4FF00";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = "2px solid #333";
            }}
          >
            <h2
              style={{
                color: "#B4FF00",
                fontSize: "65px",
                margin: "0",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {step.number}
            </h2>

            <h3
              style={{
                color: "#fff",
                fontSize: "25px",
                marginTop: "20px",
                marginBottom: "15px",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {step.title}
            </h3>

            <p
              style={{
                color: "#999",
                fontSize: "16px",
                lineHeight: "1.7",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowToBuy;
