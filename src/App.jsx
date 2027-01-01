import { useState } from 'react'
import './App.css'
import HomePage from './HomePage'
import CardMaker from './CardMaker'
import CardList from './CardList'
import Quiz from './Quiz'


// Main Application
function App() {
    const [view, setView] = useState('home');
    const [card, setSelectedCard] = useState(null);
    const [showTranslation, setShowTranslation] = useState(false);

    function editCard(card){
        setSelectedCard(card);
        setView('maker');
    }

    function navigate(nextView){
        setSelectedCard(null);
        setView(nextView);
    }


    return (
        <>
            {view !== 'home' && <button className="home-button" onClick={() => navigate('home')}>Home</button>}
            {view === 'list' && <button onClick={() => setShowTranslation(!showTranslation)}>Translate</button>}
            {view === 'home' && <HomePage onNavigate={navigate}/>}
            {view === 'maker' && <CardMaker onCardAdded={() => setView('list')}  editCard={card}/>}

            {view === 'list' && <CardList backToList={() =>{
                setView('maker');
                setSelectedCard(null);

            }



            } editCard = {editCard}
            startQuiz={() => setView('quiz')}
            translate={showTranslation}
            />}
            {view === 'quiz' && <Quiz toList={() => {setView('list')}}/>}
        </>
    )
}



export default App
