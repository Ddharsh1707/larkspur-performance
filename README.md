# Larkspur Performance

A performance management web app organised around KRAs (key result areas) and KPIs (key performance indicators).

Switch between the employee, manager, HR and leadership views to:

- plan KRAs and KPIs and track progress with evidence
- run check-ins and share feedback
- complete self and manager reviews, then calibrate ratings
- build development plans
- configure frameworks, review cycles, rating scales and permissions

Larkspur is a fictional company and all people and figures are sample data. Everything runs in the browser and is saved in `localStorage`; use **Reset demo data** in the sidebar to start over.

## Run locally

No build step is needed. Serve the folder with any static server, for example:

```sh
python3 -m http.server 8000
```

then open http://localhost:8000.

## Structure

```
index.html
favicon.svg
styles.css
data.js   seed data
app.js    views, actions and rendering
```
