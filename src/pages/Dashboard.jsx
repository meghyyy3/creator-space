import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import { collection, onSnapshot } from "firebase/firestore";
import db from "../firebase/firestore";

function Dashboard() {

  const user =
  JSON.parse(localStorage.getItem("loggedInUser"));

  const navigate = useNavigate();
  const location = useLocation();
  const [dashboardData, setDashboardData] = useState({
  portfolio: [],
  contentPlans: [],
  brandDeals: [],
  revenue: [],
  assets: [],
  activities: []
});

useEffect(() => {

  if (!user?.uid) return;

  const unsubPortfolio = onSnapshot(
    collection(db, "users", user.uid, "portfolio"),
    (snapshot) => {
      setDashboardData((prev) => ({
        ...prev,
        portfolio: snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      }));
    }
  );

  const unsubContent = onSnapshot(
    collection(db, "users", user.uid, "contentPlans"),
    (snapshot) => {
      setDashboardData((prev) => ({
        ...prev,
        contentPlans: snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      }));
    }
  );

  const unsubDeals = onSnapshot(
    collection(db, "users", user.uid, "brandDeals"),
    (snapshot) => {
      setDashboardData((prev) => ({
        ...prev,
        brandDeals: snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      }));
    }
  );

  const unsubRevenue = onSnapshot(
    collection(db, "users", user.uid, "revenue"),
    (snapshot) => {
      setDashboardData((prev) => ({
        ...prev,
        revenue: snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      }));
    }
  );

  const unsubAssets = onSnapshot(
    collection(db, "users", user.uid, "assets"),
    (snapshot) => {
      setDashboardData((prev) => ({
        ...prev,
        assets: snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      }));
    }
  );

  return () => {
    unsubPortfolio();
    unsubContent();
    unsubDeals();
    unsubRevenue();
    unsubAssets();
  };

}, [user?.uid]);


  const creatorName =
    user?.name || "Creator";

  const initial =
    creatorName.charAt(0).toUpperCase();

  const hour = new Date().getHours();

  let greeting = "Good Evening 🌙";

  if(hour < 12){

    greeting="Good Morning ☀️";

  }else if(hour < 17){

    greeting="Good Afternoon 🌤️";

  }



  /* -----------------------------
      Dynamic Data
  ------------------------------*/

  const {
  portfolio,
  contentPlans,
  brandDeals,
  revenue,
  assets,
  activities
} = dashboardData;

  const totalRevenue =
    revenue.reduce(

      (sum,item)=>

        sum + Number(item.amount || 0),

      0

    );



  const upcomingPosts =
    contentPlans.filter(

      item=>item.status !== "Published"

    );



  const stats=[

    {

      title:"Portfolio",

      value:portfolio.length,

      icon:"🎨"

    },

    {

      title:"Content",

      value:contentPlans.length,

      icon:"📅"

    },

    {

      title:"Deals",

      value:brandDeals.length,

      icon:"🤝"

    },

    {

      title:"Revenue",

      value:`₹${totalRevenue}`,

      icon:"💰"

    },

    {

      title:"Assets",

      value:assets.length,

      icon:"📁"

    }

  ];



  const studioCards=[

    {

      icon:"🤖",

      title:"AI Studio",

      description:
      "Generate captions, hooks, hashtags and content ideas.",

      path:"/ai-studio"

    },

    {

      icon:"📝",

      title:"Content Workspace",

      description:
      "Create, edit and organize your drafts.",

      path:"/content-workspace"

    },

    {

      icon:"📁",

      title:"Asset Management",

      description:
      "Manage creator resources.",

      path:"/assets"

    },

    {

      icon:"🤝",

      title:"Brand Deals",

      description:
      "Track collaborations.",

      path:"/brand-deals"

    },

    {

      icon:"💰",

      title:"Revenue Tracker",

      description:
      "Track creator income.",

      path:"/revenue"

    },

    {

      icon:"📅",

      title:"Content Planner",

      description:
      "Plan upcoming posts.",

      path:"/content-planner"

    },

    {

      icon:"🎨",

      title:"Portfolio",

      description:
      "Showcase your work.",

      path:"/portfolio"

    }

  ];;






  return (


    <div

      className="flex min-h-screen"

      style={{
        background:"#FAF7F2"
      }}

    >


      <Sidebar />



      <main className="flex-1 p-10">

<div className="flex justify-between items-center">

  <div>

    <h2
      className="text-xl font-semibold"
      style={{
        color:"#7B6F68"
      }}
    >
      {greeting}
    </h2>

    <h1
      className="text-5xl font-bold mt-2"
      style={{
        color:"#5A4A42"
      }}
    >
      {creatorName} 🌸
    </h1>

    <p
      className="mt-3 text-lg"
      style={{
        color:"#7B6F68"
      }}
    >
      Consistency brings perfection ✨
    </p>

  </div>

  <div
    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shadow-md"
    style={{
      background:"#D8A7B1",
      color:"white"
    }}
  >
    {initial}
  </div>

</div>


        {/* Header */}


        {/* Dynamic Overview */}

<div className="mt-12 mb-5">

  <h2
    className="text-xl font-semibold"
    style={{
      color:"#5A4A42"
    }}
  >
    📊 Creator Overview
  </h2>

</div>


<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 mt-8">

  {

    stats.map((item,index)=>(

      <div

        key={index}

        className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition"

      >

        <div className="text-3xl">

          {item.icon}

        </div>

        <h3

          className="mt-4 text-2xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          {item.value}

        </h3>

        <p

          className="mt-2"

          style={{
            color:"#7B6F68"
          }}

        >

          {item.title}

        </p>

      </div>

    ))

  }

</div>






        {/* Hero Card */}


        {/* Studio */}



        <div className="mt-14">


          <h2

            className="text-3xl font-bold"

            style={{
              color:"#5A4A42"
            }}

          >

            Your Studio

          </h2>



          <p

            className="mt-2"

            style={{
              color:"#7B6F68"
            }}

          >

            Choose where you'd like to begin.

          </p>



        </div>







        {/* Cards */}



        <div

          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-8"

        >


          {

            studioCards.map((card,index)=>(


              <div

                key={index}

                onClick={()=>{

                  if(card.path){

                    navigate(card.path);

                  }

                }}

                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"

              >



                <div className="flex justify-between">


                  <span className="text-5xl">

                    {card.icon}

                  </span>



                  <span

                    className="text-2xl"

                    style={{
                      color:"#D8A7B1"
                    }}

                  >

                    →

                  </span>


                </div>





                <h3

                  className="text-2xl font-bold mt-6"

                  style={{
                    color:"#5A4A42"
                  }}

                >

                  {card.title}

                </h3>




                <p

                  className="mt-3 leading-7"

                  style={{
                    color:"#7B6F68"
                  }}

                >

                  {card.description}

                </p>



              </div>


            ))

          }


        </div>





      </main>



    </div>


  );

}


export default Dashboard;