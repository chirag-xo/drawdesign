'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

// Routes where the Navbar should be hidden
const HIDDEN_ON = ['/landing-page'];

export default function NavbarConditional() {
  const pathname = usePathname();
  if (HIDDEN_ON.some((route) => pathname?.startsWith(route))) return null;
  return <Navbar />;
}
