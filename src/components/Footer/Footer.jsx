import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <img src="/logo.svg" alt="logo" className="footer-logo" />
      
      <div className="footer-links">
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Projects</a>
      </div>

      <div className="social-icons">
        <img src="/images/icon-facebook.svg" alt="facebook" />
        <img src="/images/icon-instagram.svg" alt="instagram" />
        <img src="/images/icon-twitter.svg" alt="twitter" />
        <img src="/images/icon-pinterest.svg" alt="pinterest" />
      </div>
    </footer>
  );
}

export default Footer;