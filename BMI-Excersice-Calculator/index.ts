import express from 'express';
import calculateBMI from './bmiCalculator';
import { ExerciseArguments, ExerciseCalculator } from './exerciseCalculator';
import calculateExercise from './exerciseCalculator';

const app = express();
const PORT = 3003;

app.get('/hello', (_req, res) => {
  res.send('Hello, World!');
});

app.get('/bmi', (req, res) => {
  const weight = Number(req.query.weight);
  const height = Number(req.query.height);
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    res.status(400).send('Invalid weight or height');
    return;
  }
  console.log(`Received weight: ${weight}, height: ${height}`);
  const result = calculateBMI(weight, height);
  console.log(`BMI calculated: ${result}`);
  res.send(result);
});

app.post('/exercises', express.json(), (req, res) => {
  const body = req.body as unknown;
  if (typeof body !== 'object' || body === null) {
    res.status(400).send('Invalid body');
    return;
    }
  const rec: ExerciseArguments = body as ExerciseArguments;

  const { exerciseHours, target } = rec;

  if(!exerciseHours || !target) {
    res.status(400).send('parameters missing');
    return;
  }
  if (!Array.isArray(exerciseHours) || exerciseHours.some(hour => typeof hour !== 'number' || hour < 0) || typeof target !== 'number' || target <= 0) {
    res.status(400).send('Malformed parameters');
    return;
  }

  const result: ExerciseCalculator = calculateExercise({ exerciseHours, target });
  res.send(result);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
