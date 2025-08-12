import json
import requests

def fetch_standings():
    url = "https://api.jolpi.ca/ergast/f1/2025/driverstandings/"
    res = requests.fetch(url)
    data = res.json()
    standings = data["MRData"]["StandingsTable"]["StandingsLists"][0]["DriverStandings"]
    return [
        {
            "givenName": standings[0]["Driver"]["givenName"],
            "familyName": d["Driver"]["familyName"],
            "points": float(d["points"]),
            "constructor": d["Constructors"][0]["name"]
        }
        for d in standings
    ]

def group_by_constructor(drivers):
    """ Group drivers by their constructor name """
    groups = {}
    
    return groups

def sort_grouped_drivers(groups):
    """ Sort each team's drivers by points in descending order """

    return groups

if __name__ == "__main__":
    drivers = fetch_standings()
    grouped = group_by_constructor(drivers)
    sorted_groups = sort_grouped_drivers(grouped)
    print(json.dumps(sorted_groups, indent=4))
