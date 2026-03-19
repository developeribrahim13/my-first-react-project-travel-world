import React, { use, useState } from 'react';
import Country from '../country/Country';
import './Countries.css';

const Countries = ({AllCountries}) => {
    const countries = use(AllCountries);
    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (country) =>
    {
        const exist = visitedCountries.find(vstd => vstd.name.common === country.name.common);
        if(exist)
        {
            const newVisitdCountries = visitedCountries.filter(vstd => vstd.name.common!==country.name.common);
            setVisitedCountries(newVisitdCountries);
        }
        else
        {
        const newVisitdCountries = [...visitedCountries, country];
            setVisitedCountries(newVisitdCountries);
        }
    }
    return (
        <div>
            <h1>Total Countries: {countries.countries.length}</h1>
            <h4>Total Visited Countries: {visitedCountries.length}</h4>
            <div className='cntrs'>
            {
                countries.countries.map(country => <Country key={country.cca3.cca3} country = {country} handleVisitedCountries={handleVisitedCountries}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;