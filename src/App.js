import { useState } from 'react';
import React from 'react';
import './App.css';

function App() {
  const [salom, alik] = useState([
    {title: "Matematika", id: 1},
    {title: "Algebra", id: 2},
    {title: "Rus tili", id: 3},
 {title: "Biologiya", id: 4},
 {title: "Tarix", id: 5},
 {title: "Fizika", id: 6},
 {title: "Kimyo", id: 7},


  ]);

  const [classmates, setClassmates] = useState([
    {name: "Bobur", id: 1, grade: "9-B"},
    {name: "Behruz", id: 2, grade: "9-B"},
    {name: "Maqsad", id: 3, grade: "9-B"},
    {name: "Ibrat", id: 4, grade: "9-B"},
    {name: "Ibodulla", id: 5, grade: "9-B"},
    {name: "Hojiakbar", id: 6, grade: "9-B"},
  ]);

  const deletee = (id) => {
    alik((pre) => {
      return pre.filter((event) => {
        return event.id !== id;
      })
    })
  }

  const deleteClassmate = (id) => {
    setClassmates((prev) => {
      return prev.filter((classmate) => {
        return classmate.id !== id;
      })
    })
  }

  return (
    <div className="App">
      <div className="container">
        <div className="section">
          <h2>Dars Jadvali</h2>
          {salom.map((sat) => {
            return (
              <div key={sat.id} className='card'>
                <h1>{sat.title}</h1>
                <button onClick={() => deletee(sat.id)}>o'chir</button>
              </div>
            )
          })} 
        </div>
        
        <div className="section">
          <h2>Sinf Doshlarim</h2>
          {classmates.map((classmate) => {
            return (
              <div key={classmate.id} className='card'>
                <h1>{classmate.name}</h1>
                <p>Sinf: {classmate.grade}</p>
                <button onClick={() => deleteClassmate(classmate.id)}>o'chir</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );  
}

export default App;