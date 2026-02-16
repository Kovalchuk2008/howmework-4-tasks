import React from 'react'
import './App.css';
import {FilmList} from './components/Films/Films.js';
import { Myself, MyselfList } from './components/Myself/Myself.js';
import { ClockDisplay, ClockDisplayList } from './components/ClockDisplay/ClockDisplay.js';
import { Pets, PetsList } from './components/Pets/Pets.js';
export function App() {
  return (
    <div className="App"> 
   <FilmList />
   <MyselfList />
   <ClockDisplayList />
   <PetsList/>
    </div>
  );
}

export default App;