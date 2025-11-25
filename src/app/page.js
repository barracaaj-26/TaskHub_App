"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    // Show signup first
    router.replace("/login");
  }, [router]);
  return null;
}
