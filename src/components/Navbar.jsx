import { useEffect, useState } from "react";
import { Equal, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import { Link, useNavigate } from "react-router";
import { logo } from "../assets";
import UserProfile from "./UserProfile";
import { useSelector } from "react-redux";

const navBarItems = [
  //   { name: 'Services', href: '/services' },
  // { name: 'Products', href: '/products' },
  // { name: 'About', href: '/about' },
  // { name: 'Contact', href: '/contact' },
  //   {name: 'Careers', href: '/careers'},
];

const Navbar = () => {
  const authToken = useSelector((state) => state.auth.token);
  const authStatus = authToken != null ? true : false;

  const [navbarState, setNavbarState] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav className="fixed left-0 w-full z-20 px-2">
        <div
          className={cn(
            "mx-auto mt-2 w-full px-6 transition-all duration-300 lg:px-12",
            isScrolled &&
              "bg-background/50 transition-[max-width] rounded-2xl border border-[#DDD6FE] backdrop-blur-lg lg:px-5"
          )}
        >
          <div className="relative flex items-center justify-between gap-6 lg:gap-0 py-2">
            <div className="flex w-full justify-between lg:w-auto">
              <Link
                to="/"
                aria-label="home"
                className="flex gap-2 items-center"
              >
                <img
                  src={logo}
                  width={40}
                  height={40}
                  alt="Company logo"
                  className="rounded-full"
                />
                <span className="font-semibold text-xl tracking-tighter">
                  Ecom
                </span>
              </Link>

              {/* <button
                onClick={() => setNavbarState(!navbarState)}
                aria-label={navbarState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                {navbarState ? (
                  <X className="m-auto size-6 duration-200" />
                ) : (
                  <Equal className="m-auto size-6 duration-200" />
                )}
              </button> */}
            </div>

            {/* desktop menu */}
            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {navBarItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.href}
                      className="text-primary text-[18px] font-medium"
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* mobile menu */}
            <div className="lg:hidden flex items-center gap-2">
              {!authStatus ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </Button>
                  <Button size="sm" onClick={() => navigate("/signup")}>
                    Sign Up
                  </Button>
                </>
              ) : (
                <UserProfile />
              )}
            </div>

            {/* login & signup */}
            {!authStatus ? (
              <div className="hidden gap-2 lg:flex">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button size="sm" onClick={() => navigate("/signup")}>
                  Sign Up
                </Button>
              </div>
            ) : (
              <div className="hidden gap-2 lg:flex">
                <UserProfile />
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
