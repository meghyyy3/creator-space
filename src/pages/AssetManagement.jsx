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

function AssetManagement() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const [assets, setAssets] = useState([]);

  const [assetName, setAssetName] = useState("");

  const [assetType, setAssetType] =
    useState("Image");



  useEffect(() => {

    if (!user?.uid) return;

    const unsubscribe = onSnapshot(

      collection(
        db,
        "users",
        user.uid,
        "assets"
      ),

      (snapshot) => {

        const assetList =
          snapshot.docs.map((doc) => ({

            id: doc.id,

            ...doc.data()

          }));

        setAssets(assetList);

      }

    );

    return () => unsubscribe();

  }, [user?.uid]);





  const addAsset = async () => {

    if (!assetName) {

      alert("Please enter an asset name.");

      return;

    }

    try {

      await addDoc(

        collection(
          db,
          "users",
          user.uid,
          "assets"
        ),

        {

          name: assetName,

          type: assetType,

          date:
            new Date().toLocaleDateString(),

          createdAt:
            new Date()

        }

      );

     await addActivity(
        `Uploaded asset: ${assetName}`
      );

      setAssetName("");

      setAssetType("Image");

    }

    catch(error){

      console.log(error);

      alert(error.message);

    }

  };





  const deleteAsset = async (id) => {

    try{

      await deleteDoc(

        doc(

          db,

          "users",

          user.uid,

          "assets",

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

        background:"#FAF7F2",

      }}

    >




      <h1

        className="text-4xl font-bold"

        style={{

          color:"#5A4A42",

        }}

      >

        Asset Management 📁

      </h1>






      <p

        className="mt-2"

        style={{

          color:"#7B6F68",

        }}

      >

        Organize and manage your creator resources.

      </p>








      <div

        className="mt-10 bg-white rounded-3xl p-8 shadow-sm"

      >




        <h2

          className="text-2xl font-bold"

          style={{

            color:"#5A4A42",

          }}

        >

          Add New Asset

        </h2>







        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">





          <input


            value={assetName}


            onChange={(e)=>setAssetName(e.target.value)}


            placeholder="Asset Name"


            className="p-4 rounded-xl border outline-none"


          />







          <select


            value={assetType}


            onChange={(e)=>setAssetType(e.target.value)}


            className="p-4 rounded-xl border"


          >


            <option>
              Image
            </option>


            <option>
              Video
            </option>


            <option>
              Document
            </option>


          </select>







          <button


            onClick={addAsset}


            className="rounded-xl text-white font-semibold"


            style={{

              background:"#D8A7B1",

            }}


          >

            Add Asset


          </button>





        </div>



      </div>









      <div className="mt-10">





        <h2

          className="text-3xl font-bold"

          style={{

            color:"#5A4A42",

          }}

        >

          Your Assets

        </h2>







        <div

          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"

        >





          {

            assets.map((asset)=>(




              <div


                key={asset.id}


                className="bg-white rounded-3xl p-6 shadow-sm"


              >





                <div className="text-5xl">


                  {

                    asset.type==="Image"

                    ? "🖼️"

                    : asset.type==="Video"

                    ? "🎥"

                    : "📄"

                  }


                </div>







                <h3


                  className="text-xl font-bold mt-5"


                  style={{

                    color:"#5A4A42",

                  }}


                >

                  {asset.name}


                </h3>







                <p

                  className="mt-2"

                  style={{

                    color:"#7B6F68",

                  }}

                >

                  {asset.type}

                </p>







                <p

                  className="text-sm mt-1"

                  style={{

                    color:"#7B6F68",

                  }}

                >

                  Added: {asset.date}

                </p>







                <button


                  onClick={()=>deleteAsset(asset.id)}


                  className="mt-5 px-5 py-2 rounded-xl"


                  style={{

                    background:"#F7EEE9",

                    color:"#5A4A42",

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


export default AssetManagement;