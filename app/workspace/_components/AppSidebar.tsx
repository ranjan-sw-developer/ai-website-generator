"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { useAuth, UserButton } from "@clerk/nextjs";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";

export function AppSidebar() {
  const [projectList, setProjectList] = React.useState<
    Array<{ id: string; name: string }>
  >([]);
  const { userDetails } = useContext(UserDetailContext);
  const [loading, setLoading] = useState(false);
  const { has } = useAuth();
  const hasUnlimitedAccess = has && has({ plan: "unlimited" });

  useEffect(() => {
    getProjectList();
  }, []);

  const getProjectList = async () => {
    setLoading(true);
    const result = await axios.get("/api/get-all-projects");
    console.log(result.data);
    setProjectList(result.data);
    setLoading(false);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-3">
        <div className="flex items-center gap-2">
          <Image src={"/logo.svg"} alt="logo" width={35} height={35} />
          <h2 className="font-bold text-[18px]">AI Website Generator</h2>
        </div>
        <Link href="/workspace" className="w-full mt-4">
          <Button className="cursor-pointer w-full">+ Add New Project</Button>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          {!loading && projectList.length === 0 && (
            <h2 className="text-sm px-2 text-gray-500">No Project Found</h2>
          )}

          <div>
            {!loading && projectList.length > 0
              ? projectList.map((project: any, index) => {
                  return (
                    <Link
                      href={`/playground/${project.projectId}?frameId=${project.frameId}`}
                      key={index}
                      className="my-2 hover:bg-secondary p-2 rounded-lg cursor-pointer"
                    >
                      <h2 className="line-clamp-1">
                        {project?.chats[0]?.chatMessages[0]?.content}
                      </h2>
                    </Link>
                  );
                })
              : [1, 2, 3, 4, 5].map((_, index) => (
                  <Skeleton className="w-full h-10 rounded-lg mt-2" />
                ))}
          </div>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="p-2">
        {!hasUnlimitedAccess && (
          <div className="p-3 border rounded-xl space-y-3 bg-secondary">
            <h2 className="flex justify-between items-center">
              Remaining Credits
              <span className="font-bold">{userDetails?.credits}</span>
            </h2>
            <Progress value={(userDetails?.credits / 2) * 100} />
            <Link href={"/workspace/pricing"}>
              <Button className="w-full cursor-pointer">
                Upgrade to Unlimited
              </Button>
            </Link>
          </div>
        )}

        <div className="flex items-center mt-2">
          <UserButton />
          <Button variant={"ghost"} className="cursor-pointer">
            Settings
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
