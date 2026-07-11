import { FaArrowRight } from "react-icons/fa";

function CTA() {
  return (
    <section className="py-28 bg-gradient-to-r from-cyan-900 via-slate-900 to-purple-900 relative overflow-hidden">

      <div className="absolute -top-32 -left-32 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div
        className="max-w-5xl mx-auto px-6 text-center relative z-10"
        data-aos="zoom-in"
      >

        <h2 className="text-5xl md:text-6xl font-black">

          Ready For The

          <span className="text-cyan-400"> Future?</span>

        </h2>

        <p className="mt-8 text-xl text-gray-300 leading-8 max-w-3xl mx-auto">

          Join CYBORG-X and discover how Artificial Intelligence,
          Robotics and Cyber Technology are shaping tomorrow's world.

        </p>

        <button
          className="mt-10 inline-flex items-center gap-3 bg-cyan-400 text-black px-10 py-5 rounded-xl font-bold hover:bg-cyan-300 hover:scale-110 hover:shadow-[0_0_30px_#22d3ee] transition-all duration-300"
        >

          Explore The Future

          <FaArrowRight />

        </button>

      </div>

    </section>
  );
}

export default CTA;