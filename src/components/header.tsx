"use client"


import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="block sticky top-0 z-[100] w-full bg-white border-b">
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between gap-2">
          <Link
            href="/"
            className={`flex-1 text-center p-3 text-sm font-medium rounded-lg transition-colors hover:bg-gray-50 border ${pathname === "/women" ? "border-black" : "border-transparent"}`}
          >
            ЖЕНСКОЕ
          </Link>
          <Link
            href="/men"
            className={`flex-1 text-center p-3 text-sm font-medium rounded-lg transition-colors hover:bg-gray-50 border ${pathname === "/men" ? "border-black" : "border-transparent"}`}
          >
            МУЖСКОЕ
          </Link>
          <Link
            href="/kids"
            className={`flex-1 text-center p-3 text-sm font-medium rounded-lg transition-colors hover:bg-gray-50 border ${pathname === "/kids" ? "border-black" : "border-transparent"}`}
          >
            ДЕТСКОЕ
          </Link>
        </div>
      </div>
    </header>
  )
}
