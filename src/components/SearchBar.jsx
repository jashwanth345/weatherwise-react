import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("Tirupati");

  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const getToday = () => {
    return new Date().toLocaleDateString("en-CA");
  };

  const getMaxDate = () => {
    const maxDate = new Date();

    maxDate.setDate(maxDate.getDate() + 15);

    return maxDate.toLocaleDateString("en-CA");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) {
      alert("Please enter an Indian city");
      return;
    }

    if (!date) {
      alert("Please select a date");
      return;
    }

    onSearch(city, date);
  };

  return (
    <form
      className="search-section"
      onSubmit={handleSubmit}
    >
      <div className="input-group">
        <label>Search Location</label>

        <div className="input-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Enter Indian city"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          />
        </div>
      </div>

      <div className="input-group">
        <label>Select Date</label>

        <div className="input-box">
          <input
            type="date"
            value={date}
            min={getToday()}
            max={getMaxDate()}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />
        </div>
      </div>

      <button
        className="weather-button"
        type="submit"
      >
        Get Weather
      </button>
    </form>
  );
}

export default SearchBar;