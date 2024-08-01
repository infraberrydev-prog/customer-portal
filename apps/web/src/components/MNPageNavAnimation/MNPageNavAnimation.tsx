import { AnimatePresence, motion } from "framer-motion";
import { memo } from "react";
import { useRouteAnimationStore } from "stores/navigation/animation";
import "./MNPageNavAnimation.scss";

const slideInVariants = {
  initial: {
    opacity: 0,
    x: "100vw",
  },
  in: {
    opacity: 1,
    x: 0,
  },
  out: {
    opacity: 0,
    x: "-100vw",
  },
};

const slideOutVariants = {
  initial: {
    opacity: 0,
    x: "-100vw",
  },
  in: {
    opacity: 1,
    x: 0,
  },
  out: {
    opacity: 0,
    x: "100vw",
  },
};

const pageTransition = {
  type: "tween",
  duration: 0.25,
};

const MNPageNavAnimation = ({ children }: { children: React.ReactNode }) => {
  const { prevUrl } = useRouteAnimationStore();

  return (
    <AnimatePresence>
      <motion.div
        className="mn-animation-wrapper"
        initial="initial"
        animate="in"
        exit="out"
        variants={prevUrl === -1 ? slideOutVariants : slideInVariants}
        transition={pageTransition}
        onAnimationComplete={() => { }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default memo(MNPageNavAnimation);
