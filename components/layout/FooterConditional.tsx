'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

// Routes where the Footer should be hidden
const HIDDEN_ON: string[] = [];

export default function FooterConditional() {
  const pathname = usePathname();
  if (HIDDEN_ON.some((route) => pathname?.startsWith(route))) return null;
  return <Footer />;
}
