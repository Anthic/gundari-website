import leftbgImage from "../assets/DSCF6522.jpg.webp";
import video from "../assets/video/DJI_0006-new-new.mp4";

export default function LeftSection() {
  return (
    <div className="w-full h-[200vh] relative">
      {" "}
      {/* হাইট বাড়ানো হয়েছে যাতে নিচে ইমেজ থাকে */}
      {/* উপরের ভিডিও পার্ট (এটি প্রথমে দেখা যাবে) */}
      <div className="h-screen w-full flex flex-col relative z-10 bg-[#EAE7E2]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-[60%] object-cover"
        >
          <source src={video} type="video/mp4" />
        </video>
        <div className="p-8">
          <h2 className="text-4xl font-bold">RAW LUXURY</h2>
          <p className="max-w-xs mt-4">
            Gundari is a luxury resort wrapped in nature...
          </p>
        </div>
      </div>
      {/* নিচের BG ইমেজ (ভিডিও উপরে চলে গেলে এটি দেখা যাবে) */}
      <div className="h-screen w-full sticky top-0 -z-10">
        <img
          src={leftbgImage}
          className="w-full h-full object-cover"
          alt="background"
        />
      </div>
    </div>
  );
}
