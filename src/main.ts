import './style.css';
import type { Dipendente, Developer, ProjectManager, Team } from './types';

const stampaDato = async (dato: unknown): Promise<void> => {
  let output: unknown;

  if (typeof dato === 'string') {
    output = dato.toUpperCase();
  } else if (typeof dato === 'number') {
    output = dato * 2;
  } else if (typeof dato === 'boolean') {
    output = dato ? 'Sì' : 'No';
  } else if (dato === null) {
    output = 'Il dato è vuoto';
  } else if (Array.isArray(dato)) {
    output = dato.length;
  } else if (dato instanceof Promise) {
    output = await dato;
  } else {
    output = 'Tipo non supportato';
  }

  console.log(output);
};

const main = async () => {
  // Snack 1
  await stampaDato(null);
  await stampaDato([1]);
  await stampaDato('ciao');
  await stampaDato(1);
  await stampaDato(true);
  await stampaDato(false);
  await stampaDato(Promise.resolve('resolved'));
  await stampaDato({}); // Tipo non supportato

  // Snack 2
  const dipendente: Dipendente = {
    nome: 'Emanuele',
    cognome: 'Favero',
    annoNascita: 1989,
    sesso: 'm',
    anniDiServizio: [2022, 2023, 2024],
    emailAziendale: 'emanuele.favero@example.com',
    contratto: 'indeterminato',
  };

  // Snack 3
  const developer: Developer = {
    ...dipendente,
    livelloEsperienza: 'Mid',
    linguaggi: ['JavaScript', 'TypeScript'],
    certificazioni: [],
  };

  const projectManager: ProjectManager = {
    ...dipendente,
    nome: 'Francesco',
    cognome: 'Guttuso',
    annoNascita: 1985,
    sesso: 'm',
    anniDiServizio: [2020, 2021, 2022, 2023, 2024],
    emailAziendale: 'francesco.guttuso@example.com',
    teamSize: 2,
    stakeholderPrincipali: [],
  };

  // Bonus 3
  const team: Team = {
    nome: 'Frontend',
    progettoAttuale: 'Portale aziendale',
    budget: 50_000,
    membri: [projectManager, developer],
  };

  console.log(team);
};

main().catch((error: unknown) => {
  console.error(error);
});

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Snack TypeScript</h1>
    <p>Esercizi snack con TypeScript: <code>apri la console</code> per vedere i risultati</p>
  </main>
`;
