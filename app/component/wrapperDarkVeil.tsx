"use client";
import { usePathname } from "next/navigation";
import DarkVeil from "../component/reactbits/DarkVeil";

export default function BackgroundWrapper() {
  const pathname = usePathname();
  
  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return (
    <div className="absolute inset-0 w-[1500px] h-[750px] z-0">
      <DarkVeil
      />
    </div>
  );
}
