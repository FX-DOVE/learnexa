import React from 'react'
import { useEffect } from "react";
import { animate, inView } from "motion";
import { FadeInCard, FadeUpOnScroll } from "../Animations/ScrollAnimation";
function ScrollingCards() {



       useEffect(() => {
         inView(".scroll-section pre", (element) => {
           animate(
             element,
             { opacity: 1, x: [-100, 0] },
             {
               duration: 0.9,
               easing: [0.17, 0.55, 0.55, 1],
             }
           );

           return () => animate(element, { opacity: 0, x: -100 });
         });
       }, []);

  return (
    <FadeUpOnScroll>
      <div
        className="cardHolder  overflow-x-scroll "
        data-aos="fade-up"
        data-aos-anchor-placement="top-center"
      >
        <div
          className="cardimageHolder card1Image h-[200px] sm:h-[360px]"
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
        ></div>

        <div
          className="cardimageHolder card2Image h-[200px] sm:h-[360px]"
          data-aos="slide-left"
          data-aos-anchor-placement="top-center"
        ></div>

        <section>
          <div
            className="cardimageHolder card3Image h-[200px] sm:h-[360px]"
            data-aos="fade-down"
            data-aos-anchor-placement="top-center"
          ></div>
        </section>
      </div>
    </FadeUpOnScroll>
  );
}

export default ScrollingCards