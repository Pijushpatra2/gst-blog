"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { API } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminVerifyOtpPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const [timer, setTimer] = useState(60);

  useEffect(() => {
    const storedEmail = localStorage.getItem("otp_email");

    if (!storedEmail) {
      alert("No email found. Please login again.");
      router.push("/admin-login");
      return;
    }

    setEmail(storedEmail);
  }, [router]);

  // Timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp) {
      alert("OTP is required");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/admin/verify-otp", {
        email,
        otp,
      });

      console.log("✅ OTP Verify Response:", res.data);

      if (res.data.success && res.data.accessToken) {
        localStorage.setItem("admin_token", res.data.accessToken);
        localStorage.removeItem("otp_email");

        alert("OTP verified successfully 🚀");

        router.push("/admin");
        return;
      }

      alert(res.data.message || "OTP verification failed");
    } catch (error: any) {
      console.error("❌ OTP Verify Error:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendLoading(true);

      const res = await API.post("/admin/resend-otp", {
        email,
      });

      console.log("✅ Resend OTP Response:", res.data);

      if (res.data.success) {
        alert("OTP resent successfully!");
        setTimer(60);
        return;
      }

      alert(res.data.message || "Failed to resend OTP");
    } catch (error: any) {
      console.error("❌ Resend OTP Error:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Verify OTP</h1>
          <p className="text-muted-foreground">
            OTP sent to <span className="font-semibold">{email}</span>
          </p>
        </div>

        <form onSubmit={handleVerifyOtp} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Enter OTP</label>
            <Input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              maxLength={6}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>

        <div className="text-center">
          {timer > 0 ? (
            <p className="text-sm text-muted-foreground">
              Resend OTP available in <span className="font-bold">{timer}s</span>
            </p>
          ) : (
            <Button
              variant="outline"
              className="w-full bg-transparent"
              onClick={handleResendOtp}
              disabled={resendLoading}
            >
              {resendLoading ? "Resending..." : "Resend OTP"}
            </Button>
          )}
        </div>

        <Button
          variant="outline"
          className="w-full text-sm bg-transparent mt-4"
          onClick={() => router.push("/admin-login")}
        >
          Back to Admin Login
        </Button>
      </div>
    </div>
  );
}
