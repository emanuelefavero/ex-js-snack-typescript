import './style.css';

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
  await printData(null);
  await printData([1]);
  await printData('ciao');
  await printData(1);
  await printData(true);
  await printData(Promise.resolve('resolved'));
};

main();

// Render
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/ `
  <h1>Snack TypeScript</h1>
  <p>Esercizi snack con TypeScript: <code>apri la console</code> per vedere i risultati</p>
`;
