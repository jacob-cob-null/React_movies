export default async function fetchMovies() {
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
