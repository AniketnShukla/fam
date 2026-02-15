"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({
  children,
  logout,
}: {
  children: React.ReactNode;
  logout: () => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 flex">
      <Sidebar logout={logout} children={undefined} />
      <main className="flex-1 p-8">
        <Header />
        {children}
      </main>
    </div>
  );
}
