import { useState } from "react";
import { Link } from "react-router-dom";

import { sendPasswordResetEmail } from "firebase/auth";
import auth from "../firebase/auth";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async () => {

    setMessage("");

    if (!email) {

      setMessage("Please enter your email.");

      return;

    }

    try {

      await sendPasswordResetEmail(auth, email);

      setMessage(
        "Password reset email sent successfully! Please check your inbox."
      );

      setEmail("");

    }

    catch (error) {

      if (error.code === "auth/user-not-found") {

        setMessage("No account found with this email.");

      }

      else if (error.code === "auth/invalid-email") {

        setMessage("Please enter a valid email address.");

      }

      else {

        setMessage("Failed to send password reset email.");

        console.log(error);

      }

    }

  };

  return (

    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{
        background:"#FAF7F2",
      }}
    >

      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10"
      >

        <div className="text-center">

          <div className="text-5xl">
            🌸
          </div>

          <h1
            className="text-3xl font-bold mt-4"
            style={{
              color:"#5A4A42",
            }}
          >
            Reset Password
          </h1>

          <p
            className="mt-3"
            style={{
              color:"#7B6F68",
            }}
          >
            Enter your registered email.
          </p>

        </div>

        <div className="mt-8">

          <input

            type="email"

            placeholder="Email Address"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            className="w-full p-4 rounded-xl border outline-none"

          />

          <button

            onClick={handleReset}

            className="w-full mt-5 py-4 rounded-xl text-white font-semibold hover:scale-105 transition"

            style={{
              background:"#D8A7B1",
            }}

          >
            Send Reset Link
          </button>

          {

            message && (

              <p
                className="text-center mt-5"
                style={{
                  color:"#7B6F68",
                }}
              >
                {message}
              </p>

            )

          }

        </div>

        <p
          className="text-center mt-6"
          style={{
            color:"#7B6F68",
          }}
        >

          Remember password?{" "}

          <Link

            to="/login"

            className="font-semibold"

            style={{
              color:"#D8A7B1",
            }}

          >
            Login

          </Link>

        </p>

      </div>

    </div>

  );

}

export default ForgotPassword;