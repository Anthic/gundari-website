import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import secondImage from "../assets/POOL.jpg.webp";

gsap.registerPlugin(ScrollTrigger);

const RightSection = ({ isPinned, triggerRef }) => {
  const imgRef = useRef(null);

  useEffect(() => {
    if (isPinned && triggerRef.current) {
      gsap.to(imgRef.current, {
        scrollTrigger: {
          trigger: triggerRef.current, // পুরো সেকশনটি ট্রিগার হবে
          start: "top top",
          end: "bottom top",
          pin: imgRef.current, // শুধু ইমেজ পার্টটি পিন হবে
          pinSpacing: false,
          scrub: true,
        },
      });
    }
  }, [isPinned, triggerRef]);

  return (
    <div ref={imgRef} className="w-full h-screen relative overflow-hidden">
      <img
        src={secondImage}
        alt="Right Image"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default RightSection;