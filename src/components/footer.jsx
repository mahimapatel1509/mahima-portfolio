
import { CiMobile1 } from "react-icons/ci";
import { CgMail } from "react-icons/cg";
import { GrLocationPin } from "react-icons/gr";
import { ThemeContext } from "../context/ThemeToggler";
import { useContext } from "react";

export default function Footer() {
  const { darkTheme } = useContext(ThemeContext);

  return (
    <footer
      className={`border-t  ${darkTheme ? "border-slate-800 bg-black text-slate-300" : "border-slate-200 bg-white text-slate-700"} py-8`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1>Mahima Patel -Frontend Developer</h1>

        <div className="flex flex-col gap-2 mt-3 items-center justify-center md:flex-row text-sm sm:text-base  ">
          <GrLocationPin />{" "}
          <a
            href="https://www.google.com/maps/place/India"
            target="_blank"
            rel="noreferrer"
            className=" font-light hover:text-green-500 text-gray-500"
          >
            Bhopal, India
          </a>
          <CiMobile1 />
          <a
            href="tel:+918817751318"
            className="font-light hover:text-green-500 text-gray-500"
          >
            +91 8817751318
          </a>
          <CgMail />
          <a
            href="mailto:mahimapatel1509@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="font-light hover:text-green-500 text-gray-500"
          >
            mahimapatel1509@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-16 text-center space-y-3 my-4 ">
        <p className="text-sm sm:text-base">
          Built with React. © {new Date().getFullYear()} Mahima Patel.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3  sm:text-base">
          <a
            href="mailto:mahimapatel1509@gmail.com"
            className="text-light hover:text-green-500"
          >
            mahimapatel1509@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/mahimapatel1509/"
            target="_blank"
            rel="noreferrer"
            className="font-light hover:text-green-500"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
