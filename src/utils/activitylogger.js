import { collection, addDoc } from "firebase/firestore";
import db from "../firebase/firestore";

export async function addActivity(message) {

  const user =
    JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user?.uid) {
    console.log("No user UID found");
    return;
  }

  try {

    await addDoc(

      collection(
        db,
        "users",
        user.uid,
        "activities"
      ),

      {
        message,

        date: new Date().toLocaleDateString(),

        createdAt: new Date()
      }

    );

    console.log("Activity added:", message);

  }

  catch(error) {

    console.log("Activity error:", error);

  }

}