"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Link from "next/link";
import { Epilogue } from "next/font/google";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useRouter } from "next/navigation";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-epunda",
});


  const navItems = [
    {
      title: "Buy",
      links: [
        { name: "Apply now", href: "/apply" },
        { name: "Purchase rates", href: "/purchase-rates" },
        { name: "Affordability calculator", href: "/affordability" },
        { name: "Mortgage calculator", href: "/mortgage-calculator" },
        { name: "Rent vs buy calculator", href: "/rent-vs-buy" },
        { name: "Find an agent", href: "/find-agent" },
        { name: "VA loans", href: "/va-loans" },
        { name: "Learning Center", href: "/learning-center" },
      ],
    },
    {
      title: "Refinance",
      links: [
        { name: "Apply now", href: "/apply" },
        { name: "Refinance rates", href: "/refinance-rates" },
        { name: "Cash-out refinance calculator", href: "/cashout-calculator" },
        { name: "Learning center", href: "/learning-center" },
      ],
    },
    {
      title: "HELOC",
      links: [
        { name: "Apply now", href: "/apply" },
        { name: "HELOC rates", href: "/heloc-rates" },
        { name: "HELOC calculator", href: "/heloc-calculator" },
        { name: "Learning center", href: "/learning-center" },
      ],
    },
    {
      title: "Rates",
      links: [
        { name: "Apply now", href: "/apply" },
        { name: "HELOC rates", href: "/heloc-rates" },
        { name: "HELOC calculator", href: "/heloc-calculator" },
        { name: "Learning center", href: "/learning-center" },
      ],
    },
    {
      title: "Better+",
      links: [
        { name: "Apply now", href: "/apply" },
        { name: "HELOC rates", href: "/heloc-rates" },
        { name: "HELOC calculator", href: "/heloc-calculator" },
        { name: "Learning center", href: "/learning-center" },
      ],
    },
  ];


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter()
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const toggleMenu = (title: string) => {
    setOpenMenu(openMenu === title ? null : title);
  };

  return (
    <nav className="bg-[#004733] text-white px-6 py-5 fixed left-0 top-0 z-50 w-full flex items-center justify-between">
      <div className="flex items-center gap-10 ">
        {" "}
        <div className={`text-3xl font-extrabold ${epilogue.className}`}>
          Better
        </div>
        <div className="hidden xl:flex space-x-20">
          <NavigationMenu viewport={false}>
            <NavigationMenuList className={"space-x-16"}>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white hiver:text-black font-semibold rounded-full">
                  Buy
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col gap-2 p-4 w-72">
                    {[
                      { name: "Apply now", href: "/apply" },
                      { name: "Purchase rates", href: "/purchase-rates" },
                      {
                        name: "Affordability calculator",
                        href: "/affordability",
                      },
                      {
                        name: "Mortgage calculator",
                        href: "/mortgage-calculator",
                      },
                      { name: "Rent vs buy calculator", href: "/rent-vs-buy" },
                      { name: "Find an agent", href: "/find-agent" },
                      { name: "VA loans", href: "/va-loans" },
                      { name: "Learning Center", href: "/learning-center" },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md px-3 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{item.name}</span>
                              <ArrowRight
                                size={16}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400"
                              />
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white hover:text-black rounded-full">
                  Refinance
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex  flex-col gap-2 p-4 w-72">
                    {[
                      { name: "Apply now", href: "/apply" },
                      { name: "Refinance rates", href: "/purchase-rates" },
                      {
                        name: "Cash-out refinance  calculator",
                        href: "/affordability",
                      },
                      {
                        name: "Learning center",
                        href: "/mortgage-calculator",
                      },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink className="block rounded-md px-3 py-3 hover:bg-gray-200 hover:text-black">
                          <p className="flex items-center justify-between  cursor-pointer">
                            {item.name}
                            <ArrowRight
                              size={16}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                          </p>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white hover:text-black rounded-full">
                  HELOC
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col gap-2 p-4 w-72">
                    {[
                      { name: "Apply now", href: "/apply" },
                      { name: "Calculate your Cash", href: "/purchase-rates" },
                      {
                        name: "HELOC vs Cash-out refinance",
                        href: "/affordability",
                      },
                      {
                        name: "Learning center",
                        href: "/mortgage-calculator",
                      },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md px-3 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{item.name}</span>
                              <ArrowRight
                                size={16}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400"
                              />
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white hover:text-black rounded-full">
                  Rates
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col gap-2 p-4 w-72">
                    {[
                      { name: "Purchase mortgage rate", href: "/apply" },
                      { name: "Refinance rates", href: "/purchase-rates" },
                      {
                        name: "Refinance cash-out rates",
                        href: "/affordability",
                      },
                      {
                        name: "HELOC rates",
                        href: "/mortgage-calculator",
                      },
                      { name: "Purchase VA rates", href: "/rent-vs-buy" },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md px-3 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{item.name}</span>
                              <ArrowRight
                                size={16}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400"
                              />
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white hover:text-black rounded-full">
                  Better+
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col gap-2 p-4 w-72">
                    {[
                      { name: "Get Insurance", href: "/apply" },
                      { name: "Purchase rates", href: "/purchase-rates" },
                      {
                        name: "Title and Closing",
                        href: "/affordability",
                      },
                      {
                        name: "Better Attorney Match",
                        href: "/mortgage-calculator",
                      },
                      { name: "Learning Center", href: "/rent-vs-buy" },
                      { name: "Better Agent Match", href: "/find-agent" },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md px-3 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-all duration-200 group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{item.name}</span>
                              <ArrowRight
                                size={16}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400"
                              />
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-8">
        <NavigationMenu viewport={false}>
          <NavigationMenuItem className="list-none">
            <NavigationMenuTrigger className="p-2 border border-white rounded-full hover:bg-white/10">
              <Phone size={16} />
            </NavigationMenuTrigger>
            <NavigationMenuContent className="mr-22">
              <p className="py-3 bg-white text-black w-xl">Call us anytime at 415-523-8837</p>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenu>
        <Link href="#" className="hover:underline hidden lg:block">
          Sign in
        </Link>
        <button onClick={() => router.push("/start")} className="bg-[#00E676] text-black font-medium px-4 py-2 rounded-full hover:opacity-90">
          Continue
        </button>

        {/* Mobile Menu Toggle */}
        <button className="xl:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white text-black shadow-md rounded-md z-50">
          {navItems.map((menu) => (
            <div key={menu.title} className="border-b border-gray-200">
              <button
                onClick={() => toggleMenu(menu.title)}
                className="w-full flex justify-between items-center px-6 py-3 font-semibold hover:bg-gray-100"
              >
                {menu.title}
                {openMenu === menu.title ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>

              {/* Popover content */}
              {openMenu === menu.title && (
                <div className="flex flex-col w-full bg-white">
                  {menu.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-100"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                      <ArrowRight size={14} className="text-gray-400" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
