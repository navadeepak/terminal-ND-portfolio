import React from "react";
import ProfileCard from "./ProfileCard";
import Terminal from "./Terminal";

function Container() {
  return (
    <div className="flex flex-row w-full h-full">
      <ProfileCard />
      <Terminal />
    </div>
  );
}

export default Container;
