import './App.css';
import axios from "axios";
import Button from "./components/Button/Button.jsx";

function App() {

    async function fetchCountryData() {
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');
            console.log(result.data[0].name.common);
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <>
            <Button
            type={'button'}
            onClick={fetchCountryData}
            text={'Informatie op'}/>
        </>
    )
}

export default App
