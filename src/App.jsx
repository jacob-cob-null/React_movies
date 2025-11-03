import React from "react";
import SearchField from "./assets/components/searchField";

const App = () => {
  return (
    <main className="absolute inset-0 -z-10 h-[1200px] w-full items-center px-5 py-1 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_130%)]">
      <div className="w-full h-fit flex justify-center items-center">
        <img src="../public/hero.png" alt="Hero Image" className=""></img>
      </div>

      <h1 className="title-text ">
        Finding the <span className="text-grad">Perfect Movie</span> <br></br>
        doesn't have to be hard
      </h1>
      <div className="w-full h-fit flex justify-center items-center mt-10">
        <SearchField />
      </div>
    </main>
  );
};
export default App;
