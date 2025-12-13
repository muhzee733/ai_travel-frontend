import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useMemo, useEffect } from "react";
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

function isItemActive(item, activePath) {
  if (!item?.path || !activePath) return false;
  return activePath === item.path || activePath.startsWith(`${item.path}/`);
}

function hasActiveDescendant(item, activePath) {
  if (!item?.children?.length) return false;
  return item.children.some(
    (child) => isItemActive(child, activePath) || hasActiveDescendant(child, activePath)
  );
}

function MenuNode({ item, depth = 0, permissions, activePath, isParentOpen = true, allowAll = false }) {
  const paddingLeft = depth === 0 ? 12 : 18 + Math.min(depth - 1, 3) * 10;
  const isActive = isItemActive(item, activePath);
  const iconName = item.icon;
  const childIsActive = hasActiveDescendant(item, activePath);
  const [open, setOpen] = useState(depth === 0 || childIsActive);

  useEffect(() => {
    if (childIsActive) {
      setOpen(true);
    }
  }, [childIsActive]);

  if (!allowAll && !hasAnyPermission(permissions, item.permission)) return null;
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const shouldShowChildren = hasChildren && open && isParentOpen;

  return (
    <div className="space-y-1">
      <div
        className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
          isActive
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-700 hover:bg-white hover:text-gray-900"
        }`}
        style={{ paddingLeft }}
      >
        {item.url ? (
          <a
            href={item.url}
            title={item.label}
            className="flex flex-1 items-center gap-3"
            target="_blank"
            rel="noreferrer"
          >
            <span className={`h-5 w-5 ${isActive ? "text-gray-900" : "text-gray-500"}`}>
              {renderIcon(iconName)}
            </span>
            <span className="truncate">{item.label}</span>
          </a>
        ) : (
          <Link
            href={item.path || "#"}
            title={item.label}
            className="flex flex-1 items-center gap-3"
          >
            <span className={`h-5 w-5 ${isActive ? "text-gray-900" : "text-gray-500"}`}>
              {renderIcon(iconName)}
            </span>
            <span className="truncate">{item.label}</span>
          </Link>
        )}
        {hasChildren && (
          <button
            type="button"
            onClick={() => setOpen((s) => !s)}
            className="ml-2 text-gray-500 transition hover:text-gray-800"
            aria-label={open ? "Collapse submenu" : "Expand submenu"}
          >
            {open ? <Icons.ChevronUp className="h-4 w-4" /> : <Icons.ChevronDown className="h-4 w-4" />}
          </button>
        )}
      </div>
      {shouldShowChildren && (
        <div className="relative space-y-1 pl-4">
          <span className="absolute left-2 top-0 bottom-0 w-px bg-gray-200" aria-hidden />
          {item.children.map((child) => (
            <div key={child.id || child.key || child.path} className="relative">
              <span className="absolute left-2 top-4 h-px w-3 bg-gray-200" aria-hidden />
              <MenuNode
              item={child}
              depth={depth + 1}
              permissions={permissions}
              activePath={activePath}
              isParentOpen={open}
              allowAll={allowAll}
            />
          </div>
        ))}
      </div>
    )}
    </div>
  );
}

export default function Sidebar({ menu_tree = [], menu = [], permissions = [] }) {
  const router = useRouter();
  const sidebarWidth = 280;
  const baseItems = menu?.length ? menu : menu_tree;
  const allowAll = (permissions || []).length === 0;
  const items = useMemo(
    () =>
      (Array.isArray(baseItems) ? baseItems : []).filter(
        (item) => item.key !== "rbac" && item.label !== "RBAC"
      ),
    [baseItems]
  );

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
              allowAll={allowAll}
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
