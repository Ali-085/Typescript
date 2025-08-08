import { Diagnosis,PublicPatient,Gender,NewPatient,Patient,Entry,NewEntryUnionSchema } from "./types";
import diagnosesData from "./data/diagnoses.ts";
import patientsData from "./data/patient.ts";
import { v4 as uuidv4 } from 'uuid';
//import parsers from "./parsers.ts";

const getPublicPatients = (): PublicPatient[] => {
  return patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender: gender as Gender,
    occupation
  }));
};

const getDiagnoses = (): Diagnosis[] => {
  return diagnosesData;
};

const getPatientById = (id: string): Patient | undefined => {
  const patient = patientsData.find(patient => patient.id === id);
  return patient;
};


const addPatient =(newPatient: NewPatient): PublicPatient => {
    const id =  uuidv4();
    const patient = {
      id,
      ...newPatient
    };
    patientsData.push(patient);
    const publicPatient: PublicPatient = {
      id: patient.id,
      name: patient.name,
      dateOfBirth: patient.dateOfBirth,
      gender: patient.gender,
      occupation: patient.occupation
    };
    return publicPatient;
};





const addEntryToPatient = (patientId: string, newEntry: unknown): Entry => {
  const patient = patientsData.find(p => p.id === patientId);
  if (!patient) {
    throw new Error('Patient not found');
  }
  
  // Validate the incoming entry using Zod
  const validatedEntry = NewEntryUnionSchema.parse(newEntry);
  
  const id = uuidv4();
  const entry: Entry = {
    id,
    ...validatedEntry
  };
  
  if (!patient.entries) {
    patient.entries = [];
  }
  
  patient.entries.push(entry);
  return entry;
};

export default {
  getPublicPatients,
  getPatientById,
  getDiagnoses,
  addPatient,
  addEntryToPatient,
};