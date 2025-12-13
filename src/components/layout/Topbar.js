import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Bell, ChevronDown, HelpCircle, LogOut, UserCircle2 } from "lucide-react";

export default function Topbar({ userName }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gray-950 text-gray-100 shadow-md">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-900">
            AT
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Airtrail
            </p>
            <p className="text-sm font-semibold text-white">Control</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <IconButton icon={<Bell className="h-5 w-5" />} label="Alerts" />
          <IconButton
            icon={<HelpCircle className="h-5 w-5" />}
            label="Help center"
          />
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-full bg-gray-900 px-3 py-1.5 text-sm text-gray-100 ring-1 ring-gray-800 transition hover:ring-gray-700"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              <UserCircle2 className="h-6 w-6 text-gray-300" />
              <div className="hidden text-left md:block">
                <p className="text-xs text-gray-400">Signed in</p>
                <p className="text-sm font-semibold text-white">
                  {userName || "User"}
                </p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white py-2 text-sm text-gray-900 shadow-lg ring-1 ring-gray-200">
                <div className="px-4 pb-2 text-xs uppercase tracking-wide text-gray-500">
                  Account
                </div>
                <Link
                  href="/profile"
                  className="flex w-full items-center gap-2 px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  <UserCircle2 className="h-4 w-4" />
                  Profile
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="flex w-full items-center gap-2 px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function IconButton({ icon, label }) {
  return (
    <button
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-200 transition hover:bg-gray-800"
    >
      {icon}
    </button>
  );
}
