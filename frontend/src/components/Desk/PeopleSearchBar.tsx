import React, { useEffect, useState } from "react";
import type { Person } from "@Shared/Person";
import { SearchList } from "./SearchList";
import "../../styles/SearchBar.css";
import SearchBar from "./SearchBar";


/**
 * Search bar component for searching employees
 * @returns SearchBar component
 */
function PeopleSearchBar() {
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
   <div className="search-bar-wrapper">
    <SearchBar inputHandler={inputHandler} onFocus={() =>inputText && setShowResults(true)} id={"search-input"}/>

      {/* Search List remains below */}
      <div className="position-relative">
        <SearchList input={inputText} people={peopleData} show={showResults} onHide={() => setShowResults(false)} />
      </div>
    </div>
  );
}


export default PeopleSearchBar; 
