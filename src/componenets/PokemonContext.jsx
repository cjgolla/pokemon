import React from 'react'
import axios from 'axios'
import {useState} from 'react' 
import {useEffect} from 'react'
import {useRef} from 'react'

const [pokemon, setPokemon] = useState(null)
let pokemonId = useRef('null')

const getPokemon = () => {
  useEffect(()=> {
    pokemonId=Math.floor((Math.random() * 500))
      const results = axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
      .then(function (response) {
        data = response.data
        setPokemon(results)
        
      })
      .catch(function (error) {
        console.log(error);
      })
      
      
    }, [])
}


const PokemonContext = createContext({pokemon: pokemon, getPokemon: getPokemon})
export default PokemonContext;
