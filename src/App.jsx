import { useState } from 'react'
import './App.css'

import BtnStateFul from "./components/ButtonStateful";
import Card from "./components/CardStateless";




const App = () => {
  return (
    
      

    <div>
        <h1>My React App</h1>
        <BtnStateFul/>
      <Card 
        title="Первая карточка" 
        description="Это описание для первой карточки" 
      />
      <Card 
        title="Вторая карточка" 
        description="Описание для второй карточки, оно другое" 
      />
    </div>
  );
};

export default App