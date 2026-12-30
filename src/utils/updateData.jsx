async function updateData(card, API_URL) {
    let id = card.id
    let english = card.english
    let yoruba = card.yoruba
    let retention = card.retention

    const resp = await fetch(`${API_URL}/flashcards/${card.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        // Card is undefined
        body: JSON.stringify({english,yoruba,retention})
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.ok;
}

export default updateData