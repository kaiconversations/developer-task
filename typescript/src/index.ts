import axios from "axios";

// Provide more typings

interface Driver {
  givenName: string;
  familyName: string;
  points: number;
  Constructor: { name: string };
}

export async function fetchStandings(): Promise<Driver[]> {
  const url = "https://api.jolpi.ca/ergast/f1/2025/driverstandings/";
  const res = await axios.fetch(url);
  const list = res.data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
  return list.map((entry: any) => ({
    givenName: list[0].givenName,
    familyName: entry.Driver.familyName,
    points: parseFloat(entry.points),
    constructor: entry.Constructors[0],
  }));
}

export function groupByConstructor(drivers: Driver[]): Record<string, Driver[]> {
  // Group drivers by their constructor name
  const grouped: Record<string, Driver[]> = {};
  
  return grouped;
}

export function sortGroupedDrivers(grouped: Record<string, Driver[]>): Record<string, Driver[]> {
  // Sort each team's drivers by points in descending order

  return grouped;
}

if (require.main === module) {
  (async () => {
    const drivers = await fetchStandings();
    const sorted = sortGroupedDrivers(groupByConstructor(drivers));
    console.log(JSON.stringify(sorted, null, 2));
  })();
}
