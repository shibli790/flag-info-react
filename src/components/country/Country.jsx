import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedContris,handleVisitedFlag }) => {
  // console.log(country.name.common);
  const [visited, setVisited] = useState(false);
  // console.log(handleVisitedContris);

  // BUtton CLick Handel st
  const handleVisit = () => {
    // console.log('me heere');
    // system 1 setVisited(visited ? true : false)
    if (visited) {
      setVisited(false);
    } else {
      setVisited(true);
    }
    handleVisitedContris(country);
  };

  return (
    <div className="country w-fit p-5 mb-3 rounded-lg">
      <div>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h3>Name Country : {country.name.common}</h3>
        <h3> Country Code : +{country.ccn3.ccn3}</h3>
        <h3>Region : {country.region.region}</h3>
        <p>
          {" "}
          Population : {country.population.population} <br />
          {country.population.population > 50000
            ? " 💥 BIG COUNTRY 💥"
            : " 💫 SMALL COUNTRY 💫"}
        </p>
        <button
          onClick={handleVisit}
          className={` m-1 ${visited && "visited"}`}
        >
          {visited ? "View Done" : "View Naw"}
        </button>
        <button onClick={() => {handleVisitedFlag(country.flags.flags.png)}}>View Flag</button>
      </div>
    </div>
  );
};

export default Country;
