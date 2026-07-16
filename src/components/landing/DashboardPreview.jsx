function DashboardPreview() {
  return (
    <section className="px-8 lg:px-20 py-20">

      <div className="text-center mb-12">
        <span
          className="px-4 py-2 rounded-full text-sm font-semibold"
          style={{
            background: "#EADFD3",
            color: "#5A4A42",
          }}
        >
          Product Preview
        </span>

        <h2
          className="text-5xl font-bold mt-6"
          style={{ color: "#5A4A42" }}
        >
          Your Creative Workspace
        </h2>

        <p
          className="mt-4 text-lg"
          style={{ color: "#7B6F68" }}
        >
          Everything you need to organize your content in one place.
        </p>
      </div>

      <div
        className="max-w-6xl mx-auto rounded-[32px] p-8 shadow-xl"
        style={{ background: "#FFFFFF" }}
      >

        <div className="flex gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-red-300"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
          <div className="w-3 h-3 rounded-full bg-green-300"></div>
        </div>

        <div className="grid md:grid-cols-4 gap-5">

          <div className="rounded-2xl p-6 bg-[#FAF7F2]">
            <h3 className="text-lg font-bold">📅 Planner</h3>
            <p className="mt-3 text-sm">Weekly Content Calendar</p>
          </div>

          <div className="rounded-2xl p-6 bg-[#FAF7F2]">
            <h3 className="text-lg font-bold">🤖 AI Studio</h3>
            <p className="mt-3 text-sm">Captions & Ideas</p>
          </div>

          <div className="rounded-2xl p-6 bg-[#FAF7F2]">
            <h3 className="text-lg font-bold">🤝 Brand Deals</h3>
            <p className="mt-3 text-sm">Manage Collaborations</p>
          </div>

          <div className="rounded-2xl p-6 bg-[#FAF7F2]">
            <h3 className="text-lg font-bold">📁 Assets</h3>
            <p className="mt-3 text-sm">Photos, Videos & Files</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;