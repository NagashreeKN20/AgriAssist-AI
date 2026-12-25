
import {
  LayoutDashboard,
  Sprout,
  Leaf,
  Droplets,
  CloudSun,
  Settings
} from "lucide-react";

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Crop Recommendation", icon: Sprout },
    { name: "Plant Health", icon: Leaf },
    { name: "Smart Irrigation", icon: Droplets },
    { name: "Weather", icon: CloudSun },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <Sprout size={30} />
        <h2>AgriAssist AI</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Settings size={19} />
        <span>Settings</span>
      </div>
    </aside>
  );
};

export default Sidebar;
