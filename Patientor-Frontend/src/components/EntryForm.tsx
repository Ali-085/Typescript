import React, { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    Box
} from "@mui/material";
import { Entry, NewEntry } from "../types";
import patientService from "../services/patients";

const EntryForm = () => {
    const patientId = useParams<{ id: string }>().id;
    const [entryType, setEntryType] = useState<Entry['type']>('HealthCheck');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [specialist, setSpecialist] = useState('');
    const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
    const [healthCheckRating, setHealthCheckRating] = useState<number>(0);
    const [employerName, setEmployerName] = useState('');
    const [sickLeaveStart, setSickLeaveStart] = useState('');
    const [sickLeaveEnd, setSickLeaveEnd] = useState('');
    const [dischargeDate, setDischargeDate] = useState('');
    const [dischargeCriteria, setDischargeCriteria] = useState('');
    const [error, setError] = useState<string>();
    const [availableDiagnosisCodes, setAvailableDiagnosisCodes] = useState<string[]>([]);

    useEffect(() => {
        const fetchDiagnosisCodes = async () => {
            const codes = await patientService.getDiagnoses().then(data => data.map(d => d.code));
            setAvailableDiagnosisCodes(codes);
        };
        fetchDiagnosisCodes();
    }, []);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(undefined);

        try {
            const baseEntry = {
                description,
                date,
                specialist,
                diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
            };

            let newEntry: NewEntry;

            switch (entryType) {
                case 'HealthCheck':
                    newEntry = {
                        ...baseEntry,
                        type: 'HealthCheck',
                        healthCheckRating,
                    };
                    break;
                case 'OccupationalHealthcare':
                    newEntry = {
                        ...baseEntry,
                        type: 'OccupationalHealthcare',
                        employerName,
                        sickLeave: sickLeaveStart && sickLeaveEnd ? {
                            startDate: sickLeaveStart,
                            endDate: sickLeaveEnd,
                        } : undefined,
                    };
                    break;
                case 'Hospital':
                    newEntry = {
                        ...baseEntry,
                        type: 'Hospital',
                        discharge: {
                            date: dischargeDate,
                            criteria: dischargeCriteria,
                        },
                    };
                    break;
                default:
                    throw new Error('Invalid entry type');
            }

            patientService.addEntry(patientId!, newEntry).then(() => {
                // Handle successful entry addition
                alert('Entry added successfully');
                setDescription('');
                setDate('');
                setSpecialist('');
                setDiagnosisCodes([]);
                setHealthCheckRating(0);
                setEmployerName('');
                setSickLeaveStart('');
                setSickLeaveEnd('');
                setDischargeDate('');
                setDischargeCriteria('');
            }).catch((e: unknown) => {
                if (axios.isAxiosError(e)) {
                    if (e?.response?.data && typeof e?.response?.data === "string") {
                        const message = e.response.data.replace('Something went wrong. Error: ', '');
                        console.error(message);
                        setError(message);
                    } else {
                        setError("Unrecognized axios error");
                    }
                } else {
                    console.error("Unknown error", e);
                    setError("Unknown error");
                }
            });
        } catch (e: unknown) {
            if (axios.isAxiosError(e)) {
                if (e?.response?.data && typeof e?.response?.data === "string") {
                    const message = e.response.data.replace('Something went wrong. Error: ', '');
                    console.error(message);
                    setError(message);
                } else {
                    setError("Unrecognized axios error");
                }
            } else {
                console.error("Unknown error", e);
                setError("Unknown error");
            }
        }
    };
    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
                Add New Entry
            </Typography>

            <FormControl fullWidth margin="normal">
                <InputLabel>Entry Type</InputLabel>
                <Select
                    value={entryType}
                    onChange={(e) => setEntryType(e.target.value as Entry['type'])}
                    label="Entry Type"
                >
                    <MenuItem value="HealthCheck">Health Check</MenuItem>
                    <MenuItem value="Hospital">Hospital</MenuItem>
                    <MenuItem value="OccupationalHealthcare">Occupational Healthcare</MenuItem>
                </Select>
            </FormControl>

            <TextField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                fullWidth
                margin="normal"
                required
            />

            <TextField
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                required
            />

            <TextField
                label="Specialist"
                value={specialist}
                onChange={(e) => setSpecialist(e.target.value)}
                fullWidth
                margin="normal"
                required
            />

            <FormControl fullWidth margin="normal">
                <InputLabel>Diagnosis Codes</InputLabel>
                <Select
                    multiple
                    value={diagnosisCodes}
                    onChange={(e) => setDiagnosisCodes(e.target.value as string[])}
                    label="Diagnosis Codes"
                >
                    {availableDiagnosisCodes.map((code) => (
                        <MenuItem key={code} value={code}>
                            {code}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {entryType === 'HealthCheck' && (
                <FormControl fullWidth margin="normal">
                    <InputLabel>Health Check Rating</InputLabel>
                    <Select
                        value={healthCheckRating}
                        onChange={(e) => setHealthCheckRating(e.target.value as number)}
                        label="Health Check Rating"
                    >
                        <MenuItem value={0}>Healthy</MenuItem>
                        <MenuItem value={1}>Low Risk</MenuItem>
                        <MenuItem value={2}>High Risk</MenuItem>
                        <MenuItem value={3}>Critical Risk</MenuItem>
                    </Select>
                </FormControl>
            )}

            {entryType === 'OccupationalHealthcare' && (
                <>
                    <TextField
                        label="Employer Name"
                        value={employerName}
                        onChange={(e) => setEmployerName(e.target.value)}
                        fullWidth
                        margin="normal"
                        required
                    />
                    <TextField
                        label="Sick Leave Start Date"
                        type="date"
                        value={sickLeaveStart}
                        onChange={(e) => setSickLeaveStart(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                        label="Sick Leave End Date"
                        type="date"
                        value={sickLeaveEnd}
                        onChange={(e) => setSickLeaveEnd(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                    />
                </>
            )}

            {entryType === 'Hospital' && (
                <>
                    <TextField
                        label="Discharge Date"
                        type="date"
                        value={dischargeDate}
                        onChange={(e) => setDischargeDate(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                        required
                    />
                    <TextField
                        label="Discharge Criteria"
                        value={dischargeCriteria}
                        onChange={(e) => setDischargeCriteria(e.target.value)}
                        fullWidth
                        margin="normal"
                        multiline
                        rows={3}
                        required
                    />
                </>
            )}

            {error && (
                <Typography color="error" sx={{ mt: 2 }}>
                    {error}
                </Typography>
            )}

            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button type="submit" variant="contained" color="primary">
                    Add Entry
                </Button>
            </Box>
        </Box>
    );
};

export default EntryForm;