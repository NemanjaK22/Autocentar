import React from "react";
import "../footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span>Pravna obaveštenja</span>
        <span>Politika privatnosti</span>
        <span>Kolačići</span>
        <span>Opšti podaci o kompaniji</span>
        <span>© CarAuto-Srbija</span>
      </div>
    </footer>
  );
};

export default Footer;