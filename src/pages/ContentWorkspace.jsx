import { useState } from "react";
import { Navigate } from "react-router-dom";


function ContentWorkspace() {


  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));


  if(!user){

    return <Navigate to="/login" replace />;

  }



  const [contents,setContents] = useState(

    JSON.parse(
      localStorage.getItem("contents")
    ) || []

  );



  const [title,setTitle] = useState("");

  const [description,setDescription] = useState("");

  const [status,setStatus] = useState("Draft");





  const addContent = ()=>{


    if(!title){

      return;

    }



    const newContent = {


      id:Date.now(),

      title,

      description,

      status,

      date:
      new Date().toLocaleDateString()


    };



    const updated = [

      ...contents,

      newContent

    ];



    setContents(updated);



    localStorage.setItem(

      "contents",

      JSON.stringify(updated)

    );



    setTitle("");

    setDescription("");



  };





  const deleteContent=(id)=>{


    const updated =

      contents.filter(

        item=>item.id!==id

      );


    setContents(updated);


    localStorage.setItem(

      "contents",

      JSON.stringify(updated)

    );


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

        📝 Content Workspace

      </h1>



      <p

        className="mt-2"

        style={{
          color:"#7B6F68"
        }}

      >

        Plan, create and manage your content.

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

          Create New Content

        </h2>




        <input


          value={title}

          onChange={(e)=>
            setTitle(e.target.value)
          }


          placeholder="Content title"

          className="w-full mt-6 p-4 rounded-xl border"

        />





        <textarea


          value={description}

          onChange={(e)=>
            setDescription(e.target.value)
          }


          placeholder="Write your content..."

          className="w-full mt-4 p-4 rounded-xl border h-32"

        />






        <select


          value={status}

          onChange={(e)=>
            setStatus(e.target.value)
          }


          className="mt-4 p-4 rounded-xl border"

        >

          <option>
            Draft
          </option>


          <option>
            Ready
          </option>


          <option>
            Published
          </option>


        </select>





        <button


          onClick={addContent}


          className="block mt-6 px-8 py-4 rounded-xl text-white font-semibold"


          style={{
            background:"#D8A7B1"
          }}


        >

          Save Content

        </button>



      </div>








      <div className="mt-10">


        <h2

          className="text-3xl font-bold"

          style={{
            color:"#5A4A42"
          }}

        >

          Your Drafts

        </h2>





        <div

          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

        >



          {

            contents.map(item=>(


              <div

                key={item.id}

                className="bg-white rounded-3xl p-7"

              >



                <div className="text-5xl">
                  📝
                </div>



                <h3

                  className="text-2xl font-bold mt-4"

                  style={{
                    color:"#5A4A42"
                  }}

                >

                  {item.title}

                </h3>




                <p className="mt-3">

                  {item.description}

                </p>




                <p className="mt-3">

                  Status:
                  <b> {item.status}</b>

                </p>




                <button

                  onClick={()=>
                    deleteContent(item.id)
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


export default ContentWorkspace;