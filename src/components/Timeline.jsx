import { FaUser, FaMicrochip, FaRobot } from "react-icons/fa";

function Timeline() {
  const timeline = [
    {
      year: "2025",
      title: "Human Intelligence",
      icon: <FaUser />,
      description:
        "Artificial Intelligence begins assisting humans in education, healthcare, and scientific research.",
    },
    {
      year: "2035",
      title: "Neural Integration",
      icon: <FaMicrochip />,
      description:
        "Brain-computer interfaces allow seamless interaction between humans and intelligent systems.",
    },
    {
      year: "2050",
      title: "Cyborg Evolution",
      icon: <FaRobot />,
      description:
        "Humans and machines evolve together, creating a smarter and more connected civilization.",
    },
  ];

  return (
    <section
      id="timeline"
      className="py-28 bg-gradient-to-b from-[#030712] to-[#020617]"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Evolution
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Evolution
            <span className="text-cyan-400"> Timeline</span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto leading-8">
            Discover the journey from traditional human intelligence to the
            future of cybernetic evolution.
          </p>

        </div>

        <div className="relative">

          <div className="absolute left-8 top-0 bottom-0 w-1 bg-cyan-500 rounded-full"></div>

          {timeline.map((item, index) => (

            <div
              key={index}
              data-aos="fade-up"
              className="relative flex items-start gap-8 mb-16"
            >

              <div className="relative z-10 w-16 h-16 rounded-full bg-cyan-500 text-black flex items-center justify-center text-3xl shadow-[0_0_25px_#22d3ee]">

                {item.icon}

              </div>

              <div className="bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 flex-1 hover:border-cyan-400 hover:shadow-[0_0_35px_#22d3ee] hover:-translate-y-2 transition-all duration-500">

                <span className="text-cyan-400 font-bold text-xl">
                  {item.year}
                </span>

                <h3 className="text-3xl font-bold mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Timeline;