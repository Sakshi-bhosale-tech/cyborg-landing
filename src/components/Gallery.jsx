import brain from "../assets/neural-brain.png";
import vision from "../assets/cyber-vision.png";
import arm from "../assets/robotic-arm.png";
import city from "../assets/futuristic-city.png";

function Gallery() {
  const gallery = [
    {
      image: brain,
      title: "Neural Brain",
      category: "Artificial Intelligence",
      desc: "Advanced neural processing with AI-powered cognitive computing."
    },
    {
      image: vision,
      title: "Cyber Vision",
      category: "Computer Vision",
      desc: "Smart perception systems capable of understanding the real world."
    },
    {
      image: arm,
      title: "Robotic Arm",
      category: "Robotics",
      desc: "Precision robotic engineering built for the future workforce."
    },
    {
      image: city,
      title: "Future City",
      category: "Smart Cities",
      desc: "Connected intelligent cities driven by AI and automation."
    }
  ];

  return (
    <section
      id="gallery"
      className="py-28 bg-[#020617]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            Gallery
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-4">
            Cyber
            <span className="text-cyan-400"> Showcase</span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-8">
            Explore futuristic innovations that blend Artificial Intelligence,
            robotics, and cybernetic technology into one intelligent future.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {gallery.map((item, index) => (

            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group rounded-3xl overflow-hidden bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 hover:border-cyan-400 hover:-translate-y-3 hover:shadow-[0_0_40px_#22d3ee] transition-all duration-500"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6">

                <span className="text-cyan-400 text-sm uppercase tracking-widest">
                  {item.category}
                </span>

                <h3 className="text-2xl font-bold mt-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Gallery;