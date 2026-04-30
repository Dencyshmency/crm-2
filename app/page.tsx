"use client";

import DarkVeil from "@/components/Effects/DarkVeil";
import Login from "@/components/elements/Login";

import BorderGlow from "@/components/Effects/BorderGlow";
export default function Home() {
  return (
    <div className="hero">
      <div style={{ width: "100%", height: "100vh", position: "relative" }}>
        <DarkVeil
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={0.5}
          scanlineFrequency={0}
          warpAmount={0}
        />
      </div>
      <div className="form-wrapper-login">
        <BorderGlow
          edgeSensitivity={30}
          glowColor="40 80 80"
          backgroundColor="#120F17"
          borderRadius={28}
          glowRadius={40}
          glowIntensity={1}
          coneSpread={25}
          animated={false}
          colors={["#c084fc", "#f472b6", "#38bdf8"]}
        >
          <div className="login-form-wrapper-content">
            <Login />
          </div>
        </BorderGlow>
      </div>
    </div>
  );
}
