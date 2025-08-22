import { useState } from 'react';
import './App.css';
import Main from './pages/Main';
import Routers from './router/Routers';
import { BrowserRouter } from 'react-router';



function App() {

  return (
    <BrowserRouter>
      <Routers />
    </BrowserRouter>
  )
}

export default App



