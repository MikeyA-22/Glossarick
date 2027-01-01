async function addData(card, API_URL) {
    let id = card.id
    let english = card.english
    let yoruba = card.yoruba
    let retention = card.retention
    const resp = await fetch(`${API_URL}/flashcards/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Card is undefined
        body: JSON.stringify({id,english,yoruba,retention})
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.ok;

}

export default addData