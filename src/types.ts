export type Sesso = 'm' | 'f';
export type Contratto = 'indeterminato' | 'determinato' | 'freelance';
export type EmailAziendale = `${string}@${string}`;

export type Dipendente = {
  nome: string;
  cognome: string;
  annoNascita: number;
  sesso: Sesso;
  anniDiServizio: number[];
  readonly emailAziendale: EmailAziendale;
  contratto: Contratto;
};
