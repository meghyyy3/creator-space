import { Navigate } from "react-router-dom";


function Insights() {


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if(!user){

    return <Navigate to="/login" replace />;

  }



  const contentPlans =

    JSON.parse(
      localStorage.getItem("contentPlans")
    ) || [];



  const portfolio =

    JSON.parse(
      localStorage.getItem("portfolio")
    ) || [];



  const brandDeals =

    JSON.parse(
      localStorage.getItem("brandDeals")
    ) || [];



  const assets =

    JSON.parse(
      localStorage.getItem("assets")
    ) || [];



  const revenue =

    JSON.parse(
      localStorage.getItem("revenue")
    ) || [];






  const cards = [


    {
      title:"Content Planned",
      value:contentPlans.length,
      icon:"📅"
    },


    {
      title:"Portfolio Projects",
      value:portfolio.length,
      icon:"🎨"
    },


    {
      title:"Brand Deals",
      value:brandDeals.length,
      icon:"🤝"
    },


    {
      title:"Assets",
      value:assets.length,
      icon:"📁"
    },


    {
      title:"Revenue Entries",
      value:revenue.length,
      icon:"💰"
    }


  ];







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

        📊 Insights

      </h1>




      <p

        className="mt-3"

        style={{
          color:"#7B6F68"
        }}

      >

        Track your creator growth and performance.

      </p>






      <div

        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"

      >



        {

          cards.map((card,index)=>(


            <div

              key={index}

              className="rounded-3xl p-8"

              style={{

                background:

                [

                  "#F8D7DA",

                  "#FCE4D6",

                  "#E8DFF5",

                  "#DDE8D4",

                  "#FAE8D8"

                ][index]

              }}

            >



              <div className="text-5xl">

                {card.icon}

              </div>




              <h2

                className="text-4xl font-bold mt-5"

                style={{
                  color:"#5A4A42"
                }}

              >

                {card.value}

              </h2>




              <p

                className="mt-2"

                style={{
                  color:"#7B6F68"
                }}

              >

                {card.title}

              </p>




            </div>


          ))

        }


      </div>







      <div

        className="mt-10 bg-white rounded-3xl p-8"

      >


        <h2

          className="text-2xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Creator Summary ✨

        </h2>



        <p

          className="mt-4"

          style={{
            color:"#7B6F68"
          }}

        >

          Keep creating consistently. Your dashboard
          will automatically track your progress.

        </p>


      </div>




    </div>


  );

}


export default Insights;