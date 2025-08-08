import type {NonSensitiveDiaryEntry, DiaryEntry, NewDiaryEntry} from './Types';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/diaries';

export const getDiaries = async (): Promise<NonSensitiveDiaryEntry[]> => {
  const response = await axios.get<NonSensitiveDiaryEntry[]>(API_URL);
  return response.data;
};

export const addDiary = async (entry: NewDiaryEntry): Promise<DiaryEntry> => {
  const response = await axios.post<DiaryEntry>(API_URL, entry);
  return response.data;
};
