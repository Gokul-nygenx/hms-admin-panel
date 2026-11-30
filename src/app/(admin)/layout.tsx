import type { ReactNode } from 'react';
import { AdminSidebarShell } from '@/components/AdminSidebarShell';

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <AdminSidebarShell>{children}</AdminSidebarShell>;
}
