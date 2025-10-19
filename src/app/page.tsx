"use client"
import Login from "@/components/auth/Login";
import useAuth from "@/hooks/useAuth";
import { Text } from "@radix-ui/themes";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const { user, loading } = useAuth() ?? { user: null, loading: true };
  const router = useRouter();

  if (!loading && user ) {
    router.push("/home");
    return null;
  }
  return (
    <div className="items-center justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {loading ? <Text size="3">Loading...</Text> : <Login/>}
    </div>
  );
}
