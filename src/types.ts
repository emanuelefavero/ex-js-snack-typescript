type Sesso = 'm' | 'f';
type Contratto = 'indeterminato' | 'determinato' | 'freelance';
type EmailAziendale = `${string}@${string}`;
type LivelloEsperienza = 'Junior' | 'Mid' | 'Senior';
type Membri = [ProjectManager, Developer, ...Developer[]];

export type Dipendente = {
  nome: string;
  cognome: string;
  annoNascita: number;
  sesso: Sesso;
  anniDiServizio: number[];
  readonly emailAziendale: EmailAziendale;
  contratto: Contratto;
};

export type Developer = Dipendente & {
  livelloEsperienza: LivelloEsperienza;
  linguaggi?: string[];
  certificazioni: string[];
};

export type ProjectManager = Dipendente & {
  teamSize: number | null;
  budgetGestito?: number;
  stakeholderPrincipali: string[];
};

export type Team = {
  nome: string;
  progettoAttuale: string | null;
  budget: number;
  membri: Membri;
};
