import React from "react";
import SearchField from "./assets/components/searchField";
import All_mov from "./trending-mov";

const App = () => {
  return (
    <main className="absolute inset-0 -z-10 h-[2000px] w-full items-center px-5 py-1 [background:radial-gradient(100%_155%_at_10%,#000_20%,#63e_140%)]">
      <div className="w-full h-fit flex justify-center items-center">
        <img src="/hero.png" alt="Hero Image" className=""></img>
      </div>

      <h1 className="title-text ">
        Finding the <span className="text-grad">Perfect Movie</span> <br></br>
        doesn't have to be hard
      </h1>
      <div className="w-full h-fit flex justify-center items-center mt-10">
        <SearchField />
      </div>
      <All_mov />
    </main>
  );
};
export default App;
