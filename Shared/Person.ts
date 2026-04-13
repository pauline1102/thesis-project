export type Person = {
  id: number;
  fullname: string;
  ituusername?: string;
  hoursperweek?: number;
  startdate?: string | null;
  enddate?: string | null;
  departmenthead?: boolean;
  departmentid?: string;
  email?: string;
  persontype?: string; 
  portrait?: string; 
}



  // From model
 /*  export type Employee = {
  personId: number;
  portrait: string;
  username: string;
  hours: number;
  startdate: string;
  enddate?: string;
  departmentHead: boolean;
  departmentId: string;
  }; */