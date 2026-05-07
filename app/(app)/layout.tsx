"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home" },
  { href: "/social-share", icon: Share2Icon, label: "Social Share" },
  { href: "/video-upload", icon: UploadIcon, label: "Upload Video" },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-slate-950 text-slate-100">
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="drawer-content flex flex-col">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
          <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="sidebar-drawer"
                className="btn btn-square btn-ghost drawer-button"
              >
                <MenuIcon className="w-5 h-5" />
              </label>
            </div>
            <div className="flex-1">
              <button
                type="button"
                onClick={handleLogoClick}
                className="btn btn-ghost normal-case text-xl font-semibold tracking-tight text-white"
              >
                AI Media Suite
              </button>
            </div>
            <div className="flex-none flex items-center space-x-3">
              {user && (
                <>
                  <div className="avatar">
                    <div className="w-9 h-9 rounded-full ring ring-sky-400/30 ring-offset-base-100 ring-offset-2">
                      <Image
                        src={user.imageUrl}
                        alt={user.username || user.emailAddresses[0].emailAddress}
                        width={36}
                        height={36}
                      />
                    </div>
                  </div>
                  <span className="max-w-[12rem] truncate text-sm text-slate-300">
                    {user.username || user.emailAddresses[0].emailAddress}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="btn btn-ghost btn-circle"
                    aria-label="Sign out"
                  >
                    <LogOutIcon className="h-5 w-5 text-slate-200" />
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-grow">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10">
              {children}
            </div>
          </div>
        </main>
      </div>

      <div className="drawer-side">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        <aside className="bg-slate-900/95 border-r border-white/10 w-72 h-full flex flex-col">
          <div className="flex items-center justify-center py-5">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-800 px-4 py-3 shadow-lg shadow-slate-950/30">
              <ImageIcon className="w-7 h-7 text-sky-400" />
              <span className="text-lg font-semibold text-white">AI SaaS</span>
            </div>
          </div>
          <ul className="flex flex-col gap-2 p-4 w-full text-slate-300 flex-grow">
            {sidebarItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-medium transition-all duration-200 ${
                    pathname === item.href
                      ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20 scale-[1.02]"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className={`w-5 h-5 ${pathname === item.href ? "text-slate-950" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          {user && (
            <div className="p-4">
              <button
                onClick={handleSignOut}
                className="btn btn-outline btn-primary w-full"
              >
                <LogOutIcon className="mr-2 h-5 w-5" />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
