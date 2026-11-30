'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'RBAC Config', href: '/rbac-config' },
  { label: 'Finance & Payroll', href: '/finance-payroll' },
  { label: 'HR & Careers', href: '/hr-careers' },
  { label: 'Manpower', href: '/manpower' },
  { label: 'Notices & Ads', href: '/notices-ads' },
  { label: 'Reports & Integrations', href: '/reports-integrations' },
] as const;

export function AdminSidebarShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="w-64 shrink-0 border-r border-slate-200 bg-slate-900 text-slate-100 flex flex-col">
        <div className="p-5 border-b border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            HMS Platform
          </p>
          <h1 className="text-lg font-bold text-white">Admin Panel</h1>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-400">
          Hospital administration shell
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-slate-200 bg-white px-6 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-800">Executive Control Plane</span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            Super Admin Placeholder
          </span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
