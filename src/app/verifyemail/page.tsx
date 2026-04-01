"use client";
import axios from "axios";
import { verify } from "crypto";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function VerifyEmail() {
  const [token, setToken] = useState("");
  const [verfied, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyEmail = async () => {
    try {
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(true);
      console.log(error.response.data);
    }
  };
  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, [token]);
  useEffect(() => {
    if (token.length > 0) {
      verifyEmail();
    }
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold">Verify Email</h1>
      <h2>{token ? `Token: ${token}` : "No token found"}</h2>
      {verfied && (
        <p className="text-green-500">Email verified successfully!</p>
      )}
      <Link href="/login" className="text-blue-500 hover:underline">
        Go back to LOGIN
      </Link>
      {error && <p className="text-red-500">Failed to verify email.</p>}
    </div>
  );
}
