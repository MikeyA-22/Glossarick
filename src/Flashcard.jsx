import { useState } from 'react'

const Flashcard = ({ flashcard, clickable, editCard, deleteCard, showTranslation}) => {
    const [text, setText] = useState(flashcard.yoruba)
    const [etext, setEText] = useState(flashcard.english)
    const [backgroundColor, setBackgroundColor] = useState('lightblue')

    const flipCard = () => {
        if (text === flashcard.yoruba) { // show the answer
            setText(flashcard.english);
            setBackgroundColor('lightgreen');
        } else {
            setText(flashcard.yoruba); // show the question
            setBackgroundColor('darkblue');
        }
    }



    // set the style dynamically using the backgroundColor state
    const style = {background: backgroundColor}

    if (!clickable && showTranslation === true) {
        return (
            <li className="card-row">
                <p> {text} : {etext} </p>

                <button onClick={() => editCard(flashcard)}>edit</button>
                <button onClick={() => deleteCard(flashcard.id)}>delete</button>
            </li>
        )
    }
    else if (!clickable){
        return (
            <li className="card-row">
                <p> {text} : <span className="strike"> {etext} </span></p>

                <button onClick={() => editCard(flashcard)}>edit</button>
                <button onClick={() => deleteCard(flashcard.id)}>delete</button>
            </li>
        )
    }


    return (
        <li className="card-row" onClick={flipCard} style={style}>
            <p>{text}</p>
        </li>
    )
}
export default Flashcard