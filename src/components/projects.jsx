import { useContext } from "react";
import { ThemeContext } from "../context/ThemeToggler";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import AnimatedSection from "./animatedSection";
import StaggerGroup from "./staggerGroup";
import AnimatedItem from "./animatedItems";
import interiorImg from "../assets/interiorimg.png";
import photographyImg from "../assets/photography.png";
import { motion } from "framer-motion";
import saasImg from "../assets/saasLandingPage.png";
import portfolioImg from '../assets/portfolio.png'

export default function Projects() {
  const { darkTheme, themeClasses } = useContext(ThemeContext);

  const cardBg = darkTheme
    ? " border-slate-700 text-white bg-black/80"
    : "bg-white/95 border-slate-200 text-slate-950";

  const cardShadow = darkTheme ? "shadow-slate-950/40" : "shadow-slate-300/30";

  // Advanced animation variants
  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };



  const projects = [
    {
      id: 1,
      title: "Interior Design E-commerce Website",
      description: "A modern e-commerce website for an interior design business with a focus on showcasing products and providing a seamless shopping experience.",
      techStack: ["React", "JavaScript", "CSS", "Vite"],
      features: [
        "Interactive product browsing and filtering",
        "User-friendly shopping cart and checkout process",
        "Responsive design for all devices",
        "Modern UI with a clean, professional look",
        "Used sample data to build reusable components, layouts, and interactions for testing and preview purposes."
      ],
      githubUrl: "https://github.com/mahimapatel1509/interior-landing-page.git",
      liveUrl: "https://6b157d67332f4f0aedfd3318--visionary-pegasus-bd780b.netlify.app/",
      image: interiorImg,
    },
    {
      id: 2,
      title: "Photo Gallery",
      description: "A dynamic photo gallery showcasing a collection of images with smooth transitions and professional design.",
      techStack: ["JavaScript", "HTML", "CSS"],
      features: [
        "Automatic rotating photos every 10 seconds",
        "Professional card-based design with high-quality images",
        "Smooth transitions and animations",
        "Responsive layout for all devices",
        "Clean, modern UI with slate blue theme"
      ],
      githubUrl: "https://github.com/mahimapatel1509/photographypage.git",
      liveUrl: "https://mahimapatel1509.github.io/photographypage/",
      image: photographyImg,
    },
    {
      id: 3,
      title: "Modern SaaS Landing Page",
      description: "A sleek and modern SaaS landing page designed with smooth UI, responsive layouts, and engaging user experience for startups and digital products.",
      techStack: ["HTML","Tailwind CSS","JavaScript","React JS"],
      features: [
        "Modern and clean UI design",
        "Fully responsive across all devices",
        "Interactive animations and hover effects",
        "Reusable React components architecture",
        "Smooth scrolling sections and modern layouts"
      ],
      githubUrl: "https://github.com/mahimapatel1509/modern-saas-landing-page.git",
      liveUrl: "https://mahimapatel1509.github.io/modern-saas-landing-page/",
      image: saasImg
    },
    {
      id: 4,
      title: "Personal Portfolio",
      description: "A responsive personal portfolio website showcasing skills, projects, and professional information.",
      techStack: ["HTML", "CSS", "JavaScript"],
      features: [
        "Responsive design for all screen sizes",
        "Professional layout with sections for skills and projects",
        "Modern CSS styling and animations",
        "Contact information and social links",
        "Clean, minimalist design approach"
      ],
      githubUrl: "https://github.com/mahimapatel1509/simple-portfolio.git",
      liveUrl: "https://mahimapatel1509.github.io/simple-portfolio/",
      image: portfolioImg
    }
  ];

  return (
    <AnimatedSection
      className={`min-h-screen w-full px-6 md:px-16 py-20 ${themeClasses}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 relative">
          {/* Animated background blur */}
          <motion.div
            className="absolute -top-10 -left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-10"
            animate={{ x: [0, 30, -30, 0], y: [0, -30, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.h2
            variants={floatingVariants}
            animate="animate"
            className="text-4xl md:text-5xl font-bold mb-4 relative z-10">
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            variants={floatingVariants}
            animate="animate"
            className="text-lg md:text-xl  max-w-2xl mx-auto relative z-10">
            A showcase of my recent work, featuring modern web applications built with cutting-edge technologies.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <AnimatedItem key={project.id}>
              <motion.div
                whileHover={{
                  y: -12,
                  boxShadow: darkTheme
                    ? "0 30px 60px rgba(0, 0, 0, 0.6)"
                    : "0 30px 60px rgba(0, 0, 0, 0.2)",
                  rotateZ: 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`border ${cardBg} shadow-lg ${cardShadow} rounded-3xl hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col relative`}>
                {/* Animated border gradient */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none z-10"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.5 }}
                  style={{
                    background: "linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={floatingVariants.animate}
                />

                {/* Project Image with Parallax */}
                <motion.div
                  className="relative overflow-hidden h-48 w-full shrink-0"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full object-cover"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                  {/* Floating badge */}
                  <motion.div
                    className="absolute top-3 right-3 px-3 py-1 bg-blue-500/90 rounded-full text-white text-xs font-semibold backdrop-blur-sm z-20"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    Project #{projects.indexOf(project) + 1}
                  </motion.div>
                </motion.div>

                {/* Project Content */}
                <div className="px-4 pb-4 relative z-10">
                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    whileHover={{ x: 5, color: "#3b82f6" }}
                    className="text-2xl font-bold mb-2  cursor-pointer transition-colors">
                    {project.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className=" mb-3 leading-relaxed">
                    {project.description}
                  </motion.p>

                  {/* Tech Stack */}
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold   mb-2">
                      Tech Stack
                    </h4>
                    <motion.div
                      className="flex flex-wrap gap-2"
                      initial="hidden"
                      whileInView="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.05,
                          },
                        },
                      }}>
                      {project.techStack.map((tech, index) => (
                        <motion.span
                          key={index}
                          variants={{
                            hidden: { opacity: 0, scale: 0.8 },
                            visible: { opacity: 1, scale: 1 },
                          }}
                          whileHover={{
                            scale: 1.15,
                            rotate: 360,
                            boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
                          }}
                          transition={{ type: "spring", stiffness: 200, damping: 10 }}
                          className="px-3 py-1 border border-grey-500 text-grey-800  text-sm rounded-full cursor-pointer font-medium">
                          {tech}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold   mb-2">
                      Key Features
                    </h4>
                    <motion.ul
                      className="text-sm   space-y-1"
                      initial="hidden"
                      whileInView="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.05,
                          },
                        },
                      }}>
                      {project.features.slice(0, 3).map((feature, index) => (
                        <motion.li
                          key={index}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            visible: { opacity: 1, x: 0 },
                          }}
                          className="flex items-start">
                          <span className="text-grey-500 mr-2 mt-1">•</span>
                          {feature}
                        </motion.li>
                      ))}
                      {project.features.length > 3 && (
                        <motion.li
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            visible: { opacity: 1, x: 0 },
                          }}
                          className="text-grey-500 font-medium">
                          +{project.features.length - 3} more features
                        </motion.li>
                      )}
                    </motion.ul>
                  </div>

                  {/* Links */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.15, delayChildren: 0.3 }}
                    className="flex gap-4">
                    <motion.a
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      whileHover={{
                        scale: 1.08,
                        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
                        y: -3,
                      }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-900  text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors duration-200 font-semibold"
                    >
                      <motion.span animate={{ rotate: [0, 360] }} transition={{ duration: 2, repeat: Infinity }}>
                        <FaGithub />
                      </motion.span>
                      <span>Code</span>
                    </motion.a>
                    <motion.a
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      whileHover={{
                        scale: 1.08,
                        boxShadow: "0 10px 25px rgba(59, 130, 246, 0.4)",
                        y: -3,
                      }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200 font-semibold"
                    >
                      <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        <FaExternalLinkAlt />
                      </motion.span>
                      <span>Live Demo</span>
                    </motion.a>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedItem>
          ))}
        </StaggerGroup>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16 relative py-12 px-8 rounded-3xl overflow-hidden">
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 -z-10 opacity-20"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ duration: 10, repeat: Infinity }}
            style={{
              background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
              backgroundSize: "200% 200%",
            }}
          />

          {/* Floating background blobs */}
          <motion.div
            className="absolute -top-20 -right-20 w-40 h-40 bg-blue-400 rounded-full filter blur-3xl opacity-10 pointer-events-none"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-400 rounded-full filter blur-3xl opacity-10 pointer-events-none"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <motion.p
            variants={floatingVariants}
            animate="animate"
            className="text-black  mb-6 relative z-10 font-medium text-lg">
            Interested in seeing more of my work?
          </motion.p>

          <motion.a
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 },
            }}
            // initial="hidden"
            whileInView="visible"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 20px 50px rgba(59, 130, 246, 0.4)",
              y: -5,
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            href="https://github.com/mahimapatel1509"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 relative z-10 text-lg"
          >
            <motion.span animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity }}>
              <FaGithub />
            </motion.span>
            View All Projects on GitHub
            <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
