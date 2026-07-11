import {
  FaBrain,
  FaRobot,
  FaEye,
  FaShieldAlt,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaBrain />,
      title: "Artificial Intelligence",
      desc: "Powerful AI algorithms capable of learning, adapting, and solving complex problems in real time.",
    },
    {
      icon: <FaRobot />,
      title: "Smart Robotics",
      desc: "Next-generation robotic systems designed to collaborate seamlessly with humans.",
    },
    {
      icon: <FaEye />,
      title: "Cyber Vision",
      desc: "Advanced computer vision technology for intelligent monitoring and enhanced perception.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quantum Security",
      desc: "Future-ready cybersecurity with intelligent protection against evolving digital threats.",
    },
  ];

  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-[#020617] to-[#071326]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Features
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Why Choose
            <span className="text-cyan-400"> CYBORG-X?</span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-8">
            Explore cutting-edge innovations that redefine human potential
            through artificial intelligence, robotics, and cybernetic systems.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_40px_#22d3ee] transition-all duration-500"
            >

              <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-4xl mb-8 group-hover:rotate-12 group-hover:scale-110 transition duration-500">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mb-4">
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

export default Features;