import React from "react";
import SearchField from "./assets/components/searchField";
import All_mov from "./All_mov";
import { useState } from "react";
import { useEffect } from "react";
import fetchMovies from "./fetchMovies";
import Hero from "./assets/components/hero";

const App = () => {
  const [movieList, setMovieList] = useState([]);
  const [topMovies, setTopMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMovies();
      const all = data.results.slice(3);
      setMovieList(all);

      //get top 3
      const top = data.results.slice(0, 3);
      setTopMovies(top);
    };
    loadMovies();
  }, []);

  return (
    <main className="absolute inset-0 -z-10 h-fit w-full items-center px-5 py-1 [background:radial-gradient(100%_155%_at_10%,#000_20%,#63e_140%)]">
      <Hero />
      <div className="w-full h-fit flex justify-center items-center mt-10">
        <SearchField />
      </div>
      <All_mov movie={topMovies} header={"Top Movies"} />
      <All_mov movie={movieList} header={"All Movies"} />
    </main>
  );
};

export default App;
