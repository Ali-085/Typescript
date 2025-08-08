import { useState,useEffect } from "react";
import {getDiaries,addDiary} from "./Services"
import axios from "axios";
import type { NonSensitiveDiaryEntry, NewDiaryEntry, Weather, Visibility } from "./Types";
const App = () => {
  const [newDiary, setNewDiary] = useState<NewDiaryEntry>({} as NewDiaryEntry);
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  
  useEffect(() => {
    try {
      const fetchDiaries = async () => {
        const diaries = await getDiaries();
        setDiaries(diaries);
      };
      fetchDiaries();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(error.message);
      } else {
        alert("An unexpected error occurred");
      }
    }
  }, []);

  const handleAddDiary = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const addedDiary = await addDiary(newDiary);
      setDiaries([...diaries, addedDiary]);
      setNewDiary({} as NewDiaryEntry); // Reset the form
    } catch (error) {
        if (axios.isAxiosError(error)) {
            alert(error.message);
        } else {
            alert("An unexpected error occurred");
        }
      console.error("Error adding diary entry:", error);
    }
  };

  return (
    <div>
      <h1>Add New Flight Diary</h1>
      <form onSubmit={handleAddDiary}>
        <div>
          <label>Date: </label>
          <input
            type="date"
            value={newDiary.date || ''}
            onChange={(e) => setNewDiary({ ...newDiary, date: e.target.value })}
            required
          />
        </div>
        
        <div>
          <label>Weather: </label>
          <div>
            <label>
              <input
                type="radio"
                name="weather"
                value="sunny"
                checked={newDiary.weather === 'sunny'}
                onChange={(e) => setNewDiary({ ...newDiary, weather: e.target.value as Weather })}
                required
              />
              sunny
            </label>
            <label>
              <input
                type="radio"
                name="weather"
                value="rainy"
                checked={newDiary.weather === 'rainy'}
                onChange={(e) => setNewDiary({ ...newDiary, weather: e.target.value as Weather })}
                required
              />
              rainy
            </label>
            <label>
              <input
                type="radio"
                name="weather"
                value="cloudy"
                checked={newDiary.weather === 'cloudy'}
                onChange={(e) => setNewDiary({ ...newDiary, weather: e.target.value as Weather })}
                required
              />
              cloudy
            </label>
            <label>
              <input
                type="radio"
                name="weather"
                value="stormy"
                checked={newDiary.weather === 'stormy'}
                onChange={(e) => setNewDiary({ ...newDiary, weather: e.target.value as Weather })}
                required
              />
              stormy
            </label>
            <label>
              <input
                type="radio"
                name="weather"
                value="windy"
                checked={newDiary.weather === 'windy'}
                onChange={(e) => setNewDiary({ ...newDiary, weather: e.target.value as Weather })}
                required
              />
              windy
            </label>
          </div>
        </div>
        
        <div>
          <label>Visibility: </label>
          <div>
            <label>
              <input
                type="radio"
                name="visibility"
                value="great"
                checked={newDiary.visibility === 'great'}
                onChange={(e) => setNewDiary({ ...newDiary, visibility: e.target.value as Visibility })}
                required
              />
              great
            </label>
            <label>
              <input
                type="radio"
                name="visibility"
                value="good"
                checked={newDiary.visibility === 'good'}
                onChange={(e) => setNewDiary({ ...newDiary, visibility: e.target.value as Visibility })}
                required
              />
              good
            </label>
            <label>
              <input
                type="radio"
                name="visibility"
                value="ok"
                checked={newDiary.visibility === 'ok'}
                onChange={(e) => setNewDiary({ ...newDiary, visibility: e.target.value as Visibility })}
                required
              />
              ok
            </label>
            <label>
              <input
                type="radio"
                name="visibility"
                value="poor"
                checked={newDiary.visibility === 'poor'}
                onChange={(e) => setNewDiary({ ...newDiary, visibility: e.target.value as Visibility })}
                required
              />
              poor
            </label>
          </div>
        </div>
        
        <div>
          <label>Comment: </label>
          <input
            type="text"
            placeholder="Comment"
            value={newDiary.comment || ''}
            onChange={(e) => setNewDiary({ ...newDiary, comment: e.target.value })}
          />
        </div>
        
        <button type="submit">Add Diary</button>
      </form>

      <h1>Flight Diaries</h1>
      <ul>
        {diaries.map((diary) => (
          <li key={diary.id}>
            <p>Date: <strong>{diary.date}</strong></p>
            <p>Weather: {diary.weather}</p>
            <p>Visibility: {diary.visibility}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;