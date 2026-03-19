import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries/Countries';

const AllCountries = fetch('https://openapi.programming-hero.com/api/all')
.then(rspns => rspns.json());

function App() {

  return (
    <>
      <Suspense fallback = {<p>data loading.........</p>}>
        <Countries AllCountries={AllCountries}></Countries>
      </Suspense>
    </>
  )
}

export default App
