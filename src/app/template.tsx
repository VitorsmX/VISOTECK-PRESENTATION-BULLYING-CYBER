"use client";

import { PageTransition } from "@/components/presentation/page-transition";

export default function Template({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <PageTransition>{children}</PageTransition>;
}
