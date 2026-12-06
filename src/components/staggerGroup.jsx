import { motion } from "framer-motion";
import { container } from "../animations/variants";

export default function StaggerGroup({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
