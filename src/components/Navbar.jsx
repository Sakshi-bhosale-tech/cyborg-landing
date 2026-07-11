import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md border-b border-cyan-500">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <div className="flex items-center gap-3">

          <FaRobot
            className="text-cyan-400 text-3xl animate-pulse"
          />

          <h1 className="text-3xl font-black tracking-widest text-cyan-400 drop-shadow-[0_0_15px_#22d3ee]">

            CYBORG-X

          </h1>

        </div>

        <ul className="hidden md:flex gap-8 font-semibold">

          <li>
            <a href="#home" className="hover:text-cyan-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#features" className="hover:text-cyan-400 duration-300">
              Features
            </a>
          </li>

          <li>
            <a href="#technology" className="hover:text-cyan-400 duration-300">
              Technology
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-cyan-400 duration-300">
              Gallery
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-cyan-400 duration-300">
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;