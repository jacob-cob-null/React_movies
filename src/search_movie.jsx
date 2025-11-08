import fetchMovies from "./fetchMovies";

export default async function search_Movie(query) {
  // return the fetched data so callers can use results if needed
  return await fetchMovies(query);
}
