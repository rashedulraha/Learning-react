import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide ">
        Rashedul build{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          tools for developer
        </span>
      </h1>

      <p
        className=" mt-5 md:mt-10  text-[14px]
       md:text-lg text-center  font-normal text-neutral-500 max-w-3xl md:max-w-4xl"
      >
        DevTools supports a wide range of common web development tasks. Jump
        ahead on this page and explore some of DevTools' key features. Don't
        know where to start or your first time using DevTools?{" "}
        <a href="" className="text-info">
          Watch an intro to DevTools.
        </a>
      </p>
      <div className="flex justify-center my-10 space-x-4 ">
        <a
          href="#"
          className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-4  rounded-md"
        >
          Start for free
        </a>
        <a href="#" className="py-2 px-4 rounded-md border">
          Documentation
        </a>
      </div>

      <div className="flex flex-col md:flex-row w-full mt-5  md:mt-10 justify-center ">
        <video
          autoPlay
          muted
          loop
          className="rounded-lg w-full md:w-1/2 border
         border-orange-700 shadow-orange-400 mx-2 my-4"
        >
          <source src={video1} type="video/mp4" />
          your browser dose not support the video tag.
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-full  md:w-1/2 border
         border-orange-700 shadow-orange-400 mx-2 my-4"
        >
          <source src={video2} type="video/mp4" />
          your browser dose not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
