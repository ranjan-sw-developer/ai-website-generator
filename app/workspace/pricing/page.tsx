import { PricingTable } from "@clerk/nextjs";
import React from "react";

function Pricing() {
  return (
    <div className="max-w-[800px] m-auto pt-10">
      <h2 className="text-3xl my-5 font-bold text-center">Pricing</h2>
      <PricingTable />
    </div>
  );
}

export default Pricing;
