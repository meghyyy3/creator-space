import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[75vh] flex items-center justify-center px-8 overflow-hidden"
    >

      {/* Floating Stickers */}

      <div className="absolute top-20 left-16 text-4xl animate-bounce">
        🌸
      </div>

      <div className="absolute top-32 right-20 text-4xl">
        📸
      </div>

      <div className="absolute bottom-32 left-24 text-4xl">
        🎀
      </div>

      <div className="absolute bottom-24 right-28 text-4xl animate-bounce">
        ✨
      </div>

      {/* Hero Content */}

      <div className="text-center max-w-4xl">

        <span
          className="px-4 py-2 rounded-full text-sm font-medium"
          style={{
            background: "#EADFD3",
            color: "#5A4A42",
          }}
        >
          ✨ For YouTube, Instagram & Content Creators
        </span>

        <h1
          className="text-5xl lg:text-7xl font-bold mt-8 leading-tight"
          style={{
            color: "#5A4A42",
          }}
        >
          Create.
          <br />
          Organize.
          <br />
          Grow.
        </h1>

        <p
          className="mt-6 text-lg max-w-2xl mx-auto"
          style={{
            color: "#7B6F68",
          }}
        >
          Manage your content, collaborations, analytics and creative workflow
          in one beautiful space.
        </p>

        <Link
          to="/signup"
          className="inline-block mt-8 px-8 py-4 rounded-full text-white font-semibold hover:scale-105 transition"
          style={{
            background: "#D8A7B1",
          }}
        >
          Get Started
        </Link>

      </div>

    </section>
  );
}

export default Hero;