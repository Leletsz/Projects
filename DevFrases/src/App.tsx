import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'
function App() {
  const [text, setText] = useState("")
  const [categorySlct, setcategorySlct] = useState(0)

  const allFrases = [
    {
      id: 1,
      nome: "Motivação",
      frases: [
        'Siga os bons e aprenda com eles.',
        'O bom-senso vale mais do que muito conhecimento.',
        'O riso é a menor distância entre duas pessoas.', 
        'Deixe de lado as preocupações e seja feliz.',
        'Realize o óbvio, pense no improvável e conquiste o impossível.',
        'Acredite em milagres, mas não dependa deles.',
        'A maior barreira para o sucesso é o medo do fracasso.'
      ]
    },
    {
      id: 2,
      nome: "Emotiva",
      frases: [
      'Acordar de bem com a vida é o primeiro passo para ter um dia abençoado! Bom dia, família!', 
      'A melhor forma de acordar é pular da cama e se preparar para correr atrás de todos os seus sonhos! Bom dia, mundo!', 
      'Escreva em seu coração: todo dia é o melhor dia do ano.',
      'Bom dia! Não se esqueça que a sua alma é o reflexo do sol, tão forte e brilhante quanto um girassol.',
      ]
    },
    {
      id: 3,
      nome: "Boa noite",
      frases: [
        'Boa noite durma bem',
        'Teste frase boa noite'
      ]
    }
  ]
  function handleSwitch(index: number){
    setcategorySlct(index)
  }
  function gerarFrase(){
    let randomnumb = Math.floor(Math.random() * allFrases[categorySlct].frases.length)
    setText(allFrases[categorySlct].frases[randomnumb])
  }
  return (
    <div className='container'>
      <img src={logo}></img>
      <h2 className='title'>Categorias</h2>
      <section className='category-area'>
        {allFrases.map((item, index)=>(
          <button 
          className='category-btn' 
          key={item.id}
          style={{ borderWidth: item.nome === allFrases[categorySlct].nome ? 2:0,
            borderColor: "#00eeffff"}}
            onClick={()=>handleSwitch(index)}>{item.nome}</button>
        ))}
      </section>
      <button className='btn-generator' onClick={gerarFrase}>Gerar Frase</button>
      {text !== '' && <p className='btn-frase'>"{text}"</p>}
    </div>
  )
}

export default App
