import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LeftSection from "./components/LeftSection";
import RightSection from "./components/RightSection";
import Navbar from "./components/NavBar";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // স্ক্রল দূরত্ব বাড়ানো হয়েছে যাতে এনিমেশন সময় পায়
          pin: true,     // পুরো কন্টেইনারকে আটকে রাখা হবে
          scrub: 1,      // স্ক্রল এর সাথে এনিমেশন হবে
        },
      });

      // ১. প্রথমে বাম পাশের ভিডিও+টেক্সট উপরে উঠে যাবে (BG ইমেজ বের হবে)
      tl.to(leftRef.current, {
        yPercent: -100, 
        ease: "none",
      })
      // ২. তারপর ডান পাশের ইমেজটি স্ক্রল হবে (বা অন্য কিছু হবে)
      .to(rightRef.current, {
        yPercent: -100,
        ease: "none",
      }, "+=0.5"); // বাম পাশেরটা শেষ হওয়ার পর সামান্য গ্যাপ দিয়ে শুরু হবে

    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="font-poppins overflow-x-hidden">
      <Navbar />
      
      {/* মেইন সেকশন কন্টেইনার */}
      <div ref={containerRef} className="relative flex w-full h-screen overflow-hidden">
        
        {/* বাম পাশ */}
        <div className="w-1/2 h-full relative overflow-hidden">
          <div ref={leftRef} className="h-full w-full">
            <LeftSection />
          </div>
        </div>

        {/* ডান পাশ */}
        <div className="w-1/2 h-full relative overflow-hidden">
          <div ref={rightRef} className="h-full w-full">
            <RightSection />
          </div>
        </div>

      </div>

      {/* নিচের পরবর্তী কন্টেন্ট */}
      <div className="h-screen w-full flex items-center justify-center bg-gray-200">
        <h1 className="text-4xl">Next Experience Starts Here</h1>
      </div>
    </div>
  );
}

export default App;