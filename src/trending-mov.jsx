import Movie_card from "./assets/components/movie-card";

const All_mov = () => {
  return (
    <div className="w-fit mt-10 h-fit flex flex-col gap-4 items-start">
      <h1 className="title-text text-4xl ml-20">All Movies</h1>
      <div className="w-full h-fit flex gap-6 p-4 flex-wrap justify-center items-center">
        <Movie_card />
        <Movie_card />
        <Movie_card />
        <Movie_card />
        <Movie_card />
        <Movie_card />
        <Movie_card />
        <Movie_card />
      </div>
    </div>
  );
};

//get
export default All_mov;
