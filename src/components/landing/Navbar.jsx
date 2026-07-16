import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-6">

      {/* Logo */}

      <Link to="/" className="flex items-center gap-2">

        <span className="text-3xl">
          🌸
        </span>

        <h1
          className="text-2xl font-bold"
          style={{
            color:"#5A4A42",
          }}
        >
          Creators Space
        </h1>

      </Link>


      {/* Navigation Links */}

      <ul className="hidden md:flex items-center gap-8 text-lg">

        <li className="cursor-pointer hover:text-pink-500 transition">
          <a href="#home">
            Home
          </a>
        </li>


        <li className="cursor-pointer hover:text-pink-500 transition">
          <a href="#features">
            Features
          </a>
        </li>


        <li className="cursor-pointer hover:text-pink-500 transition">
          <a href="#about">
            About
          </a>
        </li>


        <li className="cursor-pointer hover:text-pink-500 transition">
          <a href="#contact">
            Contact
          </a>
        </li>

      </ul>


      {/* Buttons */}

      <div className="hidden md:flex gap-4">

        <Link
          to="/login"
          className="px-5 py-2 rounded-full transition"
          style={{
            background:"#EADFD3",
            color:"#5A4A42",
          }}
        >
          Login
        </Link>


        <Link
          to="/signup"
          className="px-5 py-2 rounded-full shadow-md hover:scale-105 transition"
          style={{
            background:"#D8A7B1",
            color:"white",
          }}
        >
          Sign Up
        </Link>

      </div>


      {/* Mobile Menu */}

      <div className="md:hidden text-2xl">
        ☰
      </div>


    </nav>
  );
}

export default Navbar;