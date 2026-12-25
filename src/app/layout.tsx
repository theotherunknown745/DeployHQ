import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "DeployHQ — Release control", description: "A clear view of deployments, services, and release health." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
