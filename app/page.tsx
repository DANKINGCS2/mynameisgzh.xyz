"use client";
import dynamic from "next/dynamic";
const Site = dynamic(() => import("../src/App"), { ssr: false });
export default function Page() {
  return <Site />;
}
