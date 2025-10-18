import React from 'react'

import {useState} from 'react' 
import {useEffect} from 'react'
import {useRef} from 'react'
export default function GetPokemon() {

    let pokemonId = useRef('null')
    const Pokemon = () => {
    
    useEffect(()=> {
              useEffect(()=> {
    pokemonId=Math.floor((Math.random() * 500))
    const results = axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
      .then(function (response) {
        data = response.data
        return data;
      })
      .catch(function (error) {
        console.log(error);
      })
      
    }, [])
        })
    }

}
