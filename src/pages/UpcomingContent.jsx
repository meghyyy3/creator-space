import { Navigate } from "react-router-dom";


function UpcomingContent() {


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if(!user){

    return <Navigate to="/login" replace />;

  }



  const plans =

    JSON.parse(
      localStorage.getItem("contentPlans")
    ) || [];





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

        📅 Upcoming Content

      </h1>




      <p

        className="mt-3"

        style={{
          color:"#7B6F68"
        }}

      >

        Manage your scheduled creator content.

      </p>






      <div

        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"

      >



        {

          plans.length === 0 ?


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

                No scheduled content yet ✨

              </h2>


              <p

                className="mt-3"

                style={{
                  color:"#7B6F68"
                }}

              >

                Add posts from Content Planner.

              </p>


            </div>

          )

          :



          plans.map((item,index)=>(


            <div

              key={item.id}

              className="rounded-3xl p-7"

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



              <div className="text-5xl">

                📅

              </div>



              <h2

                className="text-2xl font-bold mt-5"

                style={{
                  color:"#5A4A42"
                }}

              >

                {item.title}

              </h2>



              <p className="mt-3">

                Platform:
                <b> {item.platform}</b>

              </p>




              <p>

                Status:
                <b> {item.status}</b>

              </p>




              <p>

                Date:
                <b> {item.date}</b>

              </p>




            </div>


          ))

        }



      </div>



    </div>


  );

}


export default UpcomingContent;