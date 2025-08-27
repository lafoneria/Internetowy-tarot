document.addEventListener('DOMContentLoaded', () => {

    const drawButton = document.getElementById('draw-card-btn');
    const cardContainer = document.getElementById('card-container');
    const cardMeaningContainer = document.getElementById('card-meaning');
    const searchInput = document.querySelector('.search-container input');

    let currentUserQuestion = null; // Zmienna do przechowywania aktualnego pytania

    // Uproszczona baza danych kart tarota
    const tarotDeck = [
        { name: 'Głupiec', meaning: 'nowych początków, niewinności i spontaniczności.', image: 'images/fool.jpg' },
        { name: 'Mag', meaning: 'manifestacji, siły woli i kreatywności.', image: 'images/magician.jpg' },
        { name: 'Kapłanka', meaning: 'intuicji, podświadomości i tajemnicy.', image: 'images/high_priestess.jpg' },
        { name: 'Cesarzowa', meaning: 'płodności, kobiecości i obfitości.', image: 'images/empress.jpg' },
        { name: 'Cesarz', meaning: 'autorytetu, struktury i kontroli.', image: 'images/emperor.jpg' },
        { name: 'Kochankowie', meaning: 'miłości, harmonii i ważnych wyborów.', image: 'images/lovers.jpg' },
        { name: 'Rydwan', meaning: 'kontroli, zwycięstwa i determinacji.', image: 'images/chariot.jpg' },
        { name: 'Sprawiedliwość', meaning: 'sprawiedliwości, prawdy i konsekwencji.', image: 'images/justice.jpg' },
        { name: 'Wieża', meaning: 'nagłej zmiany, chaosu i objawienia.', image: 'images/tower.jpg' },
        { name: 'Gwiazda', meaning: 'nadziei, wiary i odnowy duchowej.', image: 'images/star.jpg' },
        { name: 'Słońce', meaning: 'sukcesu, witalności i radości.', image: 'images/sun.jpg' },
        { name: 'Świat', meaning: 'zakończenia, spełnienia i podróży.', image: 'images/world.jpg' }
    ];

    function drawThreeCards() {
        if (tarotDeck.length < 3) {
            cardMeaningContainer.innerHTML = '<h2>Za mało kart w talii, aby wylosować trzy!</h2>';
            return;
        }

        const drawnIndices = new Set();
        while (drawnIndices.size < 3) {
            const randomIndex = Math.floor(Math.random() * tarotDeck.length);
            drawnIndices.add(randomIndex);
        }

        const drawnCards = Array.from(drawnIndices).map(index => tarotDeck[index]);
        
        displayCards(drawnCards);
        generateProphecy(drawnCards, currentUserQuestion); // Przekazujemy pytanie do AI
    }

    function displayCards(cards) {
        cardContainer.innerHTML = cards.map(card => `
            <div class="tarot-card">
                <img src="${card.image}" alt="${card.name}">
                <h3>${card.name}</h3>
            </div>
        `).join('');
    }

    async function generateProphecy(cards, question) { // Dodajemy pytanie jako parametr
        if(question) {
            cardMeaningContainer.innerHTML = '<h2>Analizuję Twoje pytanie i układ kart...</h2>';
        } else {
            cardMeaningContainer.innerHTML = '<h2>Analizuję układ kart...</h2>';
        }

        try {
            const response = await fetch('http://localhost:3003/api/prophecy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ cards, question }), // Wysyłamy karty i pytanie
            });

            if (!response.ok) {
                throw new Error('Błąd podczas komunikacji z AI.');
            }

            const data = await response.json();
            cardMeaningContainer.innerHTML = `
                <h2>Twoja Przepowiednia</h2>
                <p>${data.prophecy}</p>
            `;

        } catch (error) {
            console.error('Błąd:', error);
            cardMeaningContainer.innerHTML = '<h2>Wystąpił błąd. Nie można było wygenerować przepowiedni.</h2>';
        }
    }

    drawButton.addEventListener('click', () => {
        currentUserQuestion = null; // Resetujemy pytanie po kliknięciu przycisku
        drawThreeCards();
    });

    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const question = searchInput.value;
            if (question.trim() !== '') {
                currentUserQuestion = question;
                searchInput.value = ''; // Czyścimy pole
                cardMeaningContainer.innerHTML = `<p>Twoje pytanie: "<strong>${question}</strong>". Losuję karty, aby znaleźć odpowiedź...</p>`;
                setTimeout(drawThreeCards, 1000); // Losujemy karty po chwili
            }
        }
    });

});
