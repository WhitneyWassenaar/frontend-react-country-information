# frontend-react-country-information documentatie

## Opdracht 1
1. Deze informatie wordt opgehaald van alle landen wanneer de gebruiker op de knop drukt:
   - Vlag van het land
   - Naam van het land
   - Aantal inwoners van het land
   
2. Wanneer er resultaten op de pagina worden getoond verdwijnt de knop

3. Er moet een endpoint gebruikt worden die informatie van alle landen ophaalt

4. Er wordt een afbeelding van de wereldkaart gebruikt. De afbeelding staat in de map `assets`.

5. Voor ieder land wordt het volgende weergegeven:
   - Naam van het land
   - Vlag van dat land
   - De zin: `Has a population of {amount} people`

6. Landen worden gesorteerd op populatie van laag naar hoog

7. Land-namen moeten weergegeven worden in een kleur die overeenkomt met het continent waar het land ligt. Daarvoor moet een helper-functie voor worden gemaakt die een regio-naam verwacht die gekoppeld is aan een kleur.
   - Africa: blauw
   - Americas: groen
   - Asia: rood
   - Europe: geel
   - Oceania: paars

### Stappenplan
1. Installeer en importeer Axios
   - Voer in, in de terminal: `npm install axios`
   - **Axios** is een package die het ophalen, versturen, updaten en verwijderen van data via HTTP-verzoeken (zoals GET, POST, PUT en DELETE) in de browser en Node.js vereenvoudigt.
   - **Uitleg over Node.js**: Node.js is een runtime environment die het mogelijk maakt om JavaScript-applicaties buiten de browser uit te voeren, zoals backend servers, API-servers en tools zoals Vite. Met Node.js kun je ook packages/libraries installeren, zoals React en Axios.
2. Achterhalen wat de endpoint is voor het ophalen van informatie over alle landen.
   1. Ik bezoek de pagina: https://restcountries.com/#endpoints
   2. Endpoint voor het ophalen van informatie over alle landen is:  `https://restcountries.com/v3.1/all?`
      - De `?` aan het einde van de endpoint betekent dat vanaf dat punt er query parameter ( of meerdere) moeten staan.
      - Op de endpoints pagina staat expliciet geschreven dat als je kiest voor de 'all' endpoint, dat je verplicht bent om een field(query parameter) mee te geven, anders krijg je een onjuiste response. 
      
      `Fields filter: You must specify the fields you need (up to 10 fields) when calling the all endpoint, otherwise you'll get a bad request response.`
   3. Om alle beschikbare fields te bekijken, klik je op [FIELDS.md](https://gitlab.com/restcountries/restcountries/-/blob/master/FIELDS.md)
   4. Field voor vlag: `flags`
      - Ik snapte even het verschil niet tussen de fields `flag` en `flags`. Maar na goed gelezen te hebben geeft `flag` een vlag-emoji terug en `flags` een vlag in bestandsformaten: svg en png.
   5. Field voor naam: `name`
      - Ik zag ook dat je kon kiezen uit offical, common en native name. Maar ik kijk later wel welke field echt nodig is.
   6. Field voor populatie: `population`
      - Geeft aantal inwoners in een land terug.
   Dus voor nu, als ik de naam, vlag en populatie van alle landen wil ophalen, gebruik ik deze endpoint: `https://restcountries.com/v3.1/all?fields=flags,name,population`
3. Knop aanmaken die een asynchrone functie aanroept wanneer je erop klikt.
   1. **Ik maak eerst de knop**
      - Ik heb een directory aangemaakt met de naam: `components` in `src` directory
      - In `components`  heb ik een directory aangemaakt met de naam `Button`
      - In de `Button` directory heb ik `Button.jsx` en `Button.css` toegevoegd
      - Styling van de knop heb ik in `Button.css` geschreven, en de knop zelf in `Button.jsx`.
      - Daarna injecteer ik de `Button` component in `App.jsx`
      - Code voor `Button.jsx` : 
   ``` javascript
   import "./Button.css";
   
   function Button({type,onClick,text}) {
   return (
   <button
   type={type}
   onClick={onClick}
   >
   {text}
   </button>
   )
   }
   
   export default Button;
   ```
   2. **Ik schrijf de asynchrone functie in `App.jsx`**
   
   ```javascript
   
   async function fetchCountryData() {
       try {
           const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');
           console.log(result);
       } catch (e) {
           console.error(e);
       }
   }
   ```
      - `const result = await axios.get('https://restcountries.com/v3.1/all?fields=flags,name,population');` is de HTTP request.
      - Nadat ik de asynchrone functie heb gekoppeld aan de knop ( via `onClick={fetchCountryData}`), inspecteer ik de pagina en bekijk wat er in de console staat.
      - Het valt mij op dat de data die ik heb opgehaald meer is dan ik had opgevraagd in de HTTP request.
        - Behalve de data die is teruggegeven, zie ik ook:
          - config
          - headers
          - request
          - status
          - statusText
          - [[Prototype]]:Object
          
        Dat is **Metadata**, dat is data die informatie bevat hoe die data is binnengekomen
      - Ik zal dus specifieker moeten zijn met wat ik precies wil opvragen van de API.
      - Als ik al deze data heb opgeslagen in `result`, dan zal ik dus in `result` , `data` moeten aanroepen. Om te testen of dit werkt kan ik in de console.log, dus specifiek aangeven dat ik in `result`, alleen `data` wil zien. Dus de console.log wordt: `console.log(result.data)`
      - Nu zie ik in de console een array van objecten genaamd `data`. En elk object bevat de keys: flags, name en population.
   
   
4. Loggen van de naam van het allereerste land in `data`
   - Op basis van hoe de data is opgebouwd kan je de naam van het allereerste land in `data` opvragen door het volgende pad in de console in te voeren: `console.log(result.data[0].name.common);`
   - Het resultaat is dan : `Anguilla`

5. Aanmaken van een stukje state om de informatie over alle landen in op te slaan.
   - De initiële waarde van useState countries is `[]` omdat je een array (data) terug verwacht.
   - Om het resultaat op de pagina te kunnen zien, is er gekozen om `{countries.length}` aan te roepen, omdat je geen array op een pagina kan weergeven, dus voor nu doe ik de lengte van de array. Dat is dus 250, dat zal dus 250 (objecten) landen zijn.
