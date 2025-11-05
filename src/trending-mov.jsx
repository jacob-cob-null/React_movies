import Movie_card from "./assets/components/movie-card";

const All_mov = ({ movie }) => {
  return (
    <div className="w-fit mt-10 h-fit flex flex-col gap-4 items-start">
      <h1 className="title-text text-4xl ml-20">All Movies</h1>
      <div className="w-full h-fit flex gap-6 p-4 flex-wrap justify-center items-center">
        {movie.map((m) => {
          return <Movie_card key={m.id} {...m} />;
        })}
      </div>
    </div>
  );
};

export default All_mov;
