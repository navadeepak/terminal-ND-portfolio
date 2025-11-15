import React from "react";
import ProfileCard from "./ProfileCard";
import Terminal from "./Terminal";

function Container() {
  return (
    <div className="flex flex-row w-full h-full max-lg:flex-col">
      <ProfileCard />
      <Terminal />
    </div>
  );
}

export default Container;
