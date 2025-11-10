import { Link, useLocation } from "react-router-dom";
import { Home, Users, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Trang chủ",
    icon: Home,
    path: "/",
  },
  {
    title: "Quản lý khách hàng",
    icon: Users,
    path: "/customers",
  },
  {
    title: "Báo cáo",
    icon: BarChart3,
    path: "/reports",
  },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed left-0 top-0 shadow-sm">
      <div className="p-6">
        <h1 className="text-2xl font-bold" style={{ color: "var(--primary)" }}>
          CRM System
        </h1>
        <p className="text-sm text-gray-500 mt-1">Quản lý khách hàng</p>
      </div>

      <nav className="px-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path ||
            (item.path === "/customers" && location.pathname.startsWith("/customers"));

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn("sidebar-link", isActive && "active")}
            >
              <Icon className="h-5 w-5" />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
