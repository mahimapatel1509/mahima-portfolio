import { motion } from "framer-motion";
import { item } from "../animations/variants";

export default function AnimatedItem({ children, className = "" }) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
}
