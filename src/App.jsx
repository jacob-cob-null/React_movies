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
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    // debounced search behaviour: wait 700ms after last change, then fetch
    let mounted = true;
    const doSearch = async () => {
      try {
        setError(null);
        setLoading(true);
        // if query is empty, reload discover/default movies
        if (!query || query.trim() === "") {
          const data = await fetchMovies();
          if (!mounted) return;
          setTopMovies(data.results.slice(0, 3));
          setMovieList(data.results.slice(3));
        } else {
          const data = await fetchMovies(query);
          if (!mounted) return;
          const results = data.results || [];
          setTopMovies(results.slice(0, 3));
          setMovieList(results.slice(3));
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      doSearch();
    }, 700);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <main className="absolute inset-0 -z-10 h-fit w-full items-center px-5 py-1 [background:radial-gradient(100%_155%_at_10%,#000_20%,#63e_140%)]">
      <Hero />
      <div className="w-full h-fit flex justify-center items-center mt-10">
        <SearchField query={query} setQuery={setQuery} />
      </div>

      <All_mov movie={topMovies} header={"Top Movies"} />
      {loading ? (
        <div className="w-full flex justify-center items-center mt-6">
          <p className="title-text">Loading...</p>
        </div>
      ) : error ? (
        <div className="w-full flex justify-center items-center mt-6">
          <p className="title-text text-red-400">{error}</p>
        </div>
      ) : (
        <All_mov movie={movieList} header={"All Movies"} />
      )}
    </main>
  );
};

export default App;
