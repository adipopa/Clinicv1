'use client'; // <--- This magic line fixes the error!

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export default function Sidebar() {
  const pathname = usePathname();

  // Helper function to check if a link is active
  const isActive = (path: string) => pathname === path;

  return (
    <aside className="sidebar w-64 h-full flex flex-col z-20 border-r border-slate-200 bg-white/70 backdrop-blur-xl">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
            CF
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            ClinicFlow
          </h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-10">
        <SidebarItem
          href="/"
          active={isActive('/')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>}
          label="Dashboard"
        />
        <SidebarItem
          href="/appointments"
          active={isActive('/appointments')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>}
          label="Appointments"
        />
        <SidebarItem
          href="/patients"
          active={isActive('/patients')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>}
          label="Patients"
        />

        {/* Divider */}
        <div className="h-px bg-slate-200 my-4 mx-4"></div>

        <SidebarItem
          href="/services"
          active={isActive('/services')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>}
          label="Services"
        />
        <SidebarItem
          href="/staff"
          active={isActive('/staff')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>}
          label="Staff"
        />
        <SidebarItem
          href="/schedule"
          active={isActive('/schedule')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>}
          label="Schedule"
        />

        {/* Divider */}
        <div className="h-px bg-slate-200 my-4 mx-4"></div>

        <SidebarItem
          href="/settings"
          active={isActive('/settings')}
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>}
          label="Settings"
        />
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-2xl border border-slate-200">
          <Image
            src="https://i.pravatar.cc/100?u=doc1"
            width={40}
            height={40}
            className="rounded-xl"
            alt="Avatar"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">
              Dr. Julian S.
            </p>
            <p className="text-[10px] text-slate-500 truncate">
              Clinical Director
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// A small sub-component for the links to keep the code clean
function SidebarItem({ href, active, icon, label }: { href: string; active: boolean; icon: ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all relative ${
        active
          ? 'text-indigo-600 bg-indigo-50/50'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {active && (
        <div className="absolute left-0 top-[20%] h-[60%] w-1 bg-indigo-600 rounded-r-md" />
      )}
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        {icon}
      </svg>
      {label}
    </Link>
  );
}
