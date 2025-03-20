"use client";
import { useEffect } from "react";
import HomeNew from "@/app/(website)/HomeNew/page"; // Adjust path if necessary

export default function HomePage() {
  useEffect(() => {
    document.title = "Home | The Capital Hub";
  }, []);

  return <HomeNew />;
}
