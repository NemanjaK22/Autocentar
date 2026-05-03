import React from "react";
import { Link } from "react-router-dom";
import "../header.scss";

const Header = () => {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <Link to="/akcije">Akcija</Link>
          <Link to="/o-nama">O Nama</Link>
        </div>

        <div className="nav-center">🚗</div>

        <div className="nav-right">
          <Link to="/informacije">Informacije</Link>
          <Link to="/ponuda">Ponuda</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;