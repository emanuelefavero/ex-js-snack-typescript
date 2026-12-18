import './style.css';
import type { Dipendente, Developer, ProjectManager, Team } from './types';

const printData = async (data: unknown): Promise<void> => {
  let output: unknown;

  if (typeof data === 'string') {
    output = data.toUpperCase();
  } else if (typeof data === 'number') {
    output = data * 2;
  } else if (typeof data === 'boolean') {
    output = data ? 'Sì' : 'No';
  } else if (data === null) {
    output = 'Il dato è vuoto';
  } else if (Array.isArray(data)) {
    output = data.length;
  } else if (data instanceof Promise) {
    output = await data;
  } else {
    output = 'Tipo non supportato';
  }

  console.log(output);
};

const main = async () => {
  // Snack 1
  await printData(null);
  await printData([1]);
  await printData('ciao');
  await printData(1);
  await printData(true);
  await printData(false);
  await printData(Promise.resolve('resolved'));
  await printData({}); // Tipo non supportato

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

main();

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <main>
    <h1>Snack TypeScript</h1>
    <p>Esercizi snack con TypeScript: <code>apri la console</code> per vedere i risultati</p>
  </main>
`;
