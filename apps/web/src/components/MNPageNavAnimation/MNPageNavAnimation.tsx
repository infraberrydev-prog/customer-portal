import { AnimatePresence, motion } from "framer-motion";
import { memo, useMemo } from "react";
import { useRouteAnimationStore } from "stores/navigation/animation";
import "./MNPageNavAnimation.scss";
import { useLocation } from "react-router-dom";

const slideInVariants = {
  initial: {
    opacity: 0,
    x: "100vw",
    scale: 0.95,
  },
  in: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  out: {
    opacity: 0,
    x: "-100vw",
    scale: 0.95,
  },
};

const slideOutVariants = {
  initial: {
    opacity: 0,
    x: "-100vw",
    scale: 0.95,
  },
  in: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  out: {
    opacity: 0,
    x: "100vw",
    scale: 0.95,
  },
};

const pageTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  duration: 0.5,
};

const MNPageNavAnimation = ({ children }: { children: React.ReactNode }) => {
  const { prevUrl } = useRouteAnimationStore();
  const location = useLocation();
  // console.log(`currentURL: ${location.pathname} | prevUrl: ${prevUrl}`);
  const variantType = useMemo(() => {
    return prevUrl === -1 || location.pathname === prevUrl
      ? slideOutVariants
      : slideInVariants;
  }, [prevUrl]);

  return (
    <AnimatePresence>
      <motion.div
        className="mn-animation-wrapper"
        initial="initial"
        animate="in"
        exit="out"
        variants={variantType}
        transition={pageTransition}
        onAnimationComplete={() => {}}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default memo(MNPageNavAnimation);
