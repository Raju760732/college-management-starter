
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Students(){
  const [students, setStudents] = useState([]);

  useEffect(()=>{
    axios.get(process.env.REACT_APP_API_URL + '/students')
         .then(r => setStudents(r.data))
         .catch(()=>{});
  },[]);

  return (
    <div>
      <h2>Students</h2>
      <ul>
        {students.map(s => <li key={s.id}>{s.name} - {s.roll_no}</li>)}
      </ul>
    </div>
  );
}
