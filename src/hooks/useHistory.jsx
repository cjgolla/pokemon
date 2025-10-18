import {useState} from 'react'
import create from 'react'

const [history, setHistory] = useState([])
const [historyMarker, setHistoryMarker] = useState(-1)

const HistoryContext = createContext({history: history, setHistory: setHistory, historyMarker: historyMarker, setHistoryMarker: setHistoryMarker})

const useHistory = (range, state) => {
    const [history, setHistory] = useState([])
    const [historyMarker, setHistoryMarker] = useState(0)

    const addItem = (item) => {
        setHistory(prev=>prev.length === range ? [...prev.slice(1, range), item] : [...prev, item])
    }
    const removeItem = (target) => {
        setHistory(prev=> prev.filter((item)=> {
            item !== target;
        }))
    }
    const revertBackwards = (num) => {
        if(historyMarker - num <= 0) {
            setHistoryMarker(0)
            return history[0]
        }
        setHistoryMarker(prev=> prev - num)
        return history[historyMarker]
    } 

    const revertForward = (num) => {
        if(historyMarker + num >= range - 1) {
            setHistoryMarker(range - 1)
            return history[historyMarker]
        }
        setHistoryMarker(prev=> prev + num)
        return history[historyMarker]
    }

    return [addItem, removeItem, revertBackwards, revertForward]
}

export default useHistory
