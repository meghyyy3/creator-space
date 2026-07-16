import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import {
  collection,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";

import db from "../firebase/firestore";

function RecentActivity() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const [activities, setActivities] = useState([]);

  useEffect(() => {

    if (!user?.uid) return;

    const q = query(

      collection(
        db,
        "users",
        user.uid,
        "activities"
      ),

      orderBy("createdAt", "desc")

    );

    const unsubscribe = onSnapshot(

      q,

      (snapshot) => {

        const activityList = snapshot.docs.map((doc) => ({

          id: doc.id,

          ...doc.data()

        }));

        setActivities(activityList);

      }

    );

    return () => unsubscribe();

  }, [user?.uid]);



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

        🔔 Recent Activity

      </h1>

      <p

        className="mt-3"

        style={{
          color:"#7B6F68"
        }}

      >

        View your latest creator actions and updates.

      </p>

      <div className="mt-10 space-y-5">

        {

          activities.length === 0 ?

          (

            <div

              className="bg-white rounded-3xl p-8"

            >

              <h2

                className="text-2xl font-bold"

                style={{
                  color:"#5A4A42"
                }}

              >

                No activity yet ✨

              </h2>

              <p

                className="mt-3"

                style={{
                  color:"#7B6F68"
                }}

              >

                Your actions will appear here.

              </p>

            </div>

          )

          :

          activities.map((item,index)=>(

            <div

              key={item.id}

              className="rounded-3xl p-6"

              style={{

                background:

                [

                  "#F8D7DA",

                  "#FCE4D6",

                  "#E8DFF5",

                  "#DDE8D4"

                ][index % 4]

              }}

            >

              <div className="flex justify-between">

                <p

                  className="text-lg font-semibold"

                  style={{
                    color:"#5A4A42"
                  }}

                >

                  {item.message}

                </p>

                <span

                  style={{
                    color:"#7B6F68"
                  }}

                >

                  {item.date}

                </span>

              </div>

            </div>

          ))

        }

      </div>

    </div>

  );

}

export default RecentActivity;