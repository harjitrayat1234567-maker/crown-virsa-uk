import React from "react";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard | Punjab Bhangra Crew",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="min-h-screen bg-[#FAF7F0] pt-28 pb-24 text-[#252525]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <AdminDashboardClient />
      </div>
    </section>
  );
}
