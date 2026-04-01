"use client";
import Link from "next/link";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<string | null>(null);

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      console.log("Logged out successfully");
      router.push("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const getUserDetails = async () => {
    try {
      const res = await axios.get("/api/users/me");
      console.log(res.data);
      setData(res.data.data._id);
    } catch (error) {
      console.log("Error fetching user", error);
    }
  };

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile Page</h1>
      <hr />

      <h2 className="bg-indigo-500 text-white px-4 py-2 rounded">
        {!data ? (
          "No user data available"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>

      <button
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        onClick={logout}
      >
        Logout
      </button>

      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        onClick={getUserDetails}
      >
        Get User Details
      </button>
    </div>
  );
}
