import "./Countrys.css";
import React, { use, useState } from "react";
import Country from "../country/country";

const Countrys = ({ countriesPromise }) => {
  // count st/////////////////
  const [visitedContries, setVisitedCountries] = useState([]);
  const handleVisitedContris = (country) => {
    const newVisitedCountries = [...visitedContries , country]
    setVisitedCountries(newVisitedCountries)
  };
  ///////////////////////////////////// flag show 
  const [visitedFlag,setVisitedFlag] = useState([])
  const handleVisitedFlag = (flag) =>{
 const newVisitedFlag =   [...visitedFlag ,flag]
 setVisitedFlag(newVisitedFlag)
    

  }
//////////////////////////////////// featch promise 
  const countrisData = use(countriesPromise);
  const countris = countrisData.countries;
    // console.log(countris);

  return (
    <div>
      <h1 className="text-5xl mb-9 text-red-700 font-bold">
        All LIST COUNTRY : {countris.length}
      </h1>
      <p>View Country Count : {visitedContries.length} </p>
      <p>View Flag Country Count : {visitedFlag.length} </p>
     
        <ol >
            {
                visitedContries.map(country => <li 
                    key={country.ccn3.ccn3} className="list-decimal ml-5">{country.name.common}</li>)
            }
        </ol>
        <div className="w-[100px] flex gap-1">
            {
                visitedFlag.map((flag ,index) => <img key={index} className=" " src={flag}></img>)
            }
        </div>
      
      <div className="grid grid-cols-3 gap-4 mt-3">
        {countris.map((country) => (
          <Country
            country={country}
            key={country.ccn3.ccn3}
            handleVisitedContris={handleVisitedContris}
            handleVisitedFlag={handleVisitedFlag}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countrys;
