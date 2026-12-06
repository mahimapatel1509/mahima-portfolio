import  { useContext } from "react";
import { ThemeContext } from "../context/ThemeToggler";
import userImg from "../imgs/userImg.jpg";
import AnimatedSection from "./animatedSection";
import StaggerGroup from "./staggerGroup";
import AnimatedItem from "./animatedItems";
import { Route, useLocation, useNavigate } from "react-router-dom";

export default function About() {
  const {  themeClasses } = useContext(ThemeContext);
  const navigate = useNavigate()
   const location = useLocation();
   const isAboutPage = location.pathname === "/about";

  return (
    <AnimatedSection
      className={`min-h-screen w-full flex flex-col md:flex-row items-center px-6 md:px-16 py-20 gap-10
      ${themeClasses}`}
    >
      {/* LEFT - IMAGE */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          className="w-64 h-80 md:w-80 md:h-80 object-cover object-top rounded-xl shadow-lg"
          src={userImg}
          alt="profile"
        />
      </div>

      {/* RIGHT - CONTENT */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        {/* Tag */}
        <StaggerGroup>
          <AnimatedItem>
            <span className="px-4 py-1 text-sm rounded-full bg-white text-black border ">
              About
            </span>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight font-semibold">
              <span className="text-gray-400">Designing clean interfaces</span>{" "}
              <span>
                that people enjoy using & turning ideas into real-world projects
              </span>
            </h1>
          </AnimatedItem>
        </StaggerGroup>

        {/* Paragraph */}
        <StaggerGroup>
          <AnimatedItem>
            <p className="text-gray-400 text-base md:text-lg">
              I’m a frontend developer focused on building responsive and
              user-friendly web applications using React. I enjoy creating clean
              UI and smooth user experiences that solve real problems.
            </p>
          </AnimatedItem>
        </StaggerGroup>
        {/* Button */}
        
       {location.pathname !== "/about" && (
  <button
    onClick={() => navigate("/about")}
    className="px-6 py-2 rounded-full bg-green-400 text-black font-medium hover:scale-105 transition"
  >
    View More →
  </button>
)}
      </div>
    </AnimatedSection>
  );
}
