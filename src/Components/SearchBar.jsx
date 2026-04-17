import React, { useState } from "react";
import axios from "axios";

const SearchBar = ({ fetchWeather }) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const API_KEY = import.meta.env.VITE_API_KEY;

  const fetchSuggestions = async (value) => {
    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${API_KEY}`
      );
      setSuggestions(res.data);
    } catch (error) {
      setSuggestions([]);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setCity(value);
    fetchSuggestions(value);
  };

  const handleSelect = (cityObj) => {
    const selectedCity = cityObj.name;
    setCity(selectedCity);
    fetchWeather(selectedCity);
    setSuggestions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setSuggestions([]);
      setCity("");
    }
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="text"
          value={city}
          onChange={handleChange}
          placeholder="Search any city..."
          className="flex-1 p-3 rounded-l-xl outline-none bg-white/90 text-black"
        />
        <button
          type="submit"
          className="px-5 bg-blue-500 text-white rounded-r-xl hover:bg-blue-600 transition"
        >
          Search
        </button>
      </form>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <ul className="absolute z-30 w-full bg-white mt-1 rounded-xl shadow-lg overflow-hidden">
          {suggestions.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className="px-4 py-2 cursor-pointer hover:bg-blue-100 text-black"
            >
              {item.name}
              {item.state ? `, ${item.state}` : ""},{" "}
              {item.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
