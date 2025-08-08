import { z } from 'zod';

// ---------- Diagnosis ----------
export const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.string().optional()
});
export type Diagnosis = z.infer<typeof DiagnosisSchema>;

// ---------- Gender ----------
export enum Gender {
  Male = "male",
  Female = "female",
  Other = "other"
}

export const GenderSchema = z.union([
  z.literal(Gender.Male),
  z.literal(Gender.Female),
  z.literal(Gender.Other)
]);
export type GenderType = z.infer<typeof GenderSchema>;

// ---------- HealthCheckRating ----------
export enum HealthCheckRating {
  Healthy = 0,
  LowRisk = 1,
  HighRisk = 2,
  CriticalRisk = 3
}

export const HealthCheckRatingSchema = z.union([
  z.literal(HealthCheckRating.Healthy),
  z.literal(HealthCheckRating.LowRisk),
  z.literal(HealthCheckRating.HighRisk),
  z.literal(HealthCheckRating.CriticalRisk)
]);
export type HealthCheckRatingType = z.infer<typeof HealthCheckRatingSchema>;

// ---------- Base Entry ----------
export const EntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.string(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional()
});

// ---------- Specific Entries ----------
export const HealthCheckEntrySchema = EntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: HealthCheckRatingSchema
});

export const OccupationalHealthcareEntrySchema = EntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: z.object({
    startDate: z.string(),
    endDate: z.string()
  }).optional()
});

export const HospitalEntrySchema = EntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: z.object({
    date: z.string(),
    criteria: z.string()
  })
});

// ---------- Entry Union ----------
export const EntryUnionSchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema,
  OccupationalHealthcareEntrySchema,
  HospitalEntrySchema
]);

// ---------- New Entry Schemas (without id) ----------
export const NewHealthCheckEntrySchema = HealthCheckEntrySchema.omit({ id: true });
export const NewOccupationalHealthcareEntrySchema = OccupationalHealthcareEntrySchema.omit({ id: true });
export const NewHospitalEntrySchema = HospitalEntrySchema.omit({ id: true });

export const NewEntryUnionSchema = z.discriminatedUnion("type", [
  NewHealthCheckEntrySchema,
  NewOccupationalHealthcareEntrySchema,
  NewHospitalEntrySchema
]);

// ---------- Patient Schemas ----------
export const BasePatientSchema = z.object({
  id: z.string(),
  name: z.string(),
  dateOfBirth: z.string(),
  ssn: z.string(),
  occupation: z.string(),
  gender: GenderSchema,
  entries: z.array(EntryUnionSchema).optional()
});

export const PublicPatientSchema = BasePatientSchema.omit({ ssn: true });

export const NewPatientSchema = BasePatientSchema.omit({ id: true, entries: true });

// ---------- Types ----------
export type HealthCheckEntry = z.infer<typeof HealthCheckEntrySchema>;
export type OccupationalHealthcareEntry = z.infer<typeof OccupationalHealthcareEntrySchema>;
export type HospitalEntry = z.infer<typeof HospitalEntrySchema>;
export type Entry = z.infer<typeof EntryUnionSchema>;

export type Patient = z.infer<typeof BasePatientSchema>;
export type PublicPatient = z.infer<typeof PublicPatientSchema>;
export type NewPatient = z.infer<typeof NewPatientSchema>;
export type NewEntry = Omit<HealthCheckEntry, 'id'> | Omit<OccupationalHealthcareEntry, 'id'> | Omit<HospitalEntry, 'id'>;
