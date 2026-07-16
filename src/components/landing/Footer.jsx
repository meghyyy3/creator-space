function Footer() {
  return (
    <footer
      id="contact"
      className="px-8 lg:px-20 py-12 mt-10"
      style={{
        background: "#F7EEE9",
      }}
    >

      <div className="flex flex-col md:flex-row justify-between gap-8">

        {/* Logo */}

        <div>

          <h2
            className="text-2xl font-bold"
            style={{
              color:"#5A4A42",
            }}
          >
            🌸 Creators Space
          </h2>

          <p
            className="mt-3 max-w-sm"
            style={{
              color:"#7B6F68",
            }}
          >
            A creative workspace designed to help creators
            plan, organize and grow.
          </p>

        </div>


        {/* Links */}

        <div className="flex gap-12">

          <div>

            <h3
              className="font-bold"
              style={{
                color:"#5A4A42",
              }}
            >
              Product
            </h3>

            <p className="mt-3">Features</p>
            <p className="mt-2">Login</p>
            <p className="mt-2">Sign Up</p>

          </div>


          <div>

            <h3
              className="font-bold"
              style={{
                color:"#5A4A42",
              }}
            >
              Social
            </h3>

            <p className="mt-3">Instagram</p>
            <p className="mt-2">YouTube</p>
            <p className="mt-2">LinkedIn</p>

          </div>

        </div>

      </div>


      <div
        className="mt-10 pt-6 text-center border-t"
      >
        <p
          style={{
            color:"#7B6F68",
          }}
        >
          © 2026 Creators Space. All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;