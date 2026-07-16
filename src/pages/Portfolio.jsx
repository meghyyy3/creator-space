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

function Portfolio() {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Content");
  const [image, setImage] = useState("");

  useEffect(() => {

    if (!user?.uid) return;

    const unsubscribe = onSnapshot(

      collection(db, "users", user.uid, "portfolio"),

      (snapshot) => {

        const portfolioList = snapshot.docs.map((doc) => ({

          id: doc.id,

          ...doc.data()

        }));

        setProjects(portfolioList);

      }

    );

    return () => unsubscribe();

  }, [user?.uid]);



  const addProject = async () => {

  if (!title) {
    alert("Please enter a project title.");
    return;
  }

  try {

    await addDoc(

      collection(db, "users", user.uid, "portfolio"),

      {
        title,
        description,
        category,
        image,
        date: new Date().toLocaleDateString(),
        createdAt: new Date()
      }

    );

   await addActivity(
      `Added portfolio project: ${title}`
    );

    setTitle("");
    setDescription("");
    setImage("");
    setCategory("Content");

    alert("Project added successfully!");

  } catch (error) {

    console.error("Portfolio Error:", error);
    alert(error.message);

  }

};



  const deleteProject = async (id) => {

    await deleteDoc(

      doc(
        db,
        "users",
        user.uid,
        "portfolio",
        id
      )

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
        🎨 Portfolio
      </h1>

      <p
        className="mt-2"
        style={{
          color:"#7B6F68"
        }}
      >
        Showcase your best creator work for brands and collaborations.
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
          Add New Work
        </h2>


        <input
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          placeholder="Project title"
          className="w-full mt-6 p-4 rounded-xl border"
        />


        <textarea
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          placeholder="Describe your work"
          className="w-full mt-4 p-4 rounded-xl border h-32"
        />


        <input
          value={image}
          onChange={(e)=>setImage(e.target.value)}
          placeholder="Image URL"
          className="w-full mt-4 p-4 rounded-xl border"
        />


        <select
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
          className="mt-4 p-4 rounded-xl border"
        >
          <option>Content</option>
          <option>Brand Collaboration</option>
          <option>Campaign</option>
          <option>Personal Project</option>
        </select>


        <button
          onClick={addProject}
          className="mt-6 px-8 py-4 rounded-xl text-white font-semibold"
          style={{
            background:"#D8A7B1"
          }}
        >
          Add Project ✨
        </button>

      </div>



      <div className="mt-10">

        <h2
          className="text-3xl font-bold"
          style={{
            color:"#5A4A42"
          }}
        >
          My Portfolio
        </h2>


        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"
        >

          {

            projects.map(project=>(

              <div
                key={project.id}
                className="bg-white rounded-3xl p-7"
              >

                {

                  project.image &&

                  <img
                    src={project.image}
                    alt="portfolio"
                    className="rounded-2xl h-40 w-full object-cover"
                  />

                }

                <h3
                  className="text-2xl font-bold mt-5"
                  style={{
                    color:"#5A4A42"
                  }}
                >
                  {project.title}
                </h3>

                <p className="mt-3">
                  {project.description}
                </p>

                <p className="mt-3">
                  Category:
                  <b> {project.category}</b>
                </p>

                <button
                  onClick={()=>deleteProject(project.id)}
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

export default Portfolio;