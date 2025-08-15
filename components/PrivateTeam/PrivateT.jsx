import React from 'react'
import { SecondryBtn } from '../Button/Buttons';
import {FadeUpOnScroll} from '../Animations/ScrollAnimation'
function PrivateT() {
  return (
    <div>
      <div className="col">
        <div className="text  sm:w-2/4 m-auto mt-3 text-center  leading-3">
          <h5
            className="font-[800] text-[35px] font-[Geist]  p-2"
            data-aos="fade-up"
          >
            Private Communication Built for Teams
          </h5>
          <div className="cd-description prbtns" data-aos="fade-up">
            Connect securely with your team using just your organization’s
            unique access code—no phone numbers, no personal data. Chat, share
            files, and jump on HD video calls - all in one confidential,
            all-in-one platform built for hospitals and large organizations.
          </div>
          <div className="btn mt-3 mb-3 ">
            <SecondryBtn />
          </div>
        </div>
        <div
          className="image w-[98%] m-auto h-[200px] sm:h-[500px] iphone mt-3 "
          data-aos="fade-up"
        ></div>
      </div>
      {/* coding the next sestion here  */}
      {/* <div className="container text-center mt-5">
        <div className="text">
          <div
            className="
          font-[800] text-[35px] font-[Geist]  p-2"
          >
            <span
              className="text-[#F59E0B]
            "
            >
              Built for Impact.
            </span>
            Delivered with Excellence
          </div>

          <div className="col sm:w-[60%] m-auto">
            <div className="text-explain cd-description prbtns ">
              We design and build digital experiences with precision and
              purpose; blending innovative design, robust development, and best
              practices to create solutions that captivate users, drive growth,
              and stand the test of time.
            </div>
          </div>
        </div>

        <div className="container mt-5 h-fit flex gap-4 flex-wrap items-center justify-center ">
          <div
            className="impactCard
          w-[100%] sm:w-[220px]
           h-[400px]
          sm:h-[300px]
          "
          >
            sdsd
          </div>

          <div
            className="impactCard  w-[100%] sm:w-[220px]
           h-[400px]
          sm:h-[300px]"
          >
            sdsd
          </div>
          <div
            className="impactCard
           w-[100%] sm:w-[220px]
           h-[400px]
          sm:h-[300px]
          "
          >
            sdsd
          </div>

          <div
            className="impactCard
           w-[100%] sm:w-[220px]
           h-[400px]
          sm:h-[300px]
          "
          >
            sdsd
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default PrivateT