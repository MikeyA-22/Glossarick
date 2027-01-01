import { useState, useEffect } from 'react'
import fetchData from "./utils/fetchData.jsx";
import deleteData from "./utils/deleteData.jsx";
import Flashcard from "./Flashcard.jsx";
import DeleteData from "./utils/deleteData.jsx";





const API_URL = 'http://localhost:3001';

// Function to render a list of cards
function CardList({backToList, editCard, startQuiz}) {

    // keep cards blank, fetch it, then set it from there
    const [cards, setCards] = useState([]);
    const [error, setError] = useState(null);
    useEffect(() =>{
        fetch(`${API_URL}`)
            .then(response =>{ return response.json();
    })
            .then(data=> {setCards(data)})
    }, []);






    // Clear all cards, TODO: Make this usable
    function handleClear() {
        localStorage.removeItem('vocabCards');
        setCards([]);
    }


    // Delete card
    function deleteCard(id) {
        const updated = cards.filter(card => card.id !== id);
        setCards(updated);
        /*localStorage.setItem('vocabCards', JSON.stringify(updated));*/
        DeleteData(id, API_URL)


    }



    if (error) return <p>{error.message}. Refresh to try again.</p>

    // Classic react return
    return <>
        <h3>My Vocab</h3>
        <ul>

            {
                cards.map((card) => (<Flashcard key = {card.id} flashcard = {card} clickable={false} editCard={editCard} deleteCard={deleteCard}/>))


            }
        </ul>

        <button className='button' onClick={backToList}>Add new Card</button>
        <button className='button' onClick={startQuiz}>Start Quiz</button>
    </>
}



export default CardList
//<button className='button' onClick={handleClear}>Clear Cards</button>