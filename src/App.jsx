import React from "react";
import SearchField from "./assets/components/searchField";
import All_mov from "./trending-mov";
import { useState } from "react";
import { useEffect } from "react";

const App = () => {
  const [movieList, setMovieList] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMovies();
      setMovieList(data.results);
    };

    loadMovies();
  }, []);

  return (
    <main className="absolute inset-0 -z-10 h-fit w-full items-center px-5 py-1 [background:radial-gradient(100%_155%_at_10%,#000_20%,#63e_140%)]">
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
      <All_mov movie={movieList} />
    </main>
  );
};
async function fetchMovies() {
  const API_KEY = import.meta.env.VITE_TMDB_KEY;

  const url =
    "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc";
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
  };

  const res = await fetch(url, options);
  const data = await res.json();
  console.log(data);
  return data;
}
export default App;
