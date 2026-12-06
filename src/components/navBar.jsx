import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LuSunMoon } from "react-icons/lu";
import { IoIosArrowRoundBack } from "react-icons/io";
import { HiMenu, HiX } from "react-icons/hi";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeToggler";
import { LuSun } from "react-icons/lu";

export default function NavBar() {
  const { darkTheme, setDarkTheme, themeClasses } = useContext(ThemeContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const MotionNavLink = motion.create(NavLink);
  const navigate = useNavigate();
  const navStyle = ({ isActive }) =>
    isActive
      ? "px-3 py-1 rounded shadow-lg border border-gray-300 dark:border-gray-700"
      : "px-3 py-1";

  return (
    <nav className={`w-full shadow-md fixed  z-50 ${themeClasses}`}>
      <div className="flex justify-between items-center px-4 py-3 md:px-10">
        {/* Logo */}
        <NavLink to="/" className="font-bold text-lg">
          Mahima Patel
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <MotionNavLink
            whileHover={{
              scale: 1.1,

              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/"
            className={navStyle}
          >
            Home
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/about"
            className={navStyle}
          >
            About
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/contact"
            className={navStyle}
          >
            Contact
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/projects"
            className={navStyle}
          >
            Projects
          </MotionNavLink>

          <motion.button
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            className="text-xl"
            onClick={() => setDarkTheme((prev) => !prev)}
          >
            {darkTheme ? <LuSun /> : <LuSunMoon />}
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            className="text-2xl"
            onClick={() => navigate(-1)}
          >
            <IoIosArrowRoundBack />
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col items-center gap-4 pb-4 md:hidden">
          <MotionNavLink
            whileHover={{
              scale: 1.1,

              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,

              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/about"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            About
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,

              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/projects"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </MotionNavLink>
          <MotionNavLink
            whileHover={{
              scale: 1.1,

              transition: { duration: 0.1 },
            }}
            transition={{ duration: 0.5 }}
            to="/footer"
            className={navStyle}
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </MotionNavLink>

          <div className="flex gap-4">
            <button
              className="text-xl"
              onClick={() => setDarkTheme((prev) => !prev)}
            >
              {darkTheme ? <LuSun /> : <LuSunMoon />}
            </button>

<motion.button
  whileHover={{
    scale: 1.1,
    transition: { duration: 0.1 },
  }}
  transition={{ duration: 0.5 }}
  button
  className="text-2xl"
>
  <IoIosArrowRoundBack onClick={()=>navigate(-1)} />
</motion.button>
        
          </div>
        </div>
      )}
    </nav>
  );
}
