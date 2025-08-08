import express from 'express';
const app = express();
import cors from 'cors';
import patient from './src/route';
app.use(express.json());
app.use(cors());

const PORT = 3001;

app.use('/api', patient);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});