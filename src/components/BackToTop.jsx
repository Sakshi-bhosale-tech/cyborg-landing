import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 400)
        setShow(true);
      else
        setShow(false);

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    show && (

      <button

        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }

        className="fixed bottom-8 right-8 bg-cyan-400 text-black p-4 rounded-full shadow-[0_0_20px_#22d3ee] hover:scale-110 transition-all z-50"

      >

        <FaArrowUp />

      </button>

    )

  );

}

export default BackToTop;