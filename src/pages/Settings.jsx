import { useState } from "react";
import { Navigate } from "react-router-dom";


function Settings() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if (!user) {
    return <Navigate to="/login" replace />;
  }


  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");

  const [category, setCategory] =
    useState(user.category || "Lifestyle");

  const [goal, setGoal] =
    useState(user.goal || "Grow Audience");

  const [platform, setPlatform] =
    useState(user.platform || "Instagram");


  const [message,setMessage] = useState("");



  const saveChanges = () => {


    const updatedUser = {

      ...user,

      name,
      email,
      category,
      goal,
      platform,

    };



    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedUser)
    );



    const users =
      JSON.parse(localStorage.getItem("users")) || [];



    const updatedUsers =
      users.map((item)=>

        item.email === user.email

        ? updatedUser

        : item

      );



    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );



    setMessage(
      "Changes saved successfully ✨"
    );


  };




  return (

    <div

      className="min-h-screen p-10"

      style={{
        background:"#FAF7F2",
      }}

    >



      <h1

        className="text-4xl font-bold"

        style={{
          color:"#5A4A42",
        }}

      >
        Settings ⚙️
      </h1>



      <p

        className="mt-2"

        style={{
          color:"#7B6F68",
        }}

      >
        Manage your creator profile and workspace preferences.

      </p>






      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">



        {/* Profile */}


        <div

          className="bg-white rounded-3xl p-8 shadow-sm"

        >


          <h2

            className="text-2xl font-bold"

            style={{
              color:"#5A4A42",
            }}

          >

            Profile Settings

          </h2>



          <div className="mt-6 space-y-5">



            <input

              value={name}

              onChange={(e)=>setName(e.target.value)}

              placeholder="Full Name"

              className="w-full p-4 rounded-xl border outline-none"

            />



            <input

              value={email}

              onChange={(e)=>setEmail(e.target.value)}

              placeholder="Email Address"

              className="w-full p-4 rounded-xl border outline-none"

            />



          </div>



        </div>







        {/* Security */}


        <div

          className="bg-white rounded-3xl p-8 shadow-sm"

        >


          <h2

            className="text-2xl font-bold"

            style={{
              color:"#5A4A42",
            }}

          >

            Account Security

          </h2>




          <button

            className="mt-6 px-6 py-3 rounded-xl"

            style={{

              background:"#F7EEE9",

              color:"#5A4A42",

            }}

          >

            Change Password

          </button>



          <p

            className="mt-5"

            style={{
              color:"#7B6F68",
            }}

          >

            Keep your creator account secure.

          </p>



        </div>







        {/* Preferences */}



        <div

          className="bg-white rounded-3xl p-8 shadow-sm xl:col-span-2"

        >


          <h2

            className="text-2xl font-bold"

            style={{
              color:"#5A4A42",
            }}

          >

            Creator Preferences

          </h2>



          <div

            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

          >



            <select

              value={category}

              onChange={(e)=>setCategory(e.target.value)}

              className="p-4 rounded-xl border outline-none"

            >

              <option>Lifestyle</option>

              <option>Beauty</option>

              <option>Technology</option>

              <option>Fashion</option>

              <option>Fitness</option>

              <option>Education</option>


            </select>





            <select

              value={goal}

              onChange={(e)=>setGoal(e.target.value)}

              className="p-4 rounded-xl border outline-none"

            >

              <option>Grow Audience</option>

              <option>Brand Collaborations</option>

              <option>Monetization</option>

              <option>Build Portfolio</option>


            </select>





            <select

              value={platform}

              onChange={(e)=>setPlatform(e.target.value)}

              className="p-4 rounded-xl border outline-none"

            >

              <option>Instagram</option>

              <option>YouTube</option>

              <option>LinkedIn</option>

              <option>Multiple Platforms</option>


            </select>




          </div>



        </div>





      </div>







      <button

        onClick={saveChanges}

        className="mt-10 px-10 py-4 rounded-xl text-white font-semibold"

        style={{

          background:"#D8A7B1",

        }}

      >

        Save Changes

      </button>





      {

        message &&

        <p

          className="mt-4"

          style={{
            color:"#7B6F68",
          }}

        >

          {message}

        </p>

      }



    </div>

  );

}


export default Settings;