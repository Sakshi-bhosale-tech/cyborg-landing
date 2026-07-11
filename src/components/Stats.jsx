import {
  FaBrain,
  FaRobot,
  FaShieldAlt,
  FaMicrochip,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      number: "250+",
      title: "AI Models",
      icon: <FaBrain />,
    },
    {
      number: "1M+",
      title: "Global Users",
      icon: <FaRobot />,
    },
    {
      number: "99.9%",
      title: "Security",
      icon: <FaShieldAlt />,
    },
    {
      number: "2050",
      title: "Future Vision",
      icon: <FaMicrochip />,
    },
  ];

  return (
    <section className="py-24 bg-[#020617]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              data-aos="zoom-in"
              className="group bg-slate-900/60 backdrop-blur-lg border border-cyan-500/40 rounded-3xl p-8 text-center hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_35px_#22d3ee] transition-all duration-500"
            >

              <div className="text-5xl text-cyan-400 flex justify-center mb-6 group-hover:scale-125 transition duration-500">
                {item.icon}
              </div>

              <h2 className="text-5xl font-black text-white">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-300 tracking-wide">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;