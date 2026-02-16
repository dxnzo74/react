import './Header.css';

function Header() {
  return (
    <header className="header-section">
      <nav className="navbar">
        <img src="/logo.svg" alt="logo" className="nav-logo" />
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <button className="btn-contact">Contact</button>
        </div>
      </nav>

      <div className="hero-text">
        <h1>We are creatives</h1>
        <img src="/images/icon-arrow-down.svg" alt="arrow" className="arrow-icon" />
      </div>

      {/* On utilise l'image en fond via le CSS ou comme ceci pour la contrôler */}
      <img src="/images/desktop/image-header.jpg" alt="" className="header-bg-img" />
    </header>
  );
}

export default Header;