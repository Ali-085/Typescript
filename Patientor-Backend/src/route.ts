import express from "express";
import { Diagnosis, PublicPatient, NewPatientSchema, NewPatient, Patient } from "./types";
import util from "./utility";
import {z} from 'zod';
const router = express.Router();

router.get('/ping', (_req, res) => {
  console.log("someone pinged here");
  res.send("pong");
});

router.get('/diagnoses', (_req, res: express.Response<Diagnosis[]>) => {
  // This is where you would normally fetch patients from a database
  res.json(util.getDiagnoses());
});

router.get('/patients/:id', (req: express.Request<{id: string}>, res: express.Response<Patient | undefined |string>) => {
  const id = req.params.id;
  if (typeof id !== "string") {
    res.status(400).send("Invalid patient ID");
    return;
  }
  const patient : Patient | undefined = util.getPatientById(id);
  if (typeof patient !== "undefined") {
    res.json(patient);
  } else {
    res.status(404).send("Patient not found");
  }
});

router.get('/patients', (_req, res: express.Response<PublicPatient[]>) => {
  // This is where you would normally fetch patients from a database
  res.json(util.getPublicPatients());
});

router.post('/patients/:id/entries', (req: express.Request<{id: string}>, res: express.Response) => {
  const id = req.params.id;
  if (typeof id !== "string") {
    res.status(400).send("Invalid patient ID");
    return;
  }

  try {
    // Zod validation happens in utility function
    console.log("Received new entry for patient ID:", id, req.body);
    const addedEntry = util.addEntryToPatient(id, req.body);
    res.status(201).json(addedEntry);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: error.issues });
    } else if (error instanceof Error) {
      res.status(400).send(error.message);
    } else {
      res.status(500).send("Internal server error");
    }
  }
});

const newPatient = (req: express.Request, _res: express.Response, next: express.NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(error);
    } else {
      next(error);
    }
  }
};

const errorMiddleware = (error: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => { 
  if (error instanceof z.ZodError) {
    res.status(400).json({ error: error.issues });
  } else {
    next(error);
  }
};

router.post('/patients', newPatient, errorMiddleware, (req: express.Request<unknown, unknown, NewPatient>, res: express.Response<PublicPatient | string>) => {
  try {
    const addedPatient = util.addPatient(req.body);
    console.log("Added patient:", addedPatient);
    res.status(201).json(addedPatient);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json(error.message);
    }
  }
});

export default router;