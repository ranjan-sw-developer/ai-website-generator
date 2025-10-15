"use client";
import React, { useContext, useEffect, useState } from "react";
import Hero from "../_components/Hero";
import { OnSaveContext } from "@/context/OnSaveContext";

function Workspace() {
  const { onSaveData, setOnSaveData } = useContext(OnSaveContext);

  useEffect(() => {
    if (onSaveData != null) {
      setOnSaveData(null);
    }
  }, [onSaveData]);

  return (
    <div>
      <Hero />
    </div>
  );
}

export default Workspace;
