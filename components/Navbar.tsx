/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpenMenu(false);
  }, [pathname]);

  const menuItems = [
    { name: "Tentang", href: "/" },
    { name: "Produk", href: "/products" },
    { name: "Kontak", href: "/contact" },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md fixed w-full z-50 shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={55}
            height={55}
            priority
          />
          <span className="font-bold text-lg text-gray-800">
            Multishop Nusantara
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} className="group">
              <span
                className={`cursor-pointer relative pb-1 transition hover:text-blue-600 ${
                  pathname === item.href ? "text-blue-600" : ""
                }`}
              >
                {item.name}

                {/* underline animation */}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-blue-600 transition-all duration-300
                  ${
                    pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </span>
            </Link>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link href="/contact">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-md">
              Hubungi Kami
            </button>
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none text-3xl"
          onClick={() => setOpenMenu(!openMenu)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white shadow-md
        ${openMenu ? "max-h-96 py-4" : "max-h-0"}`}
      >
        <div className="px-6 space-y-4 text-gray-700 font-medium">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`hover:text-blue-600 ${
                  pathname === item.href ? "text-blue-600" : ""
                }`}
              >
                {item.name}
              </div>
            </Link>
          ))}

          <Link href="/contact">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-md">
              Hubungi Kami
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
