import React, { useEffect,  useState } from "react";
import type { Person } from "@Shared/Person";
import { SearchList } from "./SearchList";
import { FaSearch } from "react-icons/fa";


/**
 * Search bar component for searching employees
 * @returns SearchBar component
 */
function SearchBar() {
  const [inputText, setInputText] = useState("");
  const [peopleData, setPeople] = useState<Person[]>([]);

  // fetches people from the backend and sets the people state
  const getPeople = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/persons/`);
      if(!res.ok){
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
  };

  return (
    <div className="searchBarMain">
      <div id="search">
        <FaSearch id="search-icon"/>
        <input
          id="search-input"
          placeholder="Type to search..."
          onChange={inputHandler}
        />
      </div>
      <div style={{height: '80px'}}>
        <SearchList input={inputText} people={peopleData}/>
      </div>
      
    </div>
  );
}


export default SearchBar; 
