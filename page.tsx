"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./splash.css";

export default function Page() {
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Show splash for 5 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
      router.push("/register");  // Redirect after splash
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="wrapper">
      {showSplash ? (
        <div className="splash-box">

          {/* Hand Icon */}
          <div className="icon-wrap">
            <svg width="70" height="70" viewBox="0 0 24 24" fill="white">
              <path d="M12 2c1.1 0 2 .9 2 2v7h1V4a2 2 0 1 1 4 0v10c0 2.8-2.2 5-5 5h-3c-2.8 0-5-2.2-5-5V7a2 2 0 1 1 4 0v2h1V4c0-1.1.9-2 2-2z" />
            </svg>
          </div>

          {/* Welcome Text */}
          <h1 className="title">Hello Jibran</h1>

          {/* Red Dot */}
          <div className="red-dot"></div>

          {/* Tagline */}
          <p className="tagline">Welcome back 👋</p>

          {/* Dotted Loading Bar */}
          <div className="dot-loader">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>

        </div>
      ) : null}
    </div>
  );
}
