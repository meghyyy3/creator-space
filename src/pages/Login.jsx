import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import auth from "../firebase/auth";
import db from "../firebase/firestore";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");



  const handleLogin = async () => {

    setError("");

    if (!email || !password) {

      setError("Please enter email and password.");

      return;

    }

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      const docRef =
        doc(db, "users", user.uid);

      const docSnap =
        await getDoc(docRef);

      let userData = {

        uid: user.uid,

        email: user.email,

        name: "Creator"

      };

      if (docSnap.exists()) {

        userData = {

          uid: user.uid,

          email: user.email,

          ...docSnap.data()

        };

      }

      localStorage.setItem(

        "loggedInUser",

        JSON.stringify(userData)

      );

      navigate("/dashboard");

    }

    catch (error) {

      if (

        error.code === "auth/invalid-credential" ||

        error.code === "auth/user-not-found" ||

        error.code === "auth/wrong-password"

      ) {

        setError("Invalid email or password.");

      }

      else {

        setError("Login failed.");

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

          <div className="text-4xl">

            🌸

          </div>

          <h1

            className="text-3xl font-bold mt-4"

            style={{

              color:"#5A4A42",

            }}

          >

            Welcome Back

          </h1>

          <p

            className="mt-3"

            style={{

              color:"#7B6F68",

            }}

          >

            Continue creating amazing content.

          </p>

        </div>



        <div className="mt-8">

          <input

            type="email"

            placeholder="Email Address"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            className="w-full p-4 mb-4 rounded-xl border outline-none"

          />



          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

            className="w-full p-4 rounded-xl border outline-none"

          />



          {

            error &&

            <p className="text-red-500 mt-3 text-center">

              {error}

            </p>

          }



          <button

            onClick={handleLogin}

            className="w-full mt-6 py-4 rounded-xl text-white font-semibold hover:scale-105 transition"

            style={{

              background:"#D8A7B1",

            }}

          >

            Login

          </button>



          <Link

            to="/forgot-password"

            className="block text-center mt-4 font-semibold"

            style={{

              color:"#D8A7B1",

            }}

          >

            Forgot Password?

          </Link>

        </div>



        <p

          className="text-center mt-6"

          style={{

            color:"#7B6F68",

          }}

        >

          Don't have an account?{" "}

          <Link

            to="/signup"

            className="font-semibold"

            style={{

              color:"#D8A7B1",

            }}

          >

            Sign Up

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;