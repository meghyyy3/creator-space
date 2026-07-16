function About() {
  return (
    <section
      id="about"
      className="py-24 px-10"
      style={{
        background: "#F8F1EC",
      }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Left */}

        <div>

          <h2
            className="text-4xl font-bold"
            style={{
              color: "#5A4A42",
            }}
          >
            About Creator's Space 🌸
          </h2>

          <p
            className="mt-6 text-lg leading-8"
            style={{
              color: "#7B6F68",
            }}
          >
            Creator's Space is an all-in-one platform built to help content
            creators organize, manage, and grow their creative journey.
          </p>

          <p
            className="mt-5 text-lg leading-8"
            style={{
              color: "#7B6F68",
            }}
          >
            From planning content and managing brand collaborations to tracking
            revenue, organizing assets, and building a professional portfolio,
            everything is available in one beautiful workspace.
          </p>

          <button
            className="mt-8 px-8 py-4 rounded-full text-white font-semibold"
            style={{
              background: "#D8A7B1",
            }}
          >
            Start Creating
          </button>

        </div>

        {/* Right */}

        <div
          className="rounded-3xl p-10 shadow-sm"
          style={{
            background: "#FFFFFF",
          }}
        >

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <span className="text-4xl">🤖</span>
              <div>
                <h3 className="font-bold text-xl">AI Studio</h3>
                <p>Create captions, hooks and content ideas.</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-4xl">📅</span>
              <div>
                <h3 className="font-bold text-xl">Content Planning</h3>
                <p>Stay consistent with your posting schedule.</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-4xl">💰</span>
              <div>
                <h3 className="font-bold text-xl">Revenue Tracking</h3>
                <p>Monitor your creator earnings with ease.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;