import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import auth from "../firebase/auth";
import db from "../firebase/firestore";


function Signup() {

  const navigate = useNavigate();


  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState("");



  const handleSignup = async () => {


    if (!fullName || !email || !password) {

      setMessage("Please fill in all fields.");

      setMessageType("error");

      return;

    }



    try {


      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );



      const user = userCredential.user;



      // Save user profile in Firestore

      await setDoc(

        doc(
          db,
          "users",
          user.uid
        ),

        {

          name: fullName,

          email: email,

          createdAt: new Date()

        }

      );




      const userData = {

        name: fullName,

        email: email,

        uid: user.uid

      };




      localStorage.setItem(

        "loggedInUser",

        JSON.stringify(userData)

      );





      setMessage(
        "Account created successfully!"
      );


      setMessageType("success");





      setTimeout(()=>{

        navigate("/dashboard");

      },1200);




    }



    catch(error){


      if(error.code === "auth/email-already-in-use"){


        setMessage(
          "Email is already registered."
        );


      }


      else if(error.code === "auth/weak-password"){


        setMessage(
          "Password should be at least 6 characters."
        );


      }


      else{


        setMessage(
          "Something went wrong."
        );


        console.log(error);

      }



      setMessageType("error");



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

        className="w-full max-w-md rounded-3xl bg-white shadow-xl p-10"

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

            Create Your Account

          </h1>




          <p

            className="mt-2"

            style={{

              color:"#7B6F68",

            }}

          >

            Start your creator journey today.

          </p>



        </div>







        {

          message && (


            <div


              className="mt-6 p-3 rounded-xl text-center font-medium"


              style={{


                background:

                messageType==="success"

                ? "#E8F7ED"

                : "#FDECEC",



                color:

                messageType==="success"

                ? "#2E7D32"

                : "#C62828"


              }}


            >


              {message}


            </div>


          )


        }








        <div className="mt-6 space-y-4">





          <input

            type="text"

            placeholder="Full Name"

            value={fullName}

            onChange={(e)=>

              setFullName(e.target.value)

            }

            className="w-full p-4 rounded-xl border outline-none"

          />







          <input

            type="email"

            placeholder="Email Address"

            value={email}

            onChange={(e)=>

              setEmail(e.target.value)

            }

            className="w-full p-4 rounded-xl border outline-none"

          />







          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>

              setPassword(e.target.value)

            }

            className="w-full p-4 rounded-xl border outline-none"

          />








          <button

            onClick={handleSignup}

            className="w-full py-4 rounded-xl text-white font-semibold hover:scale-105 transition"

            style={{

              background:"#D8A7B1",

            }}

          >

            Create Account

          </button>





        </div>







        <p

          className="text-center mt-6"

          style={{

            color:"#7B6F68",

          }}

        >

          Already have an account?{" "}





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



export default Signup;