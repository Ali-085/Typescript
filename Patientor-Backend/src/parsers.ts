import { NewPatientSchema,NewPatient } from "./types";
/*
const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
}

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const isGender = (param: any): param is Gender => {
  return Object.values(Gender).includes(param);
};

const parseString = (text: unknown): string => {
  if (!text || !isString(text)) {
    throw new Error("Invalid string");
  }
  return text;
};
const parseDate = (date: string): string => {
  if (!date || !isDate(date)) {
    throw new Error("Invalid date");
  }
  return date;
};
const parseGender = (gender: any): Gender => {
  if (!isGender(gender)) {
    throw new Error("Invalid gender");
  }
  return gender;
};
*/
const toNewPatient = (object: any): NewPatient => {
  const newEntry: NewPatient = NewPatientSchema.parse(object);
  return {
    ...newEntry
  };
};

export default {
  toNewPatient
};