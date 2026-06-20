import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const SearchBox = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
      setKeyword('');
    } else {
      navigate('/');
    }
  };

  return (
    <form onSubmit={submitHandler} className="relative flex items-center group">
      <input
        type="text"
        name="q"
        onChange={(e) => setKeyword(e.target.value)}
        value={keyword}
        placeholder="Search products..."
        className="px-5 py-2.5 rounded-full border border-white/30 bg-white/10 text-white placeholder-white/80 focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none w-48 sm:w-72 md:w-80 transition-all duration-300 shadow-inner backdrop-blur-sm"
      />
      <button 
        type="submit" 
        className="absolute right-1 p-2 bg-secondary text-white rounded-full hover:bg-orange-600 hover:scale-105 transition-all shadow-sm"
      >
        <FaSearch size={14} />
      </button>
    </form>
  );
};

export default SearchBox;
