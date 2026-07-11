import { FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Dr. Alex Morgan",
      role: "AI Research Scientist",
      initials: "AM",
      review:
        "CYBORG-X showcases an impressive vision of how Artificial Intelligence can transform the future. The interface is modern, intuitive, and engaging.",
    },
    {
      name: "Sophia Chen",
      role: "Robotics Engineer",
      initials: "SC",
      review:
        "The futuristic design and smooth animations create a premium user experience. This project demonstrates creativity and strong frontend skills.",
    },
    {
      name: "David Kim",
      role: "Technology Consultant",
      initials: "DK",
      review:
        "Excellent cyberpunk aesthetics with responsive design and clean UI. A great demonstration of modern React development.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-28 bg-gradient-to-b from-[#020617] to-[#030712]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Testimonials
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            What Experts
            <span className="text-cyan-400"> Say</span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto">
            Industry professionals appreciate the futuristic vision,
            responsive design, and cyberpunk-inspired interface.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (

            <div
              key={index}
              data-aos="flip-left"
              data-aos-delay={index * 150}
              className="group bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_40px_#22d3ee] transition-all duration-500"
            >

              <div className="flex gap-1 text-yellow-400 mb-6">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-300 leading-8 italic">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 mt-8">

                <div className="w-14 h-14 rounded-full bg-cyan-400 text-black font-bold flex items-center justify-center text-lg">

                  {item.initials}

                </div>

                <div>

                  <h3 className="font-bold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-cyan-400 text-sm">
                    {item.role}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;