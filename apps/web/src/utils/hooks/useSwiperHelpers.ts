import { useEffect } from "react";
import type { SwiperClass } from "swiper/react";

/**
 * Hook that automatically adjusts Swiper height when the active slide's content changes.
 * Requires autoHeight to be enabled on the Swiper instance.
 *
 * @param swiper - The Swiper instance reference
 */
export const useSwiperAutoHeight = (swiper: SwiperClass | null) => {
  useEffect(() => {
    if (!swiper) return;

    const observer = new ResizeObserver(() => {
      swiper.updateAutoHeight?.(300);
    });

    const observeActiveSlide = () => {
      if (!swiper.slides || swiper.activeIndex == null) return;

      observer.disconnect();
      const activeSlide = swiper.slides[swiper.activeIndex];
      if (activeSlide) observer.observe(activeSlide);
    };

    swiper.on?.("slideChangeTransitionEnd", observeActiveSlide);

    const timeout = setTimeout(() => {
      if (!swiper) return;
      observeActiveSlide();
      swiper.updateAutoHeight?.(300);
    }, 100);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      swiper.off?.("slideChangeTransitionEnd", observeActiveSlide);
    };
  }, [swiper]);
};

/**
 * Function that updates Swiper to the given slide index and refreshes its layout.
 *
 * @param swiper - The Swiper instance reference
 * @param renderPage - The index of the target slide
 */
export const useUpdateActiveTab = (
  swiper: SwiperClass | null,
  renderPage: number
) => {
  useEffect(() => {
    if (!swiper) return;
    swiper.slideTo(renderPage);
    swiper.update();
  }, [swiper, renderPage]);
};
