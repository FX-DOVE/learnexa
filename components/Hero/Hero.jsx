import React from 'react'
import {SecondryBtn} from '../Button/Buttons'
import {FadeUpOnScroll} from '../Animations/ScrollAnimation'
function Hero() {
  return (
    <div
      className="w-[95%] m-auto mt-2  py-3 min-h-full
    "
    >
      <div className=" sm:w-[90%] m-auto flex items-center justify-center">
        <div
          className=" sm:w-[90%]  m-auto 
        text-center  "
        >
          <p
            className="text-[#565B66] font-[Geist] font-[400] text-[18px] 
          sm:text-[20px] leading-[24px] trackin-[-2%]
         mt-5"
          >
            We don’t just build apps. We build startups. 🚀
          </p>

          <div className="heroText heroTextFont font-[500]  w-[90%] m-auto sm:w-full text-[60px] sm:text-[80px] ">
            <div className=" " data-aos="fade-up">
              From <span className="heroStyledText">idea to launch</span>-The
              <div>tech team founder’s trust</div>
            </div>
          </div>

          <div className="hero-discription">
            <p
              className="sm:w-4/6 w-[90%] m-auto   ptBody sm:mt-5 "
              data-aos="zoom-in"
            >
              At Nexaval, we help startups go from zero to launch, from branding
              and UI/UX to full web and mobile app, and secure it end-to-end
              with expert cybersecurity at founder-friendly pricing. No bloated
              teams, no endless delays.
            </p>
          </div>

          <div className=" mb-3 w-[100%] flex items-center justify-center mt-4">
            <SecondryBtn />
          </div>

        <FadeUpOnScroll />
        </div>
      </div>
    </div>
  );
}

export default Hero