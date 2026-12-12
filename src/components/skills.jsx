import { useEffect, useRef, useContext } from "react";
import { ThemeContext } from "../context/ThemeToggler";
import { MdAnimation } from "react-icons/md";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const trackRef = useRef(null);
  const { themeClasses } = useContext(ThemeContext);

  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React JS", icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "Git & GitHub", icon: <FaGitAlt className="text-red-500" /> },
    { name: "Animation", icon: <MdAnimation /> },
  ];

  useEffect(() => {
    const track = trackRef.current;
    const width = track.scrollWidth / 2;

    track.style.setProperty("--scroll-width", `${width}px`);
    
  }, []);

  return (
    <div className={`marquee ${themeClasses}`}>
      <div className="track" ref={trackRef}>
        {[...skills, ...skills].map((skill, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-full mr-6 hover:bg-white hover:text-black transition"
          >
            <span className="text-lg">{skill.icon}</span>
            <span>{skill.name}</span> 
          </div>
        ))}
      </div>
    </div>
  );
}
