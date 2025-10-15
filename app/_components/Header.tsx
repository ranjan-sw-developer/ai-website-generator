"use client";
import { Button } from "@/components/ui/button";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { SignInButton, useUser } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const menuOptions = [
  {
    name: "Price",
    path: "/price",
  },
  {
    name: "Contact Us",
    path: "/contact-us",
  },
];

function Header() {
  const { userDetails } = React.useContext(UserDetailContext);
  console.log("User Details from Context:", userDetails);
  return (
    <div className="flex items-center justify-between py-4 px-8 shadow">
      <div className="flex gap-2 items-center">
        <Image src={"/logo.svg"} alt="logo" width={35} height={35} />
        <h2 className="font-bold text-xl">AI Website Generator</h2>
      </div>

      <div className="flex gap-4">
        {menuOptions.map((menu, index) => (
          <Button variant={"ghost"} key={index} className="cursor-pointer">
            {menu.name}
          </Button>
        ))}
      </div>

      <div>
        {!userDetails ? (
          <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
            <Button className="cursor-pointer" variant={"default"}>
              Get Started <ArrowRight />
            </Button>
          </SignInButton>
        ) : (
          <Link href={"/workspace"}>
            <Button className="cursor-pointer" variant={"default"}>
              Get Started <ArrowRight />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Header;
