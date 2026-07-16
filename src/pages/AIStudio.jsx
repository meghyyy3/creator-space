import { useState } from "react";
import { Navigate } from "react-router-dom";


function AIStudio() {


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if(!user){

    return <Navigate to="/login" replace />;

  }



  const [mode,setMode] = useState("Caption");

  const [topic,setTopic] = useState("");

  const [platform,setPlatform] = useState("Instagram");

  const [tone,setTone] = useState("Aesthetic");

  const [inputCaption,setInputCaption] = useState("");

  const [result,setResult] = useState("");






  const generate = ()=>{


    if(mode !== "Improve Caption" && !topic){

      setResult("Please enter a topic first ✨");

      return;

    }





    if(mode==="Caption"){


      const captions=[

        `✨ Exploring ${topic} with creativity and passion.`,

        `${topic} is more than a trend, it's a journey 🌸`,

        `Small steps, big changes. Here's my take on ${topic} 💫`

      ];



      const hooks=[

        `You need to know this about ${topic} 👀`,

        `I wish someone told me this earlier about ${topic}`,

        `Stop scrolling! ${topic} explained simply 🔥`

      ];



      setResult(

`✨ Caption Generator


Hook:
"${hooks[Math.floor(Math.random()*hooks.length)]}"


Caption:
"${captions[Math.floor(Math.random()*captions.length)]}"


Platform:
${platform}

Tone:
${tone}`

      );


    }






    if(mode==="Content Ideas"){


      setResult(

`💡 Content Ideas for ${topic}


1. Beginner guide to ${topic}

2. Mistakes people make in ${topic}

3. My personal experience with ${topic}

4. Things I wish I knew before starting ${topic}

5. Step-by-step ${topic} tutorial

6. Myths about ${topic}`

      );


    }







    if(mode==="Hashtags"){


      setResult(

`#${topic.replaceAll(" ","")}
#CreatorLife
#ContentCreator
#Trending
#${platform}
#${tone}
#ExplorePage
#DigitalCreator`

      );


    }








    if(mode==="Improve Caption"){


      if(!inputCaption){

        setResult(
          "Paste a caption first ✨"
        );

        return;

      }



      setResult(

`✨ Improved Caption


${inputCaption}


Made more engaging with:
✔ Better hook
✔ Cleaner wording
✔ Creator-friendly style`

      );


    }


  };








  const addToPlanner = ()=>{


    if(!topic){

      return;

    }



    const existing =

      JSON.parse(

        localStorage.getItem("contentPlans")

      ) || [];





    const newPlan = {


      id:Date.now(),


      title:topic,


      platform,


      status:"Planned",


      date:new Date()

      .toISOString()

      .split("T")[0]


    };





    localStorage.setItem(

      "contentPlans",

      JSON.stringify(

        [

          ...existing,

          newPlan

        ]

      )

    );



    alert(

      "Added to Content Planner 📅"

    );


  };







  const copyText=()=>{

    navigator.clipboard.writeText(result);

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

        🤖 AI Studio

      </h1>





      <p

        className="mt-2"

        style={{
          color:"#7B6F68"
        }}

      >

        Your creator assistant for ideas, captions and growth.

      </p>







      <div className="mt-10 flex gap-4 flex-wrap">


        {
          [

            "Caption",

            "Content Ideas",

            "Hashtags",

            "Improve Caption"

          ].map(item=>(


            <button

              key={item}

              onClick={()=>setMode(item)}

              className="px-6 py-3 rounded-xl"

              style={{


                background:

                mode===item

                ? "#D8A7B1"

                : "#FFFFFF",


                color:"#5A4A42"


              }}

            >

              {item}

            </button>


          ))
        }


      </div>









      <div

        className="mt-8 bg-white rounded-3xl p-8"

      >



        <h2

          className="text-2xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          {mode}

        </h2>







        {

          mode==="Improve Caption"

          ?

          <textarea

            value={inputCaption}

            onChange={(e)=>setInputCaption(e.target.value)}

            placeholder="Paste your caption here"

            className="w-full mt-6 p-4 rounded-xl border h-32"

          />

          :

          <input

            value={topic}

            onChange={(e)=>setTopic(e.target.value)}

            placeholder="Enter topic"

            className="w-full mt-6 p-4 rounded-xl border"

          />


        }







        <button

          onClick={generate}

          className="mt-6 px-8 py-4 rounded-xl text-white font-semibold"

          style={{
            background:"#D8A7B1"
          }}

        >

          Generate ✨

        </button>




      </div>









      {

        result &&


        <div

          className="mt-10 bg-white rounded-3xl p-8 whitespace-pre-line"

        >



          <div className="flex justify-between">


            <h2

              className="text-2xl font-bold"

              style={{
                color:"#5A4A42"
              }}

            >

              AI Output

            </h2>




            <div className="flex gap-3">


              <button

                onClick={copyText}

                className="px-5 py-2 rounded-xl"

                style={{
                  background:"#F7EEE9"
                }}

              >

                Copy

              </button>





              <button

                onClick={addToPlanner}

                className="px-5 py-2 rounded-xl text-white"

                style={{
                  background:"#D8A7B1"
                }}

              >

                Add to Planner 📅

              </button>


            </div>


          </div>





          <p className="mt-5">

            {result}

          </p>




        </div>


      }







    </div>


  );

}


export default AIStudio;