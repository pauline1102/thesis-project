import type { Person } from "@Shared/Person";

interface ListProps {
  input: string;
  people: Person[]; 
};

/**
 * List that shows the result of the search in the SearchBar component
 * @param param0 {@link ListProps} - Input and people. Used to filter the people data.
 * @returns SearchList component
 */
export function SearchList ({ input, people }: ListProps)  {
  const filteredData = people.filter((person) => {
    if (input === '') return;
    else {
      return person.fullname?.toLowerCase().includes(input); 
    }
  }); 
  return (
    <ul style={{height: '50px'}}>
      {filteredData.map((item, index) =>
        <li key={index}> {item.ituusername}, {item.fullname} </li>)}
    </ul>
  )
}