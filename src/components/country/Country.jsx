import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries}) => {
    const [visited, setVisited] = useState(false);
    const handleVisited = () => {
        {visited? setVisited(false): setVisited(true)}
        handleVisitedCountries(country);
    }
    return (
        <div className={`cntry ${visited?'bg':""}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}></img>
            <h3>Name: {country.name.common}</h3>
            <p>Official name: {country.name.official}</p>
            <hr></hr>
            <h5>Capital: {country.capital.capital}</h5>
            <h6>Population: {country.population.population}</h6>
            <h6>Area: {country.area.area} sq km</h6>
            <button onClick={handleVisited}>{visited?'visited':'not visited'}</button>
        </div>
    );
};

export default Country;