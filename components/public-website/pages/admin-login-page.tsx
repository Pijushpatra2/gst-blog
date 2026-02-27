"use client";

import { Button } from "@/components/ui/button";
import type React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { API } from "@/lib/api";
import { useApp } from "../../app-provider";

interface AdminLoginPageProps {
  onLogin: (isAdmin?: boolean) => void;
}

export default function AdminLoginPage({ onLogin }: AdminLoginPageProps) {
  const { dispatch } = useApp();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email and password are required!");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/admin/login", {
        email,
        password,
      });

      console.log("✅ Admin Login Response:", res.data);

      // ✅ If token exists → go dashboard
      if (res.data.success && res.data.accessToken) {
        localStorage.setItem("admin_token", res.data.accessToken);

        dispatch({
          type: "SET_USER",
          payload: {
            id: res.data.admin?.id,
            name: res.data.admin?.name,
            email: res.data.admin?.email,
            role: res.data.admin?.role,
          } as any,
        });

        dispatch({ type: "SET_LOGGED_IN", payload: true });
        dispatch({ type: "SET_VIEW", payload: "admin-dashboard" });

        onLogin(true);

        alert("Admin login successful 🚀");
        router.push("/admin");
        return;
      }

      // ✅ If token not exists → go OTP page
      if (res.data.success && res.data.isVerified === false) {
        localStorage.setItem("otp_email", email);

        alert("OTP sent to your email. Please verify.");
        router.push("/admin-verify-otp");
        return;
      }

      alert(res.data.message || "Login failed");
    } catch (error: any) {
      console.error("❌ Admin Login Error:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Access</h1>
          <p className="text-muted-foreground">Sign in to admin dashboard</p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Admin Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@blog.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing In..." : "Sign In as Admin"}
          </Button>
        </form>

        <Button
          variant="outline"
          className="w-full text-sm bg-transparent"
          onClick={() => router.push("/login")}
        >
          Back to User Login
        </Button>
      </div>
    </div>
  );
}
