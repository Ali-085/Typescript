import { Entry } from "../types";
import { 
    Card, 
    CardContent, 
    Typography, 
    Box, 
    Chip,
    Divider
} from "@mui/material";
import { 
    LocalHospital, 
    Work, 
    MedicalServices,
    Favorite,
    FavoriteBorder
} from "@mui/icons-material";

const Entries = (props: { entries: Entry[] }) => {
    const { entries } = props;

    const assertNever = (value: never): never => {
        throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
    };

    const getHealthRatingIcon = (rating: number) => {
        const hearts = [];
        for (let i = 0; i < 4; i++) {
            hearts.push(
                i < rating ? (
                    <FavoriteBorder key={i} sx={{ color: 'red' }} />
                ) : (
                    <Favorite key={i} sx={{ color: 'red' }} />
                )
            );
        }
        return hearts;
    };

    const renderEntry = (entry: Entry) => {
        switch (entry.type) {
          case "HealthCheck":
            return (
              <Card key={entry.id} sx={{ mb: 2, border: '1px solid #e0e0e0' }}>
                <CardContent>
                  <Box display="flex" alignItems="center" mb={1}>
                    <MedicalServices sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="h6" component="h3">
                      {entry.date} - Health Check
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1, fontStyle: 'italic' }}>
                    {entry.description}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Diagnosed by: {entry.specialist}
                  </Typography>
                  <Box display="flex" alignItems="center">
                    <Typography variant="body2" sx={{ mr: 1 }}>
                      Health Rating:
                    </Typography>
                    {getHealthRatingIcon(entry.healthCheckRating)}
                  </Box>
                  {entry.diagnosisCodes && (
                    <Box mt={1}>
                      {entry.diagnosisCodes.map(code => (
                        <Chip key={code} label={code} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            );
          case "OccupationalHealthcare":
            return (
              <Card key={entry.id} sx={{ mb: 2, border: '1px solid #e0e0e0' }}>
                <CardContent>
                  <Box display="flex" alignItems="center" mb={1}>
                    <Work sx={{ mr: 1, color: 'secondary.main' }} />
                    <Typography variant="h6" component="h3">
                      {entry.date} - Occupational Healthcare
                    </Typography>
                    <Chip 
                      label={entry.employerName} 
                      size="small" 
                      sx={{ ml: 'auto', bgcolor: 'secondary.light', color: 'white' }} 
                    />
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1, fontStyle: 'italic' }}>
                    {entry.description}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Diagnosed by: {entry.specialist}
                  </Typography>
                  {entry.sickLeave && (
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        Sick Leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}
                      </Typography>
                    </Box>
                  )}
                  {entry.diagnosisCodes && (
                    <Box mt={1}>
                      {entry.diagnosisCodes.map(code => (
                        <Chip key={code} label={code} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            );
          case "Hospital":
            return (
              <Card key={entry.id} sx={{ mb: 2, border: '1px solid #e0e0e0' }}>
                <CardContent>
                  <Box display="flex" alignItems="center" mb={1}>
                    <LocalHospital sx={{ mr: 1, color: 'error.main' }} />
                    <Typography variant="h6" component="h3">
                      {entry.date} - Hospital
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1, fontStyle: 'italic' }}>
                    {entry.description}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Diagnosed by: {entry.specialist}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Discharge: {entry.discharge.date}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {entry.discharge.criteria}
                  </Typography>
                  {entry.diagnosisCodes && (
                    <Box mt={1}>
                      {entry.diagnosisCodes.map(code => (
                        <Chip key={code} label={code} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            );
          default:
            return assertNever(entry);
        }
    };

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                Entries
            </Typography>
            {entries.length === 0 ? (
                <Typography variant="body1" color="text.secondary">
                    No entries found
                </Typography>
            ) : (
                entries.map((entry) => renderEntry(entry))
            )}
        </Box>
    );
};

export default Entries;