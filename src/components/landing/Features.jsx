function Features() {

  const features = [

    {
      icon: "📅",
      title: "Content Calendar",
      description:
        "Plan, schedule and organize your posts across platforms.",
    },

    {
      icon: "🤖",
      title: "AI Caption Generator",
      description:
        "Create captions, hooks and content ideas instantly.",
    },

    {
      icon: "🤝",
      title: "Brand Deal Tracker",
      description:
        "Manage collaborations, deadlines and partnerships.",
    },

    {
      icon: "💰",
      title: "Revenue Analytics",
      description:
        "Track your earnings and understand your growth.",
    },

    {
      icon: "📁",
      title: "Asset Manager",
      description:
        "Store and organize your creative files in one place.",
    },

  ];


  return (

    <section
      id="features"
      className="px-8 lg:px-20 py-20"
    >

      <div className="text-center">

        <span
          className="px-4 py-2 rounded-full text-sm"
          style={{
            background: "#EADFD3",
            color: "#5A4A42",
          }}
        >
          ✨ Features
        </span>

        <h2
          className="text-4xl lg:text-5xl font-bold mt-6"
          style={{
            color: "#5A4A42",
          }}
        >
          Everything Creators Need
        </h2>

        <p
          className="mt-4 text-lg"
          style={{
            color: "#7B6F68",
          }}
        >
          One space to manage your entire creator journey.
        </p>

      </div>


      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

        {

          features.map((feature,index)=>(

            <div
              key={index}
              className="rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
              style={{
                background:"#FFFFFF",
              }}
            >

              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3
                className="text-2xl font-bold mt-6"
                style={{
                  color:"#5A4A42",
                }}
              >
                {feature.title}
              </h3>

              <p
                className="mt-4"
                style={{
                  color:"#7B6F68",
                }}
              >
                {feature.description}
              </p>

            </div>

          ))

        }

      </div>

    </section>

  );

}

export default Features;