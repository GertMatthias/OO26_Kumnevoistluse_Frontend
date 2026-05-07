import { useEffect, useState } from 'react';
import './App.css';
import type Athlete from './models/Athlete';

function App() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [athleteId, setAthleteId] = useState('');
  const [event, setEvent] = useState('100m');
  const [performance, setPerformance] = useState('');

  useEffect(() => {
    fetchAthletes();
  }, []);

  function fetchAthletes() {
    fetch(import.meta.env.VITE_BACK_URL + '/decathlon/athletes')
      .then(response => response.json())
      .then(data => setAthletes(data.content));
  }

  function addAthlete() {
    fetch(import.meta.env.VITE_BACK_URL + '/decathlon/athletes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        country: country
      })
    })
      .then(response => response.json())
      .then(() => {
        setName('');
        setCountry('');
        fetchAthletes();
      });
  }

  function deleteAthlete(id: number) {
    fetch(import.meta.env.VITE_BACK_URL + '/decathlon/athletes/' + id, {
      method: 'DELETE'
    })
     .then(() => fetchAthletes());
  }

  function addResult() {
    fetch(import.meta.env.VITE_BACK_URL + '/decathlon/results', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event: event,
        performance: Number(performance),
        athlete: {
          id: Number(athleteId)
        }
      })
    })
      .then(response => response.json())
      .then(() => {
        setAthleteId('');
        setEvent('100m');
        setPerformance('');
        fetchAthletes();
      });
  }

  return (
    <>
      <h1>Kümnevõistlus</h1>

      <label>Sportlase nimi</label>
      <br />
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button onClick={addAthlete}>Lisa sportlane</button>
      <br />

      <label>Riik</label>
      <br />
      <input
        value={country}
        onChange={(event) => setCountry(event.target.value)}
      />
      <br /><br />
      <h2>Lisa tulemus</h2>

      <label>Sportlase ID</label>
      <br />
      <input
        value={athleteId}
        onChange={(event) => setAthleteId(event.target.value)}
      />

      <br />

      <label>Ala</label>
      <br />
      <select value={event} onChange={(event) => setEvent(event.target.value)}>
        <option value="100m">100m</option>
        <option value="kaugushüpe">Kaugushüpe</option>
      </select>

      <br />

      <label>Tulemus</label>
      <br />
      <input
        value={performance}
        onChange={(event) => setPerformance(event.target.value)}
      />

      <button onClick={addResult}>Lisa tulemus</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nimi</th>
            <th>Riik</th>
            <th>Punktid</th>
            <th>Kustuta</th>
          </tr>
        </thead>

        <tbody>
          {athletes.map(athlete =>
            <tr key={athlete.id}>
              <td>{athlete.id}</td>
              <td>{athlete.name}</td>
              <td>{athlete.country}</td>
              <td>{athlete.totalPoints}</td>
              <td>
                <button onClick={() => deleteAthlete(athlete.id)}>
                  x
                </button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

export default App;