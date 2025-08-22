import logo from './logo.svg';
import './App.css';
import NovoConteudo from './NovoConteudo.js';
import React, {useState} from 'react';
import NovoConteudo2 from './NovoConteudo2.js';


function App() {
  const [stra, setStra] = useState("Ola mundo");

  function handleClick()
  {
    setStra ('Olá mundo que foi carregado.')

  }

  return (
    <div className="App">
      <h1>{stra}</h1>
        <NovoConteudo></NovoConteudo>
        <NovoConteudo valor ="texto adicional" >
        </NovoConteudo>
        
      <h3><NovoConteudo2 valor = "AAAAAAAAAAAAAAAAAAAAAAAAA">
        </NovoConteudo2></h3>
        
        <button onClick ={()=> handleClick()} > 
        Clique para mudar
      </button>
    </div>
    );

}

export default App;
