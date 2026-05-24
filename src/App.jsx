import './App.css';
import axios from "axios";
import Button from "./components/Button/Button.jsx";
import {useState} from "react";

function App() {
    // console.log("render app") // check render
    const [countries, setCountries] = useState([]); // Opdracht 1, stap 6 : State aanmaken om de informatie over alle landen in op te slaan. useState is [], omdat `data` een array is van objecten. Je verwacht dus een array.
    // console.log("countries", countries) // check render
    // const [amount,setAmount] = useState(0)

    async function fetchCountryData() {
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');
            console.log(result.data[0].name.common);
            setCountries(result.data); // Opdracht 1, stap 6 : Hier vervang je de oude state "countries" met nieuwe data
            // setAmount(result.data[0].population)
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <>
            <Button
                type={'button'}
                onClick={fetchCountryData}
                text={'Informatie ophalen'}/>

            <li>
                {countries.length > 0
                    ? `${countries[0].name.common} has a population of ${countries[0].population}  people.`
                    : "Hier moet de naam van het land komen"}
            </li>
        </>
    )

}




export default App
