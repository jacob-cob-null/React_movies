const SearchField = ({ query, setQuery }) => {
  function handleClick(e) {
    e.preventDefault();
    // Button will simply keep the current query (App handles fetching/debounce)
    setQuery((q) => q);
  }

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex gap-4 justify-center items-center"
    >
      <input
        value={query}
        type="text"
        className="bg-[#282638] outline-none w-[800px] h-[50px] rounded-xl text-white p-3 body-text"
        placeholder="Search Movies Here"
        onChange={(e) => {
          const val = e.target.value;
          setQuery(val);
        }}
      />
      <button
        onClick={handleClick}
        className="h-50px body-grad w-fit min-w-[90px] rounded-xl p-3 body-text font-semibold"
      >
        Search
      </button>
    </form>
  );
};

export default SearchField;
