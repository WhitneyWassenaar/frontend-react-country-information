1. Neem de documentatie van de REST Countries API goed door. Welk endpoint heb je nodig om informatie over één specifiek land op te halen, zoals nederland?
   - Ik dacht eerst `name` maar toen ik dat probeerde, kreeg ik 2 landen. Specifieker kan ik op landcode zoeken.
2. Maak een knop die een asynchrone functie aanroept wanneer je erop klikt;
   - Ik heb de `Button` component gebruikt om een nieuwe knop te maken.
3. Schrijf een asynchrone functie die, met behulp van Axios, een GET-request maakt naar het juiste endpoint voor nederland. Log de response in de console en bestudeer de data goed: hoe is het opgebouwd?
    - Dit had ik dus blijkbaar al gedaan toen ik de knop had gemaakt.
    - Je krijgt een array terug. Met meerdere objecten.
4. Probeer eens om de naam en hoofdstad van het land te loggen in de console. Welk pad moet je hiervoor volgen?
   - ` console.log(result.data[0].capital[0])`
5. Als dat gelukt is, kun je een stukje state aanmaken om alle informatie over dit land in op te slaan;
   - Ik heb initiële waarde van netherlands gelijk als object ingevoerd omdat je hier toch informatie van maar 1 land ophaalt.
6. Zorg ervoor dat de naam van het land weergegeven wordt in op de pagina
   - Ik moet mij nog verdiepen in optional chaining
   ```javascript
   {netherlands?.name?.common && (
   <p>{netherlands.name.common}</p>
   )}
   ```

7. Zorg er nu voor dat de zin [country-naam] is situated in [subarea-name] and the capital is [capital] daaronder wordt weergegeven;
    ```javascript
   {netherlands?.name?.common && (
   <p>{netherlands.name.common} is situated in {netherlands.subregion} and the capital is {netherlands.capital[0]}</p>
   )}n
   ```
8. Zorg ervoor dat er een afbeelding van een vlag naast de naam van het land komt te staan;
   - Probleem waar ik tegen aanliep was dat ik dacht dat ik gewoon de afbeelding als `<img/>` kon opschrijven alleen bij de eerste render bestaan de objecten `flags` en `alt` nog niet in het object `netherlands`. Dus toen crashte the app. Door optional chaining te gebruiken werkte het wel.

9. Schrijf een helper-functie die getallen omzet en afrond naar miljoenen;
    - toFixed zet het getal om naar een string dus als je het als getal wilt laten staan zal je Number nog moeten gebruiken

10. Maak nu een inputveld met zoek-knop op de pagina. In plaats van dat de data wordt opgehaald wanneer de pagina laadt, zorg je er nu voor dat de data over Nederland pas wordt opgehaald wanneer de gebruiker op ENTER of 'Zoek' drukt;
    - Ik dacht dat het een goed idee was om `input` en `Button` in een div-wrapper te zetten 
    - Later las ik dat wanneer je data verzend en er wat mee gedaan moet worden. In dit geval stuurt de gebruiker een zoekwoord, daarna wordt het zoekwoord gebruikt voor een GET of POST verzoek.
    - Je wilt pas data verzenden als je op ENTER of op de knop drukt.
    - De button hoort een `type={"submit}` te krijgen.
    - Je maakt een useState aan voor error.
    - Met de error useState zorg je er voor dat na juiste invoer de foutmelding verdwijnt.