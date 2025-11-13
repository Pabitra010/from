"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
import FromIcon from "../../../public/assets/FromLogo.png";
import GoogleIcon from "../../../public/assets/Google.gif";
import GitHubicon from "../../../public/assets/github.gif";
import LoadingPage from "@/components/loading";


export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status !== "authenticated") return;

    if (session?.user.role === "admin") {
      router.push("/dashboard/admin");
    } else if (session?.user.role === "user") {
      router.push("/dashboard/users/" + session.user.id);
    } else {
      router.push("/login");
    }
  }, [status, session, router]);

  if (status === "loading") return <LoadingPage />;

  return (
    <main
      className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
      style={{ padding: 24 }}
    >
      <div className=" flex flex-col gap-4 px-5 py-8 bg-[#1C202A] rounded-2xl shadow-lg w-full max-w-[300px]">
        <div className="flex flex-col items-center mb-2">
          <div>
            <Image
              src={FromIcon}
              alt=""
              width={50}
              height={50}
              className="bg-black rounded-full p-2"
            />
          </div>
          <div className="flex flex-col items-center justify-center mt-4">
            <h1 className="font-semibold text-2xl text-white mb-2">
              WELCOME BACK
            </h1>
            <p className="text-gray-400 text-[12px] ">
              Please sign in to continue on <span className="text-green-400 font-bold">Dashboard</span>
            </p>
          </div>
        </div>
        <div
          onClick={() => signIn("google")}
          className="flex items-center justify-center gap-3 bg-white cursor-pointer px-2 py-1 rounded-lg"
        >
          <Image src={GoogleIcon} alt="googleIcon" width={30} height={30} unoptimized/>
          <p className="text-gray-700 font-semibold">Sign in with Google</p>
        </div>
        <div
          onClick={() => signIn("github")}
          className="flex items-center justify-center gap-3 bg-gray-100 cursor-pointer px-2 py-1 rounded-lg"
        >
          <Image src={GitHubicon} alt="GithubIcon" width={30} height={30} unoptimized/>
          <p className="text-gray-700 font-semibold">Sign in with GitHub</p>
        </div>
        <div className="mt-8 text-gray-400 text-sm text-center">
          <p>
            By signing in, you agree to our{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">
              Terms
            </span>{" "}
            and{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">
              Privacy Policy
            </span>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
