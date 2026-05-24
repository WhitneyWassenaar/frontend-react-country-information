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