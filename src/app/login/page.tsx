"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const [ButtonDisabled, setButtonDisabled] = React.useState(false);
  const [Loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      setButtonDisabled(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login successful:", response.data);
      router.push("/profile");
    } catch (error) {
      console.log("Login failed:", error);
    } finally {
      setButtonDisabled(false);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{Loading ? "Loading..." : "Login"}</h1>
      <hr />
      <label htmlFor="email">email</label>
      <input
        className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        id="email"
        type="text"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />
      <label htmlFor="password">password</label>
      <input
        className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button
        className="p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        onClick={onLogin}
      >
        {ButtonDisabled ? "Logging in..." : "Login"}
      </button>
      <Link href="/signup">Visit SignUp Page</Link>
    </div>
  );
}
