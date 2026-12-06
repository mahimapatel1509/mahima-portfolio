import { motion } from "framer-motion";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeToggler";

const data = [
  {
    year: "BCom",
    title: "Started My Journey",
    desc: "I began my academic journey with a BCom background, where I developed an interest in problem-solving and systems.",
  },
  {
    year: "Learning Phase",
    title: "Discovered Web Development",
    desc: "I got curious about how websites work and started learning HTML, CSS, and JavaScript.",
  },
  {
    year: "React",
    title: "Building Real Projects",
    desc: "I moved into React and started building responsive, real-world web applications.",
  },
  {
    year: "MCA",
    title: "Currently Growing",
    desc: "Now pursuing MCA while improving my frontend skills and focusing on UI/UX and performance.",
  },
  {
    year: "Goal",
    title: "Looking Ahead",
    desc: "Actively seeking opportunities to work on real projects and grow as a frontend developer.",
  },
];

export default function AboutDetail() {
  const { darkTheme, setDarkTheme, themeClasses } = useContext(ThemeContext);
  return (
    <div className={` min-h-screen px-6 md:px-20 py-20  ${themeClasses}`}>
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-16 text-center"
      >
        My Journey
      </motion.h1>

      <div className="relative border-l border-gray-700 ml-4">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="mb-12 ml-6"
            drag="x" // 👈 drag only horizontally
            dragConstraints={{ left: -50, right: 50 }}
            whileDrag={{ scale: 1.05 }}
          >
            {/* Dot */}
            <div className={'absolute w-4 h-4 bg-yellow-200  rounded-full -left-2 top-2' }></div>

            {/* Content */}
            <div className="border border-gray-600 p-5 rounded-xl shadow-lg">
              <span className="text-sm ">{item.year}</span>
              <h2 className="text-xl  font-semibold mt-1">
                {item.title}
              </h2>
              <p className=" mt-2">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
