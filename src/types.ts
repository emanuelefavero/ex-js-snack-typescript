export type Sesso = 'm' | 'f';
export type Contratto = 'indeterminato' | 'determinato' | 'freelance';
export type EmailAziendale = `${string}@${string}`;
export type LivelloEsperienza = 'Junior' | 'Mid' | 'Senior';
export type Membri = [ProjectManager, Developer, ...Developer[]];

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
