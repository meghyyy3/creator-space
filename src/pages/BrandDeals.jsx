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

function BrandDeals() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const [deals, setDeals] = useState([]);

  const [brand, setBrand] = useState("");
  const [campaign, setCampaign] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Pending");



  useEffect(() => {

    if (!user?.uid) return;

    const unsubscribe = onSnapshot(

      collection(
        db,
        "users",
        user.uid,
        "brandDeals"
      ),

      (snapshot) => {

        const dealList = snapshot.docs.map((doc) => ({

          id: doc.id,

          ...doc.data()

        }));

        setDeals(dealList);

      }

    );

    return () => unsubscribe();

  }, [user?.uid]);





  const addDeal = async () => {

    if (!brand || !campaign) {

      alert("Please fill all required fields.");

      return;

    }

    try {

      await addDoc(

        collection(
          db,
          "users",
          user.uid,
          "brandDeals"
        ),

        {

          brand,

          campaign,

          amount: Number(amount || 0),

          status,

          created:
            new Date().toLocaleDateString(),

          createdAt:
            new Date()

        }

      );

     await addActivity(
        `Added brand deal with ${brand}`
      );

      setBrand("");
      setCampaign("");
      setAmount("");
      setStatus("Pending");

    }

    catch(error){

      console.log(error);

      alert(error.message);

    }

  };





  const deleteDeal = async (id) => {

    try{

      await deleteDoc(

        doc(

          db,

          "users",

          user.uid,

          "brandDeals",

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

        Brand Deals 🤝

      </h1>





      <p

        className="mt-2"

        style={{
          color:"#7B6F68"
        }}

      >

        Manage collaborations, campaigns and payments.

      </p>








      <div

        className="mt-10 bg-white rounded-3xl p-8 shadow-sm"

      >


        <h2

          className="text-2xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Add Collaboration

        </h2>





        <div

          className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6"

        >




          <input

            placeholder="Brand Name"

            value={brand}

            onChange={(e)=>setBrand(e.target.value)}

            className="p-4 rounded-xl border"

          />





          <input

            placeholder="Campaign Name"

            value={campaign}

            onChange={(e)=>setCampaign(e.target.value)}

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
              Active
            </option>

            <option>
              Completed
            </option>


          </select>






          <button

            onClick={addDeal}

            className="rounded-xl text-white font-semibold"

            style={{
              background:"#D8A7B1"
            }}

          >

            Add Deal

          </button>




        </div>


      </div>








      <div className="mt-10">



        <h2

          className="text-3xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Your Brand Partnerships

        </h2>







        <div

          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

        >




          {

            deals.map((deal)=>(



              <div

                key={deal.id}

                className="bg-white rounded-3xl p-7 shadow-sm"

              >



                <div className="text-5xl">

                  🤝

                </div>





                <h3

                  className="text-2xl font-bold mt-5"

                  style={{
                    color:"#5A4A42"
                  }}

                >

                  {deal.brand}

                </h3>





                <p className="mt-2">

                  {deal.campaign}

                </p>





                <p className="mt-2">

                  Payment: ₹{deal.amount || 0}

                </p>





                <p className="mt-2">

                  Status: {deal.status}

                </p>






                <button

                  onClick={()=>
                    deleteDeal(deal.id)
                  }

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


export default BrandDeals;