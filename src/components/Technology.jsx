import {
  FaBrain,
  FaMicrochip,
  FaRobot,
  FaSatelliteDish,
  FaDatabase,
  FaNetworkWired,
} from "react-icons/fa";

function Technology() {
  const technologies = [
    {
      icon: <FaBrain />,
      title: "Artificial Intelligence",
      desc: "Intelligent algorithms that continuously learn, adapt, and make smarter decisions.",
    },
    {
      icon: <FaRobot />,
      title: "Humanoid Robotics",
      desc: "Advanced robotic systems designed to collaborate naturally with humans.",
    },
    {
      icon: <FaMicrochip />,
      title: "Neural Interface",
      desc: "Brain-computer integration for faster communication and enhanced abilities.",
    },
    {
      icon: <FaSatelliteDish />,
      title: "Cyber Network",
      desc: "Ultra-fast intelligent communication systems connecting future cities.",
    },
    {
      icon: <FaDatabase />,
      title: "Big Data",
      desc: "Powerful data analytics driving intelligent automation and innovation.",
    },
    {
      icon: <FaNetworkWired />,
      title: "Cloud Computing",
      desc: "Scalable cloud infrastructure enabling global AI-powered services.",
    },
  ];

  return (
    <section
      id="technology"
      className="py-28 bg-[#030712]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Technology
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Future
            <span className="text-cyan-400"> Technologies</span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto leading-8">
            CYBORG-X combines cutting-edge technologies that shape the future of
            humanity, creating intelligent, secure, and connected digital
            ecosystems.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {technologies.map((item, index) => (

            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={index * 100}
              className="group bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-cyan-500/30 p-8 hover:-translate-y-4 hover:border-cyan-400 hover:shadow-[0_0_40px_#22d3ee] transition-all duration-500"
            >

              <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 text-4xl mb-8 group-hover:rotate-12 group-hover:scale-110 transition duration-500">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mb-4 text-white">

                {item.title}

              </h3>

              <p className="text-gray-400 leading-7">

                {item.desc}

              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Technology;