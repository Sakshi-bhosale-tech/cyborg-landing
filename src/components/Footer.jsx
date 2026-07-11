import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaRobot
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black border-t border-cyan-500 py-16"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>

            <div className="flex items-center gap-3">

              <FaRobot className="text-cyan-400 text-3xl"/>

              <h2 className="text-3xl font-black text-cyan-400">

                CYBORG-X

              </h2>

            </div>

            <p className="mt-6 text-gray-400 leading-7">

              CYBORG-X is a futuristic concept showcasing the power of Artificial Intelligence,
              Robotics and Human-Machine collaboration.

            </p>

          </div>

          <div>

            <h3 className="text-2xl font-bold mb-5">

              Quick Links

            </h3>

            <div className="flex flex-col gap-3 text-gray-400">

              <a href="#home" className="hover:text-cyan-400">Home</a>

              <a href="#features" className="hover:text-cyan-400">Features</a>

              <a href="#technology" className="hover:text-cyan-400">Technology</a>

              <a href="#gallery" className="hover:text-cyan-400">Gallery</a>

            </div>

          </div>

          <div>

            <h3 className="text-2xl font-bold mb-5">

              Connect

            </h3>

            <div className="flex gap-6 text-3xl">

              <a href="#" className="hover:text-cyan-400">
                <FaGithub/>
              </a>

              <a href="#" className="hover:text-cyan-400">
                <FaLinkedin/>
              </a>

              <a href="#" className="hover:text-cyan-400">
                <FaInstagram/>
              </a>

            </div>

          </div>

        </div>

        <hr className="border-cyan-500 my-10"/>

        <p className="text-center text-gray-500">

          © 2026 CYBORG-X • Designed with React & Tailwind CSS

        </p>

      </div>

    </footer>
  );
}

export default Footer;