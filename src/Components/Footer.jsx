function Footer() {
  return (
    <footer className="bg-primary text-white py-4 mt-auto">
      <div className="container text-center">

        {/* Social Icons */}
        <div className="mb-2">
          <a href="https://facebook.com" className="text-dark mx-2">
            <i className="bi bi-facebook fs-5"></i>
          </a>
          <a href="https://instagram.com" className="text-dark mx-2">
            <i className="bi bi-instagram fs-5"></i>
          </a>
          <a href="https://twitter.com" className="text-dark mx-2">
            <i className="bi bi-twitter fs-5"></i>
          </a>
          <a href="mailto:example@email.com" className="text-dark mx-2">
            <i className="bi bi-envelope-fill fs-5"></i>
          </a>
        </div>

        <p className="mb-0">&copy;{new Date().getFullYear()} vixtr</p>
      </div>
    </footer>
  );
}

export default Footer;
