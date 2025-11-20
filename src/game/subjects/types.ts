export interface SubjectQuestion {
  id: string;
  text: string;
  answer: string | number;
  choices: Array<string | number>;
}
