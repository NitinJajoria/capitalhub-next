"use client";

import { usePathname } from "next/navigation";
import { useEffect } from 'react';
import HomeNew from "@/app/(website)/HomeNew/page";
import AboutPage from "@/app/(website)/about/page";
import ContactUsPage from "@/app/(website)/contactus/page";

export default function PageRouter() {
  useEffect(() => {
      document.title = 'Home | The Capital Hub';
    }, []);
  const pathname = usePathname(); // Get the current route
  console.log(pathname);

  // Conditional Rendering Based on Pathname
  const renderPage = () => {
    switch (pathname) {
      case "/":
        return <HomeNew />;
      
      default:
        return <HomeNew />; // Default to Home if route not found
    }
  };

  return <div>{renderPage()}</div>;
}
