document.getElementById('postIntBtn').addEventListener('click', async () => {
    const data = {
        users_id_user: document.getElementById('intUserId').value,
        doctors_id_doctors: document.getElementById('intDocId').value,
        product_name: document.getElementById('intProd').value,
        comment: document.getElementById('intComm').value,
        rating: document.getElementById('intRate').value,
        type: "Consulta"
    };

    const response = await fetch('/interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        alert("¡Interacción guardada!");
    } else {
        const error = await response.json();
        alert("Error: " + error.error);
    }
});