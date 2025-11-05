const Movie_card = ({ title, poster_path, vote_average }) => {
  const img_url = `https://image.tmdb.org/t/p/original${poster_path}`;

  return (
    <div className="w-[320px] h-[500px] rounded-2xl bg-[#201b2a] shadow-xl flex flex-col gap-4 p-3">
      <img
        src={`${img_url}`}
        alt={title}
        className="bg-[#342e41] outline-none h-[420px] object-cover w-full rounded-xl"
      />
      <section className="flex w-full h-fit justify-between items-center">
        <h1 className="title-text text-[16px] text-start">{title}</h1>
        <div className="flex w-full h-fit justify-end gap-2 items-center">
          <h1 className="title-text text-[16px] ">{vote_average}</h1>
          <h1>⭐</h1>
        </div>
      </section>
    </div>
  );
};
export default Movie_card;
