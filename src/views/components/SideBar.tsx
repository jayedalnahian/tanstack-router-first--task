import { Link } from "@tanstack/react-router";
import "../../styles/sidebar.css";
import { FaBoxArchive, FaInbox } from "react-icons/fa6";

const SideBar = () => {
  return (
    <div className="space-y-4 text-xl sidebar">
      <Link
        to="/inbox"
        className="[&.active]:text-blue-400 hover:underline Archive "
      >
        <button className="sidebar-btn sidebar-btn-text">
          <span className="sidebar-btn-logo">
            <FaInbox />
            <span>Inbox</span>
          </span>
          <span>8</span>
        </button>
      </Link>
      <Link
        to="/archive"
        className="[&.active]:text-blue-400 hover:underline Archive "
      >
        <button className="sidebar-btn sidebar-btn-text">
          <span className="sidebar-btn-logo">
            <FaBoxArchive />
            <span>Archive</span>
          </span>
          <span>12</span>
        </button>
      </Link>
    </div>
  );
};

export default SideBar;
