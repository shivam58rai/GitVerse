import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaCodeBranch,
  FaBell,
  FaUser,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard"> <FaHome /> Dashboard </NavLink>

      <NavLink to="/repositories">
        <FaCodeBranch /> Repositories
      </NavLink>

      <NavLink to="/notifications">
        <FaBell /> Notifications
      </NavLink>

      <NavLink to="/profile">
        <FaUser /> Profile
      </NavLink>

      <NavLink to="/settings">
        <FaCog /> Settings
      </NavLink>
    </aside>
  );
}

export default Sidebar;