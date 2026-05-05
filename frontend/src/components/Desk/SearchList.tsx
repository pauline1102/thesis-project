import type { Person } from "@Shared/Person";
import { ListGroup, Overlay, Popover, PopoverBody } from "react-bootstrap";
import "../../styles/Popover.css";

interface ListProps {
  input: string;
  people: Person[];
  show: boolean;
  onHide: () => void;
};

/**
 * List that shows the result of the search in the SearchBar component
 * @param param0 {@link ListProps} - Input and people. Used to filter the people data.
 * @returns SearchList component
 */
export function SearchList({ input, people, show, onHide }: ListProps) {
  
  const filteredData = people.filter((person) => {
    if (input === '') return;
    else {
      return person.fullname?.toLowerCase().includes(input) || person.ituusername?.toLowerCase().includes(input);
    }
  });
  return (
    <Overlay target={document.getElementById("search-input")} show={show && input !== '' && filteredData.length !== 0} placement="bottom" 
              rootClose={true} onHide={onHide}>
      <Popover>
        <PopoverBody>
          <ListGroup variant="flush">
            {filteredData.map((item, index) =>
              <ListGroup.Item key={index}><strong>{item.fullname}</strong> {(item.ituusername) ? `(${item.ituusername})` : `(${item.persontype})`} </ListGroup.Item>
            )}
          </ListGroup>
        </PopoverBody>
      </Popover>
    </Overlay>
  )
}