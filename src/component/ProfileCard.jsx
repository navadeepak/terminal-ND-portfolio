import React from "react";
import profileImg from "../assets/profimg.jpeg";
function ProfileCard() {
  return (
    <div className="w-full bg-[#252525] h-full">
      <div className="p-5">
        <img src={profileImg} className="rounded-xl h-96" alt="" />
      </div>
      <div className="p-5">
        <p className="flex flex-col">
          <span className="font-bold text-white text-5xl pixel-font">
            Navadeepak C
          </span>
          <span className="font-bold text-white text-2xl pixel-font mb-5">
            MERN Stack Developer
          </span>
          <span className="font-bold text-[#00E804] text-4xl pixel-font">
            About Me
          </span>
          <span className="text-white text-xl pixel-font">
            I’m a MERN stack developer who builds clean and scalable web
            applications using MongoDB, Express.js, React, and Node.js. I work
            comfortably in Linux environments and use the terminal for my daily
            development workflow. I focus on writing clean code, creating
            reusable components, and delivering practical full-stack solutions.
          </span>
        </p>
      </div>
    </div>
  );
}

export default ProfileCard;
