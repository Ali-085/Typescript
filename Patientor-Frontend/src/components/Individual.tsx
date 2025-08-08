import { Patient } from "../types";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import patientService from "../services/patients";
import { Box, Typography ,Button} from '@mui/material';
import { Link } from "react-router-dom";
import Entries from "./Entries";
const IndividualPatientView = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    if (id) {
      void patientService.getById(id).then(setPatient);
    }
  }, [id]);

  if (!patient) {
    return <div>Loading...</div>;
  }

  return (
    <Box>
      <Typography variant="h4">{patient.name}</Typography>
      <Typography variant="body1">Gender: {patient.gender}</Typography>
      <Typography variant="body1">Occupation: {patient.occupation}</Typography>
      <Button component={Link} to={`/patients/${patient.id}/edit`} variant="contained">
        Edit
      </Button>
        {patient.entries && patient.entries.length > 0 ? (
            <Entries entries={patient.entries} />
        ) : (
            <Typography variant="body1">No entries found</Typography>
        )}
    </Box>
  );
};

export default IndividualPatientView;