import { Menu, X } from "lucide-react";
import { use, useState } from "react";

import logo from "../assets/logo.png";
import { navItems } from "../constants";
const Navbar = () => {
  const [mobileDrawOpen, setMobileDrawOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawOpen(!mobileDrawOpen);
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between   items-center">
          <div className="flex items-center flex-shrink-0">
            <img
              className="w-10 h-10 mr-2"
              src={logo}
              alt="main web site logo"
            />
            <span className="text-xl tracking-tight">Rashedul</span>
          </div>

          {/*  start  navigation and other link */}
          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          {/*  start btn section */}

          <div className="hidden lg:flex items-center justify-center space-x-12">
            <a href="#" className="py-2 px-3 border rounded-lg capitalize">
              sign in
            </a>
            <a
              href="#"
              className="py-2 px-3 border rounded-lg bg-gradient-to-r from-orange-500 to-orange-800 capitalize "
            >
              create and account
            </a>
          </div>
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileDrawOpen && (
          <div className="fixed right-0 z-40 bg-neutral-900 w-full p-12 flex flex-col justify-center item-center lg:hidden ">
            <ul>
              {navItems.map((item, index) => (
                <li className="text-center p-4" key={index}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <div className="flex space-x-6 mx-auto">
              <a
                href=""
                className="py-2 px-3 border rounded-md capitalize  mt-6"
              >
                sing in
              </a>
              <a
                href=""
                className="py-2 px-3 border bg-gradient-to-r from-orange-500 to-orange-800 rounded-md capitalize  mt-6"
              >
                Crate an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
