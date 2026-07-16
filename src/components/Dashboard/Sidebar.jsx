import {
  Home,
  CalendarDays,
  BarChart3,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";


function Sidebar() {


  const navigate = useNavigate();


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  const creatorName =
    user?.name || "Creator";


  const initial =
    creatorName.charAt(0).toUpperCase();



  const today = new Date();


  const days = Array.from(
    { length: 31 },
    (_, i) => i + 1
  );



  const menuItems = [

    {
      name:"Home",
      icon:Home,
      path:"/dashboard"
    },

    {
      name:"Upcoming Content",
      icon:CalendarDays,
      path:"/upcoming-content"
    },

    {
      name:"Insights",
      icon:BarChart3,
      path:"/insights"
    },

    {
      name:"Recent Activity",
      icon:Bell,
      path:"/activity"
    }

  ];



  return (

    <aside

      className="w-80 min-h-screen p-7 flex flex-col"

      style={{
        background:"#F7EEE9"
      }}

    >


      <div className="flex items-center gap-3">

        <span className="text-4xl">
          🌸
        </span>

        <h1
          className="text-2xl font-bold"
          style={{
            color:"#5A4A42"
          }}
        >

          Creators Space

        </h1>

      </div>





      <div

        className="mt-8 p-4 rounded-2xl flex items-center gap-4"

        style={{
          background:"#FFFFFF"
        }}

      >

        <div

          className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"

          style={{
            background:"#D8A7B1",
            color:"white"
          }}

        >

          {initial}

        </div>



        <div>

          <h3
            className="font-bold text-lg"
            style={{
              color:"#5A4A42"
            }}
          >

            {creatorName}

          </h3>


          <p
            className="text-sm"
            style={{
              color:"#7B6F68"
            }}
          >

            Creator

          </p>


        </div>


      </div>






      <div className="mt-8">

        {

          menuItems.map((item,index)=>{


            const Icon=item.icon;


            return (

              <div

                key={index}

                onClick={()=>navigate(item.path)}

                className="flex items-center gap-5 px-5 py-4 rounded-2xl mb-3 cursor-pointer hover:bg-white transition"

              >


                <Icon

                  size={28}

                  style={{
                    color:"#5A4A42"
                  }}

                />



                <span

                  className="text-lg"

                  style={{
                    color:"#5A4A42"
                  }}

                >

                  {item.name}

                </span>


              </div>

            );


          })

        }

      </div>








      {/* Calendar kept unchanged */}

      <div

        className="mt-5 p-5 rounded-2xl"

        style={{
          background:"#FFFFFF"
        }}

      >

        <div className="flex justify-between items-center">


          <h3

            className="font-bold"

            style={{
              color:"#5A4A42"
            }}

          >

            {today.toLocaleString(
              "default",
              {
                month:"long",
                year:"numeric"
              }
            )}

          </h3>



          <CalendarDays

            size={22}

            style={{
              color:"#D8A7B1"
            }}

          />


        </div>





        <div className="grid grid-cols-7 gap-2 mt-4 text-center">


          {

            days.map(day=>(


              <div

                key={day}

                className="w-7 h-7 flex items-center justify-center rounded-full text-sm"

                style={{

                  background:

                    day === today.getDate()

                    ? "#D8A7B1"

                    : "transparent",


                  color:

                    day === today.getDate()

                    ? "white"

                    : "#5A4A42"

                }}

              >

                {day}


              </div>


            ))

          }


        </div>


      </div>







      <div className="mt-auto">


        <div

          onClick={()=>navigate("/settings")}

          className="flex items-center gap-5 px-5 py-4 rounded-2xl cursor-pointer hover:bg-white"

        >

          <Settings size={28}/>

          <span>
            Settings
          </span>

        </div>





        <div

          onClick={()=>{

            localStorage.removeItem("loggedInUser");

            navigate("/login");

          }}

          className="flex items-center gap-5 px-5 py-4 rounded-2xl cursor-pointer hover:bg-white"

        >

          <LogOut size={28}/>

          <span>
            Logout
          </span>

        </div>


      </div>


    </aside>

  );

}


export default Sidebar;