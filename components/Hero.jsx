import React, { useEffect } from "react";
import Typed from "typed.js";
import SocialIcons from "./SocialIcons";
import profilePic from "../assets/mcc.jpg";

const Hero = () => {
  useEffect(() => {
    const typed = new Typed(".input", {
      strings: ["Frontend Developer", "UX Designer", "Web Developer"],
      typeSpeed: 70,
      backSpeed: 55,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="container">
      <div className="hero-pic">
        <img src={profilePic} alt="profile" />
      </div>
      <div className="hero-text">
        <h5>
          Hi I'm <span className="input">Frontend Developer</span>
        </h5>
        <h1>Mc Zaldy Yap</h1>
        <p>
          I am a dedicated and adaptable professional with a diverse background
          in customer service, marketing research, and back-office operations.
          My career began as a Back Office Data Specialist, where I honed my
          skills in lead generation and data scraping. I expanded my expertise
          as a Telephone Interviewer at Dynata, and most recently worked at
          TheResultsCX providing excellent support. I bring strong communication,
          problem-solving, and analytical skills.
        </p>

        <div className="btn-group">
          <a href="/MZY_CV.pdf" className="btn active" target="_blank" rel="noreferrer">Download CV</a>
          <a href="tel:09155152314" className="btn">Contact</a>
        </div>

        <SocialIcons />
      </div>
    </div>
  );
};

export default Hero;
