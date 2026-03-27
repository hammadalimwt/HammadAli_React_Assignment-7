import React from "react";

const Sidebar = () => {
  const navItems = [
    { name: "Dashboard", icon: "📊", href: "#" },
    { name: "Projects", icon: "📁", href: "#" },
    { name: "Analytics", icon: "📈", href: "#" },
    { name: "Settings", icon: "⚙️", href: "#" },
    { name: "Profile", icon: "👤", href: "#" },
  ];

  return (
    <aside className="bg-gray-900 text-white w-64 p-4 flex-shrink-0">
      <div className="text-2xl font-bold mb-8">MyApp</div>
      <nav>
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;