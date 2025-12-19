import React, { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

function Profile() {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async () => {
    auth.onAuthStateChanged(async (user) => {
      console.log(user);

      if (user) {
        try {
          const docRef = doc(db, "Users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserDetails(docSnap.data());
            console.log(docSnap.data());
          } else {
            // Fallback to Firebase Auth user info if Firestore document doesn't exist
            console.log("User document not found in Firestore, using Auth data");
            setUserDetails({
              email: user.email,
              firstName: user.displayName || user.email.split('@')[0],
              photo: user.photoURL || "",
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          // Use Auth data as fallback on error
          setUserDetails({
            email: user.email,
            firstName: user.displayName || user.email.split('@')[0],
            photo: user.photoURL || "",
          });
        }
      } else {
        console.log("User is not logged in");
        window.location.href = "/login";
      }
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  async function handleLogout() {
    try {
      await auth.signOut();
      window.location.href = "/login";
      console.log("User logged out successfully!");
    } catch (error) {
      console.error("Error logging out:", error.message);
    }
  }
  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : userDetails ? (
        <>
          {userDetails.photo && (
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img
                src={userDetails.photo}
                width={"40%"}
                style={{ borderRadius: "50%" }}
                alt="Profile"
              />
            </div>
          )}
          <h3>Welcome {userDetails.firstName} 🙏🙏</h3>
          <div>
            <p>Email: {userDetails.email}</p>
            <p>First Name: {userDetails.firstName}</p>
            {/* <p>Last Name: {userDetails.lastName}</p> */}
          </div>
          <button className="btn btn-primary" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <p>No user data found. <a href="/login">Login</a></p>
      )}
    </div>
  );
}
export default Profile;
