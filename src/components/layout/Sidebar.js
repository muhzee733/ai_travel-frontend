import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/router";
import * as Icons from "lucide-react";
import { hasAnyPermission } from "@/hooks/useDashboardConfig";

function getIconComponent(name) {
  if (!name) return Icons.Circle;
  return Icons[name] || Icons.Circle;
}

function renderIcon(name) {
  const Comp = getIconComponent(name);
  return <Comp className="h-5 w-5" />;
}

function MenuNode({ item, depth = 0, permissions, activePath }) {
  const paddingClass = depth === 0 ? "px-3" : `pl-${Math.min(12 + depth * 4, 24)} pr-3`;
  const isActive = activePath === item.path;
  const iconName = item.icon;

  if (!hasAnyPermission(permissions, item.permission)) return null;

  return (
    <div className="space-y-1">
      <Link
        href={item.path}
        title={item.label}
        className={`group flex items-center gap-3 rounded-lg ${paddingClass} py-2 text-sm font-medium transition ${
          isActive
          ? "bg-white text-gray-900 shadow-sm"
          : "text-gray-700 hover:bg-white hover:text-gray-900"
        }`}
      >
        <span className={`h-5 w-5 ${isActive ? "text-gray-900" : "text-gray-500"}`}>
          {renderIcon(iconName)}
        </span>
        <span className="truncate">{item.label}</span>
      </Link>
      {item.children?.length > 0 && (
        <div className="space-y-1">
          {item.children.map((child) => (
            <MenuNode
              key={child.id || child.key || child.path}
              item={child}
              depth={depth + 1}
              permissions={permissions}
              activePath={activePath}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ menu_tree = [], menu = [], permissions = [] }) {
  const router = useRouter();
  const sidebarWidth = 280;
  const baseItems = menu_tree?.length ? menu_tree : menu;

  const items = useMemo(() => {
    return (baseItems || []).map((item) => {
      if (item.key === "settings") {
        const children = [
          {
            key: "roles",
            label: "Roles",
            path: "/settings/roles",
            permission: "rbac.manage_roles",
            icon: "Shield",
          },
          {
            key: "permissions",
            label: "Permissions",
            path: "/settings/permissions",
            permission: "rbac.manage_roles",
            icon: "Shield",
          },
          {
            key: "users",
            label: "Users",
            path: "/settings/users",
            permission: "rbac.manage_roles",
            icon: "Users",
          },
        ].filter((child) => hasAnyPermission(permissions, child.permission));
        return { ...item, children };
      }
      return item;
    });
  }, [baseItems, permissions]);

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 bg-gray-100 md:static"
      style={{ width: sidebarWidth, height: "calc(100vh - 4rem)" }}
    >
      <div
        className="relative flex h-full flex-col border-r border-gray-200 bg-gray-100 shadow-sm"
        style={{ width: sidebarWidth }}
      >
        <nav className="flex-1 space-y-1 px-3 pb-3 pt-5">
          {items.map((item) => (
            <MenuNode
              key={item.id || item.key || item.path}
              item={item}
              depth={0}
              permissions={permissions}
              activePath={router.pathname}
            />
          ))}
          {items.length === 0 && (
            <p className="text-sm text-gray-500">No menu items available.</p>
          )}
       </nav>
     </div>
   </aside>
 );
}
