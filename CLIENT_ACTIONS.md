# CLIENT_ACTIONS — beslissingen en input nodig van Tandis

Niets hieronder blokkeert de oplevering van de staging-site, maar **vóór livegang op tandis.be** moet dit bevestigd zijn.

| # | Onderwerp | Status / vraag |
|---|---|---|
| 1 | **Telefoonnummer** | Live site toont ongeldig "+03 888 68 88". Wij tonen nu **+32 3 888 68 88** (`tel:+3238886888`). Klopt dit nummer? |
| 2 | **RIZIV-nummer + conventiestatus** | Vereist voor het wettelijke impressum en de tarievenpagina. Geconventioneerd, gedeeltelijk of niet? |
| 3 | **BTW-nummer / rechtsvorm** | Voor het impressum (BV? eenmanszaak?). |
| 4 | **Team** | Namen, titels, foto's van tandarts(en) en assistent(en). Zonder input blijft /team met neutrale plaatshouders. Zie SHOOT_LIST.md. |
| 5 | **Echte praktijkfotografie** | Interieur-render op de site is AI (Gemini) en staat gemarkeerd `data-generated="true"`. Vervangen door echte foto's vóór lancering aangeraden. Zie SHOOT_LIST.md. |
| 6 | **Tarieven publiceren?** | Publiceren van richtprijzen per behandeling verhoogt conversie én vertrouwen, maar vereist jullie akkoord + actuele bedragen. Nu: uitleg over terugbetaling zonder bedragen. |
| 7 | **EN/FR-versie** | Antwerpen is internationaal; een EN-boom is commercieel zinvol (ADR-002). Ja/nee? |
| 8 | **Social profielen** | Oude site had dode #-links. Zijn er echte profielen (Instagram/Facebook)? Anders blijven ze weg. |
| 9 | **Sluitingsdagen/verlof** | Feestdagen + verlofperiodes voor `openingHoursSpecification` en de "nu open"-indicator. |
| 10 | **Contactformulier-backend** | Statische site = geen serververwerking; contact loopt via telefoon, e-mail en Doctena (de echte conversiepaden). Wens je toch een formulier met server-afhandeling (spam-beveiligd), dan zetten we een EU-endpoint op (klein maandcontract). |
| 11 | **Doctena-URL bewaken** | Boeking hangt aan één constante (`js/config.js`). Als de praktijk ooit van agenda wisselt: één regel wijzigen. |
| 12 | **Domein-DNS** | Voor livegang: DNS van tandis.be naar de nieuwe hosting. Runbook: docs/RUNBOOK.md. |
| 13 | **Google-reviews op de homepage** | We tonen 6 echte 5-sterrenreviews van Google (met naam + "Google review") en een AggregateRating (5,0 / 16 reviews) in de structured data. Dit zijn de reviews die je ons bezorgd hebt. Controleer of je akkoord bent dat deze namen publiek op de site staan, en laat weten als je ze periodiek wil verversen (kan ook automatisch via de Google Places API, los project). |
| 14 | **Behandeling-beelden zijn AI-renders** | De 4 productbeelden op /behandelingen (tandenborstel, aligner, kroon, facings) zijn stijlvolle AI-objectrenders, `data-generated="true"`. Geen klinische resultaten, geen patiënten, dus medisch-ethisch veilig. Vervangbaar door echte productfoto's indien gewenst. |
