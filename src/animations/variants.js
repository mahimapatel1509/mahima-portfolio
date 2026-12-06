// container: handles stagger
export const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// item: default fade + slide
export const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// subtle hover for interactive elements
export const hoverScale = {
  whileHover: { scale: 1.05 },
  transition: { duration: 0.2 },
};

// section wrapper (for each page section)
export const section = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};
