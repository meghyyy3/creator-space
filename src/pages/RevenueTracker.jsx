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


function RevenueTracker() {


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if(!user){

    return <Navigate to="/login" replace />;

  }

const [revenues, setRevenues] = useState([]);


  const [source,setSource] = useState("");

  const [amount,setAmount] = useState("");

  const [status,setStatus] = useState("Pending");

  const [date,setDate] = useState("");
  useEffect(() => {

  if (!user?.uid) return;

  const unsubscribe = onSnapshot(

    collection(db, "users", user.uid, "revenue"),

    (snapshot) => {

      const revenueList = snapshot.docs.map((doc) => ({

        id: doc.id,

        ...doc.data()

      }));

      setRevenues(revenueList);

    }

  );

  return () => unsubscribe();

}, [user]);





const addRevenue = async () => {

  if (!source || !amount) {

    return;

  }

  await addDoc(

    collection(db, "users", user.uid, "revenue"),

    {

      source,

      amount: Number(amount),

      status,

      date,

      createdAt: new Date()

    }

  );

 await addActivity(
    `Added revenue entry: ₹${amount}`
  );

  setSource("");
  setAmount("");
  setStatus("Pending");
  setDate("");

};


  const deleteRevenue = async (id) => {

  await deleteDoc(

    doc(
      db,
      "users",
      user.uid,
      "revenue",
      id
    )

  );

};


  const totalRevenue = revenues.reduce(

    (sum,item)=>

      sum + Number(item.amount || 0),

    0

  );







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

        💰 Revenue Tracker

      </h1>




      <p

        className="mt-2"

        style={{
          color:"#7B6F68"
        }}

      >

        Track your creator income and brand payments.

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

          Add Revenue

        </h2>







        <div

          className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6"

        >




          <input

            placeholder="Source / Brand"

            value={source}

            onChange={(e)=>setSource(e.target.value)}

            className="p-4 rounded-xl border"

          />





          <input

            placeholder="Amount ₹"

            value={amount}

            onChange={(e)=>setAmount(e.target.value)}

            className="p-4 rounded-xl border"

          />






          <select

            value={status}

            onChange={(e)=>setStatus(e.target.value)}

            className="p-4 rounded-xl border"

          >

            <option>
              Pending
            </option>

            <option>
              Received
            </option>


          </select>







          <input

            type="date"

            value={date}

            onChange={(e)=>setDate(e.target.value)}

            className="p-4 rounded-xl border"

          />



        </div>






        <button

          onClick={addRevenue}

          className="mt-6 px-8 py-4 rounded-xl text-white font-semibold"

          style={{
            background:"#D8A7B1"
          }}

        >

          Add Revenue ✨

        </button>



      </div>








      <div

        className="mt-10 bg-white rounded-3xl p-8"

      >



        <h2

          className="text-3xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Total Revenue:
          ₹{totalRevenue}

        </h2>



      </div>









      <div className="mt-10">


        <h2

          className="text-3xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Revenue History

        </h2>







        <div

          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

        >



        {

          revenues.map(item=>(



            <div

              key={item.id}

              className="bg-white rounded-3xl p-7"

            >



              <div className="text-5xl">

                💰

              </div>




              <h3

                className="text-2xl font-bold mt-5"

                style={{
                  color:"#5A4A42"
                }}

              >

                {item.source}

              </h3>




              <p className="mt-3">

                Amount:
                <b> ₹{item.amount}</b>

              </p>




              <p>

                Status:
                <b> {item.status}</b>

              </p>




              <p>

                Date:
                <b> {item.date}</b>

              </p>






              <button

                onClick={()=>deleteRevenue(item.id)}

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


export default RevenueTracker;