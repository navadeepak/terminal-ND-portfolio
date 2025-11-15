import { useState } from "react";
import data from "../data.json";

function Terminal() {
  console.log(data);

  const list = data?.["--help"];
  console.log(list);

  const [inputData, setInputData] = useState();
  const [showData, setShowData] = useState();
  console.log(inputData);

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      event.preventDefault(); // prevent form submission if inside a form

      if (list.includes(inputData)) {
        setShowData(data[inputData]);
      } else if (inputData === "--help") {
        setShowData(data["--help"]);
      } else if (inputData === "clear") {
        setShowData("");
      } else {
        setShowData(
          "Command not found. Type '-- help' for a list of commands."
        );
      }

      setInputData(""); // optional: clear input after Enter
    }
  };

  console.log(showData);

  return (
    <div className="w-full bg-[#161616] h-full">
      <div className="bg-[#1C1C1C] w-full flex flex-row items-center justify-between px-4 py-5">
        <p className="text-white font-bold doted-font text-3xl">Terminal/~</p>
        <p className="text-white text-xl">help: --help</p>
      </div>
      <div className="bg-[#161616] p-5 flex flex-col gap-3">
        <label className="flex flex-row gap-3 text-xl">
          <span className="text-[#00E804] text-nowrap">nd㉿portfolio~/</span>
          <input
            type="text"
            name="inputValue"
            value={inputData}
            onChange={(e) => {
              setInputData(e.target.value);
            }}
            onKeyDown={handleKeyPress}
            className="text-white outline-none w-full"
            placeholder="welcome, enter command to get details, --help use to help."
          />
        </label>
        <div>
          <p className="text-white">{showData}</p>
        </div>
      </div>
    </div>
  );
}

export default Terminal;
