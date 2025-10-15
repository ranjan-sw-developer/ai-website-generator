"use client";

import { Button } from "@/components/ui/button";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { SignInButton, useAuth } from "@clerk/nextjs";
import axios from "axios";
import { set } from "date-fns";
import { se } from "date-fns/locale";
import {
  ArrowUp,
  HomeIcon,
  ImagePlus,
  Key,
  LayoutDashboard,
  Loader2Icon,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";

const suggestions = [
  {
    label: "Dashboard",
    prompt:
      "Create an analytics dashboard to track customers and revenue data for a SaaS product.",
    icon: LayoutDashboard,
  },
  {
    label: "Login Form",
    prompt:
      "Create a login form with email and password fields, a remember me checkbox, and a forgot password link.",
    icon: Key,
  },
  {
    label: "Hero",
    prompt:
      "Create a hero section with a headline, subheadline, and call-to-action button for a marketing website.",
    icon: HomeIcon,
  },
  {
    label: "User Profile Card",
    prompt:
      "Create a user profile card with a profile picture, name, bio, and social media links.",
    icon: User,
  },
];

function Hero() {
  const [userInput, setUserInput] = React.useState<string>("");
  const { userDetails, setUserDetails } = React.useContext(UserDetailContext);
  const router = useRouter();
  const [loading, setLoading] = React.useState<boolean>(false);
  const { has } = useAuth();
  const hasUnlimitedAccess = has && has({ plan: "unlimited" });

  const generateRandomFrameNumber = () => {
    const randomNum = Math.floor(Math.random() * 10000);
    return randomNum;
  };

  const createNewProject = async () => {
    if (!hasUnlimitedAccess && userDetails.credits! <= 0) {
      toast.error("No credit left. Please upgrade your plan.");
      return;
    }
    setLoading(true);
    const projectId = uuidv4();
    const frameId = generateRandomFrameNumber().toString();
    const messages = [{ role: "user", content: userInput }];
    try {
      const result = await axios.post("/api/projects", {
        projectId,
        frameId,
        messages,
        credits: userDetails?.credits,
      });

      console.log(result.data);
      toast.success("Project created successfully!");
      router.push(`/playground/${projectId}?frameId=${frameId}`);
      setUserDetails((prev: any) => ({
        ...prev,
        credits: prev?.credits - 1,
      }));
      setLoading(false);
    } catch (error) {
      toast.error("Something went wrong!");
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center h-[80vh] justify-center">
      <h2 className="font-bold text-6xl">What should we Design?</h2>
      <p className="mt-2 text-xl text-gray-500">
        Generate, Edit and Explore design with AI, Export code as well
      </p>

      <div className="w-full max-w-2xl p-5 border mt-5 rounded-2xl">
        <textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Describe your page design"
          className="w-full h-24 focus:outline-none focus:ring-0 resize-none"
        />
        <div className="flex justify-between items-center">
          <Button variant={"ghost"} className="cursor-pointer">
            <ImagePlus />
          </Button>
          {!userDetails ? (
            <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
              <Button
                className="cursor-pointer"
                disabled={!userInput}
                variant={"default"}
              >
                <ArrowUp />
              </Button>
            </SignInButton>
          ) : (
            <Button
              className="cursor-pointer"
              disabled={!userInput || loading}
              variant={"default"}
              onClick={createNewProject}
            >
              {loading ? <Loader2Icon className="animate-spin" /> : <ArrowUp />}
            </Button>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant={"outline"}
            className="cursor-pointer"
            onClick={() => setUserInput(suggestion.prompt)}
          >
            <suggestion.icon />
            {suggestion.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

export default Hero;
