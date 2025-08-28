/* eslint-disable jsx-a11y/anchor-is-valid */

const Navbar = ({ activeTab, onTabChange, onLogout }) => {
  return (
    <nav>
      <ul>
        <li>
          <a href="#" className="Company">
            <span className="nav-item">Ghana Audit Service</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => onTabChange("dashboard")}
          >
            <span className="nav-item">Dashboard</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            className={activeTab === "search" ? "active" : ""}
            onClick={() => onTabChange("search")}
          >
            <span className="nav-item">Search</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            className={activeTab === "newForm" ? "active" : ""}
            onClick={() => onTabChange("newForm")}
          >
            <span className="nav-item">New FORM</span>
          </a>
        </li>
        <li>
          <a
            href="#"
            className="logout"
            onClick={(e) => {
              e.preventDefault();
              onLogout();
            }}
          >
            <span className="nav-item">LOGOUT</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
