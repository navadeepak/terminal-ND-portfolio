import React from "react";
import Navbar from "./component/Navbar";
import Container from "./component/Container";

function App() {
  return (
    <div className="bg-[#252525] w-screen h-screen flex flex-col ">
      <Navbar />
      <Container/>
    </div>
  );
}

export default App;
