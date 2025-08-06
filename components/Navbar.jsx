import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleNav = () => setOpen(!open);

  return (
    <nav>
      <div className={`togglebtn ${open ? "click" : ""}`} onClick={toggleNav}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={`navlinks ${open ? "open" : ""}`}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Portfolio</a></li>
        <li>
          <a
          href="/MZY_CV.pdf"
          className="btn active"
          download="Mc_Zaldy_Yap_CV.pdf"
          rel="noopener noreferrer"
          >
  Download CV
</a>
        </li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
