import { useState } from 'react';
import State from './Components/state';
import Guess from './Components/Guess';
import GradingSystem from "./components/GradingSystem.jsx";
import ListDisplay from "./components/ListDisplay.jsx";
import Prime from "./components/Prime.jsx";
import PrimeListChecker from "./components/PrimeListChecker.jsx";
import Counter from "./components/Counter.jsx";

function App() {

  return(
      <div className="App">
          <Counter/>
          <State/>
      <Guess/>
          <GradingSystem/>
          <ListDisplay/>
          <Prime/>
          <PrimeListChecker/>

      </div>
  );

}

export default App;