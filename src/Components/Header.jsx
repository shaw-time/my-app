import { Link } from "react-router-dom";
import log from "../assets/i/log.png";
import './Header.css'; // Import the CSS for hover effects
import { useContext } from "react";
import { UserInfoContext } from "../Context/UserInfoContext";
import { LinksContext } from "../Context/LinksContextInfo";

function Header() {
  const { userInfo } = useContext(UserInfoContext);
  const { getLinksDetails } = useContext(LinksContext);
const NavLinks = getLinksDetails(userInfo?.userrole || "guest");




  
  // Example NavLinks array (you can fetch this from context or define it here)
  // const NavLinks = [
  //   { linkname: "Home", linkurl: "/" },
  //   { linkname: "About", linkurl: "/about" },
  //   { linkname: "Contact", linkurl: "/contact" },
  //   { linkname: "Services", linkurl: "/service" },
  //   { linkname: "Products", linkurl: "/card" },
  //   { linkname: "Login", linkurl: "/login" },
  // ];

  return (
    <header className="bg-primary shadow py-3">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Logo on the left */}
        <div className="d-flex align-items-center">
          <img 
            src={log} 
            alt="VIXTR INC" 
            style={{ height: "60px", width: "auto" }} 
            className="me-2"
          />
          <h1 className="m-0 fs-4 text-white">VIXTR INC</h1>
        </div>

        {/* Navigation on the right */}
        <nav>
          <ul className="nav">
            {NavLinks.map((link, idx) => (
              <li className="nav-item ms-3" key={idx}>
                <Link className="nav-link fw-bold text-white" to={link.linkurl}>
                  {link.linkname}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-3">
              <span className="nav-link fw-bold text-white">
                {userInfo.userfname + " " + userInfo.userlname}
              </span>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;