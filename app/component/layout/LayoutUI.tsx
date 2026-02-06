'use client';

import { usePathname } from 'next/navigation';

import Navbar from './Navbar';
import Footer from './Footer';
import CustomerSupportWrapper from '../../customer-service/wrapper-chat';
import FloatingChat from "../../customer-service/csfloating";
export default function LayoutUI({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthPage =
    pathname === '/login' || pathname === '/register';

  const admin = pathname.startsWith('/admin');

  if (admin) {
    return <>{children}</>;
  }

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen">{children}</main>

      <Footer />
      {/* <CustomerSupportWrapper /> */}
      <FloatingChat />
    </>
  );
}
