import { motion } from "motion/react";

// Scroll kore ashle halka uthe ashe. Lekha shob somoy dekha jay, shudhu jayga theke ektu shore.
export default function Reveal({ delay = 0, y = 28, children, ...rest }) {
  return (
    <motion.div
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
