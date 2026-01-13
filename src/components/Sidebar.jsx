import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaCarSide,
  FaClipboardList,
  FaImages,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
  FaBars,
  FaTools,
  FaChevronDown,
  FaChevronUp,
  FaTags,
  FaGasPump,
  FaListAlt,
  FaCogs
} from 'react-icons/fa';
import '../assets/sidebar.css';

const Sidebar = ({ isCollapsed, onToggleCollapse, isMobile }) => {
  const location = useLocation();
  const [openServices, setOpenServices] = useState(false);

  const toggleServices = () => setOpenServices(!openServices);

  const menuItems = [
    { path: '/admin/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/staff', icon: <FaUserTie />, label: 'Staff' },
    { path: '/admin/vehicles', icon: <FaCarSide />, label: 'Vehicles' },
    { path: '/admin/bookings', icon: <FaClipboardList />, label: 'Bookings' },
    { path: '/admin/banners', icon: <FaImages />, label: 'Banners' },
    { path: '/admin/notifications', icon: <FaBell />, label: 'Notifications' },
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
    { path: '/admin/maintainace', icon: <FaCogs />, label: 'Maintenance' }
  ];

  const servicesSubmenu = [
    { label: "Car Brands", path: "/admin/services/brand", icon: <FaTags /> },
    { label: "Car Names", path: "/admin/services/carnames", icon: <FaCarSide /> },
    { label: "Services", path: "/admin/services/services", icon: <FaTools /> },
    { label: "Create Service Plans", path: "/admin/services/createserviceplan", icon: <FaGasPump /> },
    { label: "Service Plans", path: "/admin/services/serviceplans", icon: <FaListAlt /> },    
    // { label: "All Car Variants", path: "/admin/services/all-variants", icon: <FaListAlt /> },
  ];


  return (
    <div
      className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobile ? 'mobile' : ''}`}
      style={{
        transform: isMobile ? (isCollapsed ? 'translateX(-100%)' : 'translateX(0)') : 'none'
      }}
    >
      <div className="sidebar-header">
        {!isCollapsed && <h3 className="logo">CarRental</h3>}

        <button
          className="toggle-btn"
          onClick={() => onToggleCollapse(!isCollapsed)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
      </div>

      {isMobile && (
        <button className="mobile-toggle-btn" onClick={() => onToggleCollapse(!isCollapsed)}>
          <FaBars />
        </button>
      )}

      <ul className="sidebar-menu">

        {/* Existing Menu Items */}
        {menuItems.map((item) => (
          <li key={item.label}>
            <Link
              to={item.path}
              className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="menu-icon">{item.icon}</span>
              {!isCollapsed && <span className="menu-text">{item.label}</span>}
              {isCollapsed && <span className="tooltip">{item.label}</span>}
            </Link>
          </li>
        ))}

        {/* ================================
            SERVICES DROPDOWN MENU
        ================================= */}
        <li>
          <div
            className={`menu-item ${openServices ? 'active' : ''}`}
            onClick={toggleServices}
            style={{ cursor: 'pointer' }}
          >
            <span className="menu-icon"><FaTools /></span>

            {!isCollapsed && (
              <>
                <span className="menu-text">Services</span>
                <span className="dropdown-arrow">
                  {openServices ? <FaChevronUp /> : <FaChevronDown />}
                </span>
              </>
            )}

            {isCollapsed && <span className="tooltip">Services</span>}
          </div>

          {/* Submenu */}
          {!isCollapsed && openServices && (
            <ul className="submenu">
              {servicesSubmenu.map((sub) => (
                <li key={sub.label}>
                  <Link
                    to={sub.path}
                    className={`submenu-item ${location.pathname === sub.path ? 'active' : ''}`}
                  >
                    <span className="submenu-icon">{sub.icon}</span>
                    <span className="submenu-text">{sub.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

          )}
        </li>

        {/* Logout */}
        <li>
          <div
            className="menu-item logout-item"
            onClick={() => {
              sessionStorage.removeItem('adminUser');
              window.location.href = '/';
            }}
            style={{ cursor: 'pointer' }}
          >
            <span className="menu-icon"><FaSignOutAlt /></span>
            {!isCollapsed && <span className="menu-text">Logout</span>}
            {isCollapsed && <span className="tooltip">Logout</span>}
          </div>
        </li>

      </ul>
    </div>
  );
};

Sidebar.propTypes = {
  isCollapsed: PropTypes.bool.isRequired,
  onToggleCollapse: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired
};

export default Sidebar;
