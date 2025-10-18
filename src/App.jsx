import react from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'



function App() {
  const [history, setHistory] = useState([])
  const [historyMarker, setHistoryMarker] = useState(-1)
  const [pokemon, setPokemon] = useState()
  const [id, setId] = useState();
  const [image, setImage] = useState('')
  const [render, rerender] = useState(true)
  const [name, setName] = useState('')
  let pokemonId = useRef('null')
  let data = useRef('')

  const goBack = (history) => {
    setHistoryMarker(prev=> prev - 1);
    setName(history[historyMarker-1].name)
    setId(history[historyMarker-1].id)
    console.log()
    console.log(history[historyMarker])
  }

  const goForward = (history) => {

    console.log(history)
    setHistoryMarker(prev=> prev + 1)
    setPokemon(history[historyMarker+1])
    setId(history[historyMarker+1].id)
    setName(history[historyMarker+1].name)
  }

  const newPokemon = () => {
    setHistory
  }


  useEffect(()=> {
    pokemonId=Math.floor((Math.random() * 500))
      const results = axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
      .then(function (response) {
        data = response.data
        setPokemon(data)
        setName(data.name)
        setId(data.id)
        setHistory(history.length < 8 ? [...history, {name: data.name, id: data.id}] : [...history.slice(1, 8), {name: data.name, id: data.id}])
        setHistoryMarker(prev=> prev >= 7  ? 7 : prev + 1)
        
        /* console.log(historyMarker === history.length - 1) */
        console.log(historyMarker);
        
        
      })
      .catch(function (error) {
        console.log(error);
      })
      
    }, [render])



  return (
    <>
    <main style={{background: "white", color: "navy", padding: "20px", borderRadius: "15px"}}>
      <h1>{name}</h1>
      <div style={{height: '500px', width:'500px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <img className="pokemonImg" src={`https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/${id}.png`} onError={(e)=> e.target.src = `https://img.pokemondb.net/artwork/large/${name}.jpg`} alt={`${name} ${id}`}/>
      
      <br></br>
      </div>
      <button
      disabled = {historyMarker < 1}
        onClick={()=>goBack(history)}
      >Prev</button>
      <button
        onClick={()=>rerender(!render)}
      >Click for new pokemon</button>
      <button
      disabled = {historyMarker === history.length -1}
        onClick={()=>goForward(history)}
      >Forward</button>
      </main>
    </>
  )
}

export default App
