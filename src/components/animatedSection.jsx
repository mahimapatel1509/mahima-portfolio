import { motion } from "framer-motion";
import { section } from "../animations/variants";

export default function AnimatedSection({ children, className = "" }) {
  return (
    <motion.section
      className={className}
      variants={section}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.section>
  );
}
