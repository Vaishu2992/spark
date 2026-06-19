// ...existing code...
import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import "./Wish.css";

function Wish({ name }) {
  // Track window size for full-screen confetti
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
  });

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="wish-container"
      style={{
        maxWidth: 1100,
        margin: "20px auto",
        padding: 18,
        boxSizing: "border-box",
      }}
    >
      <Confetti width={windowSize.width} height={windowSize.height} />

      {/* Row with left image, message, right image */}
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          justifyContent: "center",
          gap: 24,
          width: "100%",
          flexWrap: "wrap",
          padding: 12,
          boxSizing: "border-box",
        }}
      >
        <img
          src="./images/s4.jpeg"
          alt="left-decor"
          style={{
            flex: "0 0 auto",
            width: "min(200px, 18vw)",
            height: "min(200px, 18vw)",
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
            display: "block",
          }}
        />

        <div
          style={{
            flex: "1 1 520px",
            maxWidth: 720,
            minWidth: 280,
            width: "100%",
            textAlign: "center",
            padding: "12px",
            boxSizing: "border-box",
            background: "rgba(255,255,255,0.95)",
            borderRadius: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(20px, 3.6vw, 34px)",
              lineHeight: 1.15,
              textAlign: "center",
            }}
          >
            🎉 Happy Birthday {name}! 🎂
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: "clamp(13px, 2.2vw, 16px)",
              lineHeight: 1.5,
              maxHeight: "40vh",
              overflowY: "auto",
              paddingRight: 6,
              whiteSpace: "pre-wrap",
              textAlign: "left",
            }}
          >
            Happy Birthday to my forever bestie! 🎉 From childhood till now, we’ve shared countless laughs, secrets, and memories that I’ll treasure for life. You’ve been my safe place, my partner in all the madness, and truly one of the most precious people in my world. As you step into this beautiful new chapter with your marriage ahead, I just want you to know that our bond is unshakable. Don’t forget me in all the new adventures, because I’ll always be here — cheering for you, supporting you, and loving you through every stage of life. Wishing you endless happiness, love, and success in this new journey and beyond. Cheers to you, to us, and to many more years of friendship! 💖✨
          </p>
        </div>

        <img
          src="./images/s3.jpeg"
          alt="right-decor"
          style={{
            flex: "0 0 auto",
            width: "min(200px, 18vw)",
            height: "min(200px, 18vw)",
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
            display: "block",
          }}
        />
        <img
          src="./images/s6.jpeg"
          alt="extra-3"
          style={{
            width: "100%",
            maxWidth: 180,
            height: 200,
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
          }}
        />
         <img
          src="./images/s5.jpeg"
          alt="extra-4"
          style={{
            width: "100%",
            maxWidth: 200,
            height: 200,
            objectFit: "cover",
            borderRadius: 12,
            boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
          }}
        />
      </div>

      {/* Balloons and cake side by side */}
      <div className="wish-row" style={{ marginTop: 18, textAlign: "center" }}>
        <div style={{ fontSize: 20 }}> 🕯️ 🎂 🕯️</div>
      </div>
    </div>
  );
}

export default Wish;
// ...existing code...