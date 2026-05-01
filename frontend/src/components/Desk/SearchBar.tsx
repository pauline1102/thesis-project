
import { FaSearch } from "react-icons/fa";
import "../../styles/SearchBar.css";
import type { SearchBarProps } from "../../types/SearchBarProps";


/**
 * Search bar component for searching employees
 * @returns SearchBar component
 */
function SearchBar(props: SearchBarProps) {
  return (
    <div id="search" className="input-group input-group-sm">
      <span className="input-group-text bg-white border-end-0">
        <FaSearch className="text-muted" />
      </span>
      <input
        type="text"
        id="filter-text-box"
        className="form-control border-start-0 ps-0"
        placeholder="Search person..."
        onChange={props.inputHandler}
        onFocus={props.onFocus}
        style={{ boxShadow: 'none' }}
      />
    </div>

  );
};

export default SearchBar; 
