// Landing page: lets the user pick which part of the app to open
const PAGES = [
    { view: 'list', label: 'Card List', description: 'Browse, edit, and delete your cards' },
    { view: 'maker', label: 'Card Maker', description: 'Create a new vocabulary card' },
    { view: 'quiz', label: 'Quiz', description: 'Test yourself on your cards' },
];

function HomePage({ onNavigate }) {
    return (
        <div className="home">
            <h1>Glossarick</h1>
            <div className="home-options">
                {PAGES.map(page => (
                    <button
                        key={page.view}
                        className="home-option"
                        onClick={() => onNavigate(page.view)}
                    >
                        <h2>{page.label}</h2>
                        <p>{page.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default HomePage;
