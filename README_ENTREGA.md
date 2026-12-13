# Entrega pròpia: votacions en temps real

Aplicació basada en Vue 3, Pinia, Vuetify i WebSockets. Permet iniciar sessió, votar entre quatre opcions i veure el recompte i el gràfic actualitzats des del servidor.

## Posada en marxa

Des de l'arrel del projecte:

```bash
docker compose -f docker-compose.dev.yml up --build
```

Obre `http://localhost:8082`. L'usuari de demostració és `user` i la contrasenya és `123`. El backend de desenvolupament exposa el WebSocket a `ws://localhost:3000`.

Per aturar els contenidors, fes `Ctrl+C` i després executa `docker compose -f docker-compose.dev.yml down`.

## Què s'ha integrat i corregit

- `backend/` conserva el servidor de l'adjunt, que llegeix i desa `votos.json` i difon el recompte als clients connectats.
- `frontend/src/services/WebSocketService.js` valida el recompte rebut, envia cada vot com `{"vote": indice}` i torna a connectar-se després d'una caiguda. Quan se surt de la pantalla, la reconnexió es cancel·la.
- La URL de desenvolupament es configura a `frontend/.env.development`. El valor correcte és el port `3000`, perquè coincideix amb `PORT` del backend i amb `docker-compose.dev.yml`.
- La pantalla pròpia mostra l'estat de connexió, el total de vots, les quatre opcions i un gràfic. Els botons s'activen quan el WebSocket està connectat.

## Comparació amb les dues referències

| Aspecte | Mostra del professor | Solució del company | Aquesta entrega |
| --- | --- | --- | --- |
| Connexió | Servei i URL de desenvolupament per variable d'entorn | Servei `WebSocketsService` i fallback de URL | Servei amb validació de dades i reconnexió cancel·lable |
| Enviament del vot | JSON `{ vote: index }` | JSON `{ vote: index }` | JSON `{ vote: index }`, corregint l'adjunt `src.zip`, que enviava només l'índex |
| Resultats | Comptadors, gràfic, Pinia | Comptadors, gràfic, Pinia | Mateix resultat funcional amb indicadors d'estat i total global |
| Interfície | Botons en una graella de quatre columnes | Pantalla simple amb graella | Panell de resultats i panell d'elecció amb estil propi |

La solució manté el mateix flux funcional de l'activitat, però canvia la presentació i el tractament del cicle de connexió. No reutilitza el codi del repositori del company.


