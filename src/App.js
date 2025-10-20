import './App.css';
import imagen1 from '../src/images/rick-morty.png'
import { useState } from 'react';
import Characters from './components/Characters.js'

function App() {
  const [characters, setCharacters] = useState(null);
  const reqApi = async() => {
    const api = await fetch ('https://rickandmortyapi.com/api/character');
    console.log(api);
    const characterApi = await api.json();
    setCharacters(characterApi.results);
    console.log(characters);
  }
  return (
    <div className="App">
      <header className="App-header">
      <h1 className='title'>Rick & Morty</h1>
      {characters ?(
          <Characters characters={characters}></Characters>
      ):(
        <>
          <img src={imagen1} alt='noFile' className='img-home'/>
          <button onClick={ reqApi } className='btn-search'>Buscar personajes</button>
        </>
      )}

      </header>
    </div>
  );
}

export default App;
