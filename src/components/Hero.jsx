import hero from "../assets/hero.png";
import { FaArrowRight, FaPlay } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#020617] via-[#071326] to-black overflow-hidden pt-24"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Side */}
        <div data-aos="fade-right">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500 text-cyan-300 text-sm font-semibold tracking-wider">
            NEXT GENERATION AI
          </span>

          <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
            The Future Is
            <br />
            <span className="text-cyan-400 drop-shadow-[0_0_15px_#22d3ee]">
              CYBORG-X
            </span>
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-8 max-w-xl">
            Experience the evolution of Artificial Intelligence, robotics,
            neural interfaces, and cybernetic technology. Discover the next
            generation where humans and intelligent machines work together.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="flex items-center gap-3 px-8 py-4 bg-cyan-400 text-black rounded-xl font-bold hover:bg-cyan-300 hover:shadow-[0_0_25px_#22d3ee] transition-all duration-300">
              Explore Now
              <FaArrowRight />
            </button>

            <button className="flex items-center gap-3 px-8 py-4 border border-cyan-400 rounded-xl text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all duration-300">
              <FaPlay />
              Watch Demo
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-cyan-400">250+</h2>
              <p className="text-gray-400 mt-2">AI Projects</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-cyan-400">1M+</h2>
              <p className="text-gray-400 mt-2">Users</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-cyan-400">99.9%</h2>
              <p className="text-gray-400 mt-2">Security</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center" data-aos="fade-left">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-3xl"></div>

            <img
              src={hero}
              alt="Cyborg"
              className="relative w-full max-w-lg drop-shadow-[0_0_40px_#22d3ee] hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;