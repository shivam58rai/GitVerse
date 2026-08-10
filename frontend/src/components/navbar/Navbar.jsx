import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <h2 className="logo">GitVerse</h2>

      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search repositories..."
        />
      </div>

      <div className="nav-actions">
        <FaBell className="nav-icon" />
        <FaUserCircle className="nav-icon" />
      </div>
    </header>
  );
}

export default Navbar;