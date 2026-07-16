import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { addActivity } from "../utils/activityLogger";

import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

import db from "../firebase/firestore";

function ContentPlanner() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const [plans, setPlans] = useState([]);

  const [title, setTitle] = useState("");

  const [platform, setPlatform] =
    useState("Instagram");

  const [status, setStatus] =
    useState("Planned");

  const [date, setDate] = useState("");



  useEffect(() => {

    if (!user?.uid) return;

    const unsubscribe = onSnapshot(

      collection(
        db,
        "users",
        user.uid,
        "contentPlans"
      ),

      (snapshot) => {

        const plansList =
          snapshot.docs.map((doc) => ({

            id: doc.id,

            ...doc.data()

          }));

        setPlans(plansList);

      }

    );

    return () => unsubscribe();

  }, [user?.uid]);





  const addPlan = async () => {

    if (!title || !date) {

      alert("Please fill all fields.");

      return;

    }

    try {

      await addDoc(

        collection(
          db,
          "users",
          user.uid,
          "contentPlans"
        ),

        {

          title,

          platform,

          status,

          date,

          createdAt: new Date()

        }

      );

     await addActivity(

        `Scheduled new content: ${title}`

      );

      setTitle("");

      setPlatform("Instagram");

      setStatus("Planned");

      setDate("");

    }

    catch(error){

      console.log(error);

      alert(error.message);

    }

  };






  const deletePlan = async (id) => {

    try{

      await deleteDoc(

        doc(

          db,

          "users",

          user.uid,

          "contentPlans",

          id

        )

      );

    }

    catch(error){

      console.log(error);

      alert(error.message);

    }

  };





return (

  <div

    className="min-h-screen p-10"

    style={{
      background:"#FAF7F2"
    }}

  >

    <h1

      className="text-4xl font-bold"

      style={{
        color:"#5A4A42"
      }}

    >

      📅 Content Planner

    </h1>

    <p

      className="mt-2"

      style={{
        color:"#7B6F68"
      }}

    >

      Plan, schedule and manage your upcoming content.

    </p>



    <div

      className="mt-10 bg-white rounded-3xl p-8"

    >

      <h2

        className="text-2xl font-bold"

        style={{
          color:"#5A4A42"
        }}

      >

        Schedule New Content

      </h2>



      <input

        value={title}

        onChange={(e)=>setTitle(e.target.value)}

        placeholder="Content title"

        className="w-full mt-6 p-4 rounded-xl border"

      />



      <div

        className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4"

      >

        <select

          value={platform}

          onChange={(e)=>setPlatform(e.target.value)}

          className="p-4 rounded-xl border"

        >

          <option>Instagram</option>

          <option>YouTube</option>

          <option>LinkedIn</option>

        </select>



        <select

          value={status}

          onChange={(e)=>setStatus(e.target.value)}

          className="p-4 rounded-xl border"

        >

          <option>Planned</option>

          <option>In Progress</option>

          <option>Published</option>

        </select>



        <input

          type="date"

          value={date}

          onChange={(e)=>setDate(e.target.value)}

          className="p-4 rounded-xl border"

        />

      </div>



      <button

        onClick={addPlan}

        className="mt-6 px-8 py-4 rounded-xl text-white font-semibold"

        style={{
          background:"#D8A7B1"
        }}

      >

        Add To Calendar ✨

      </button>

    </div>





    <div className="mt-10">

      <h2

        className="text-3xl font-bold"

        style={{
          color:"#5A4A42"
        }}

      >

        Upcoming Content

      </h2>



      <div

        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

      >

        {

          plans.map(plan=>(

            <div

              key={plan.id}

              className="bg-white rounded-3xl p-7"

            >

              <div className="text-5xl">

                📅

              </div>



              <h3

                className="text-2xl font-bold mt-4"

                style={{
                  color:"#5A4A42"
                }}

              >

                {plan.title}

              </h3>



              <p className="mt-3">

                Platform:

                <b> {plan.platform}</b>

              </p>



              <p>

                Status:

                <b> {plan.status}</b>

              </p>



              <p>

                Date:

                <b> {plan.date}</b>

              </p>



              <button

                onClick={()=>deletePlan(plan.id)}

                className="mt-5 px-5 py-2 rounded-xl"

                style={{
                  background:"#F7EEE9"
                }}

              >

                Delete

              </button>

            </div>

          ))

        }

      </div>

    </div>

  </div>

);

}

export default ContentPlanner;