const SearchField = () => {
  return (
    <form className="flex gap-4 justify-center items-center">
      <input
        type="text"
        className="bg-[#282638] outline-none w-[800px] h-[50px] rounded-xl text-white p-3 body-text"
        placeholder="Search Movies Here"
      />
      <button className="h-50px body-grad w-fit min-w-[90px] rounded-xl p-3 body-text font-semibold">
        Search
      </button>
    </form>
  );
};
export default SearchField;
