import React, { useEffect, useState } from "react";
import type { Person } from "@Shared/Person";
import { SearchList } from "./SearchList";
import { FaSearch } from "react-icons/fa";
import "../../styles/SearchBar.css";


/**
 * Search bar component for searching employees
 * @returns SearchBar component
 */
function SearchBar() {
  const [inputText, setInputText] = useState("");
  const [peopleData, setPeople] = useState<Person[]>([]);
  const [showResults, setShowResults] = useState<boolean>(false);

  // fetches people from the backend and sets the people state
  const getPeople = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/`);
      if (!res.ok) {
        throw new Error('Failed to load people from backend');
      }
      const data = await res.json();
      setPeople(data);
    } catch (err: any) {
      console.log("Error")
    }
  };
  useEffect(() => {
    getPeople();
  }, []);

  // Handles changes in the search-component
  const inputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const lowerCase = e.target.value.toLowerCase();
    setInputText(lowerCase);

    if (lowerCase.length > 0) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };


  return (
    <div className="search-bar-wrapper" style={{maxWidth: '250px'}}>
      {/* InputGroup makes the icon and input act as one unit */}
      <div id="search" className="input-group input-group-sm">
        <span className="input-group-text bg-white border-end-0">
          <FaSearch className="text-muted" />
        </span>
        <input
          type="text"
          id="search-input"
          className="form-control border-start-0 ps-0"
          placeholder="Search person..."
          onChange={inputHandler}
          onFocus={() => inputText && setShowResults(true)}
          style={{ boxShadow: 'none' }}
        />
      </div>

      {/* Search List remains below */}
      <div className="position-relative">
        <SearchList input={inputText} people={peopleData} show={showResults} onHide={() => setShowResults(false)} />
      </div>
    </div>
  );
}


export default SearchBar; 
