"use client";

import React from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { OnSaveContext } from "@/context/OnSaveContext";

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = useUser();
  const [userDetails, setUserDetails] = React.useState<any>(null);
  const [onSaveData, setOnSaveData] = React.useState<any>(null);

  React.useEffect(() => {
    if (user) {
      createNewUser();
    }
  }, [user]);

  const createNewUser = async () => {
    const result = await axios.post("/api/users", {});

    setUserDetails(result?.data?.user);
  };

  return (
    <div>
      <UserDetailContext.Provider value={{ userDetails, setUserDetails }}>
        <OnSaveContext.Provider value={{ onSaveData, setOnSaveData }}>
          {children}
        </OnSaveContext.Provider>
      </UserDetailContext.Provider>
    </div>
  );
}

export default Provider;
