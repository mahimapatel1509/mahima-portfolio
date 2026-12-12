import { useContext } from "react";
import { motion, useScroll } from "framer-motion";
import { ThemeContext } from "../context/ThemeToggler";
import AnimatedSection from "./animatedSection";
import StaggerGroup from "./staggerGroup";
import AnimatedItem from "./animatedItems";
import { useNavigate } from "react-router-dom";


export default function Home() {
  const scrollYProgress = useScroll().scrollYProgress;
  const { themeClasses } = useContext(ThemeContext);
  const navigate = useNavigate()


  return (
    <>
      <AnimatedSection
        className={`min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-16 py-20 gap-10
  ${themeClasses}`}
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className={` h-1 w-full fixed top-0 left-0 origin-left rounded-full bg-green-400  z-50 `}
        ></motion.div>

        {/* FULL WIDTH HEADING */}
        <div className="w-full text-center">
          <StaggerGroup>
            <AnimatedItem>
              
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold whitespace-nowrap">
                Hello, I'm Mahima
              </h1>
            
            </AnimatedItem>

            <AnimatedItem>
              <p className="text-xl sm:text-2xl md:text-4xl mt-4 md:mt-6">
                Designing & building products that matter.
              </p>
            </AnimatedItem>

            <AnimatedItem>
              <p className="text-lg sm:text-xl md:text-3xl">
                – Frontend Developer
              </p>
            </AnimatedItem>
          </StaggerGroup>
        </div>

        {/* PARAGRAPH AND BUTTONS ROW */}
        <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-6 mt-10">
              <AnimatedItem>
                <p className="text-base sm:text-lg max-w-xl">
                  “I build responsive and user-friendly web applications using React”
                </p>
              </AnimatedItem>
              <AnimatedItem>
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    whileHover="hover"
                    initial="rest"
                    animate="rest"
                    drag
                    dragConstraints={{
                      left: 0,
                      right: 0,
                      top: 0,
                      bottom: 0,
                    }}
                    className="relative overflow-hidden px-5 py-2 border rounded-2xl group"
                  >
                    <motion.span
                      variants={{
                        rest: { width: "0%" },
                        hover: { width: "100%" },
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="absolute left-0 top-0 h-full bg-white z-0"
                    />
                    <span onClick={()=>navigate('/contact')} className="relative z-10 group-hover:text-black transition duration-300">
                      Contact Me
                    </span>
                  </motion.button>
                  <motion.a
                    whileHover="hover"
                    initial="rest"
                    animate="rest"
                    drag
                    dragConstraints={{
                      left: 0,
                      right: 0,
                      top: 0,
                      bottom: 0,
                    }}
                      
                 href="/Mahima_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  
 
                    className="relative overflow-hidden px-5 py-2 border rounded-2xl group inline-block self-center sm:self-auto"
                  >
                    <motion.span
                      variants={{
                        rest: { width: "0%" },
                        hover: { width: "100%" },
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="absolute left-0 top-0 h-full bg-white z-0"
                    />
                    <span className="relative z-10 group-hover:text-black transition duration-300 ">
                      View Resume
                    </span>
                  </motion.a>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>
    </>
  );
}
