import React, { useState } from "react";
import "./Sidebar.css";

const Sidebar = ({ sidebarOpen }) => {
  const [openSections, setOpenSections] = useState({
    first: false,
    third: false,
    quick: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
      <div className="sidebar-inner">
        <div className="fw-bold mb-3 home-title">Home</div>
        <div className="fw-bold mb-2">Search</div>

        <div className="nav-section">
          <div
            className="fw-bold nav-title"
            onClick={() => toggleSection("first")}
          >
            First Navigation
            <i
              className={`bi ms-2 ${
                openSections.first ? "bi-chevron-down" : "bi-chevron-right"
              }`}
            ></i>
          </div>
          <ul
            className={`submenu scrollable ${
              openSections.first ? "open" : ""
            } list-unstyled ms-3`}
          >
            <li>Submenu two</li>
            <li>Submenu three</li>
            <li>Submenu four</li>
            <li>Submenu five</li>
            <li>Submenu six</li>
            <li>Submenu seven</li>
            <li>Submenu eight</li>
          </ul>
        </div>

        <div className="fw-bold mt-4">Second Navigation</div>

        <div className="nav-section mt-4">
          <div
            className="fw-bold nav-title"
            onClick={() => toggleSection("third")}
          >
            Third Navigation
            <i
              className={`bi ms-2 ${
                openSections.third ? "bi-chevron-down" : "bi-chevron-right"
              }`}
            ></i>
          </div>
          <ul
            className={`submenu ${
              openSections.third ? "open" : ""
            } list-unstyled ms-3`}
          >
            <li>Bookmarks</li>
            <li>Research Briefs</li>
            <li>Surveys</li>
          </ul>
        </div>

        <div className="fw-bold mt-4">Fourth Navigation</div>
        <div className="fw-bold mt-4">Fifth Navigation</div>

        <div className="nav-section mt-4">
          <div
            className="fw-bold nav-title"
            onClick={() => toggleSection("quick")}
          >
            Quick Links
            <i
              className={`bi ms-2 ${
                openSections.quick ? "bi-chevron-down" : "bi-chevron-right"
              }`}
            ></i>
          </div>
          <ul
            className={`submenu scrollable ${
              openSections.quick ? "open" : ""
            } list-unstyled ms-3`}
          >
            <li>Link One</li>
            <li>Link Two</li>
            <li>Link Three</li>
            <li>Link Four</li>
            <li>Link Five</li>
            <li>Link Six</li>
            <li>Link Seven</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
