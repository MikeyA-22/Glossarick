import {useEffect, useState} from "react";
import Flashcard from "./Flashcard.jsx";
import updateData from "./utils/updateData.jsx";


const API_URL = 'http://localhost:3001';

function Quiz({toList}){
    const [cards, setCards] = useState([]);
    const [quizCards, setQuizCards] = useState([]);

    const [isDisabled, setIsDisabled] = useState(false);
    const[word, setWord] = useState('');
    const [className, setClassName] = useState("strike");
    const [correctAnswers, setCorrectAnswers] = useState('');
    const [index, setIndex] = useState(0);
    const card = quizCards[index];
    let hasNext = index < cards.length - 1;

    const [correctCards, setCorrectCards] = useState([]);


    useEffect( () => {
        fetch(`${API_URL}`)
            .then(response => {
                return response.json();
            })
            .then(data => {
                setCards(data)
                const sequencedData = data.map((card, index) => ({
                    ...card,
                    sequenceNumber: index + 1,
                }));


                setQuizCards(sequencedData);

            })

    }, []);

    if (quizCards.length === 0) return <p>Loading...</p>;





    function Increment(correct){
        let updatedCorrect = correctCards;
        if (correct && hasNext){
            if (quizCards[index].retention < 5) quizCards[index].retention++;


            updatedCorrect = [...correctCards,quizCards[index]];
            setCorrectCards(updatedCorrect);
            updateData(quizCards[index], API_URL);
        }
        if(hasNext){
            setIndex(index+1);
            setWord('');
            setClassName("strike");
        }
        else{
            if (correct){
                if (quizCards[index].retention < 5) quizCards[index].retention++;
                updatedCorrect = [...correctCards,quizCards[index]];
                updateData(quizCards[index], API_URL);
            }
            setIsDisabled(true);
            setCorrectAnswers("Correct Answers: ");
            console.log(updatedCorrect);
            localStorage.setItem('vocabCards', JSON.stringify(cards));
            setCorrectCards(updatedCorrect);

        }


    }


    function RevealAnswer(){
     setClassName("");
    }

    function handleWordChange(e){
        setWord(e.target.value);
    }




    return (
        <>
            <div>
                <Flashcard key ={card.sequenceNumber} flashcard={card} clickable={true}/>
                <input placeholder="your answer" type="text" value={word} onChange={handleWordChange}/>
            </div>
            <div>

                <button disabled={isDisabled} onClick={() => Increment(true)}>✅</button>
                <button disabled={isDisabled} onClick={() => Increment(false)}>❌</button>
            </div>
            <button onClick={toList}>Back to List</button>
            <p> {correctAnswers} </p>
            {correctAnswers && correctCards.map((card, index) => (
                <p key={index}> {card.yoruba} : <progress value = {card.retention} max = {5}/>  </p>

            ))}





        </>
    );
}


export default Quiz

//<button onClick={startQuiz}>button</button>
//