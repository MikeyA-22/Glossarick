//update function to update VocabCards.json using DELETE method in json format if resp.ok is true then successfully delete else not success
async function deleteData(id, API_URL) {
    const resp = await fetch(`${API_URL}/flashcards/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
    });
    return resp.ok;
}

export default deleteData