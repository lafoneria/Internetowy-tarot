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

    // Definicja kart pozytywnych i negatywnych
    const positiveCards = ['Cesarz', 'Cesarzowa', 'Kochankowie', 'Słońce', 'Świat', 'Sprawiedliwość'];
    const negativeCards = ['Głupiec', 'Mag', 'Kapłanka', 'Rydwan', 'Wieża', 'Gwiazda'];

    // Opisy wyglądu postaci na kartach (na podstawie standardowego tarota Rider-Waite)
    const appearanceDescriptions = {
        'Głupiec': 'młody mężczyzna z plecakiem, jasne włosy, beztroski wyraz twarzy',
        'Mag': 'mężczyzna w czerwonej szacie z różdżką, ciemne włosy, skoncentrowany',
        'Kapłanka': 'kobieta w niebieskiej szacie z welonem, jasne włosy, mądry wyraz twarzy',
        'Cesarzowa': 'kobieta w koronie na głowie, jasne włosy, siedzącą na tronie z berłem',
        'Cesarz': 'mężczyzna w zbroi na tronie, ciemne włosy, władczy wyraz twarzy',
        'Kochankowie': 'młoda para - mężczyzna i kobieta, jasne włosy, stojący przed aniołem',
        'Rydwan': 'mężczyzna w zbroi na rydwanie, jasne włosy, triumfalny wyraz twarzy',
        'Sprawiedliwość': 'kobieta z wagą i mieczem, ciemne włosy, poważny wyraz twarzy',
        'Wieża': 'wysoka wieża z piorunami, dwie postacie spadające',
        'Gwiazda': 'kobieta naga klęcząca nad wodą, jasne włosy, spokojny wyraz twarzy',
        'Słońce': 'dziecko na koniu pod słońcem, jasne włosy, radosny wyraz twarzy',
        'Świat': 'kobieta owinięta w tkaninę, jasne włosy, taneczny wyraz twarzy'
    };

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
        generateProphecy(drawnCards, currentUserQuestion);
    }

    function displayCards(cards) {
        cardContainer.innerHTML = cards.map(card => `
            <div class="tarot-card">
                <img src="${card.image}" alt="${card.name}">
                <h3>${card.name}</h3>
            </div>
        `).join('');
    }

    function generateProphecy(cards, question = null) {
        if(question) {
            cardMeaningContainer.innerHTML = '<h2>Analizuję Twoje pytanie i układ kart...</h2>';
        } else {
            cardMeaningContainer.innerHTML = '<h2>Analizuję układ kart...</h2>';
        }

        // Symulacja opóźnienia
        setTimeout(() => {
            const prophecy = generateSummary(cards, question);
            
            const [card1, card2, card3] = cards;
            const cardNames = cards.map(c => c.name);

            const template = `Twoja droga rozpoczyna się pod znakiem <strong>${card1.name}</strong>, co symbolizuje ${card1.meaning} W centrum wydarzeń stoi <strong>${card2.name}</strong>, niosąc ze sobą energię ${card2.meaning} Twoja przyszłość rysuje się w świetle <strong>${card3.name}</strong>, co zapowiada ${card3.meaning}`;

            cardMeaningContainer.innerHTML = `
                <h2>Twoja Przepowiednia</h2>
                <p>${template}</p>
                <br>
                <p>${prophecy}</p>
            `;
        }, 1500);
    }

    // Funkcja do analizy typu pytania
    function analyzeQuestionType(question) {
        const lowerQuestion = question.toLowerCase();

        // Pytania tak/nie
        const yesNoPatterns = [
            /\bczy\b/, /\bjest\b.*\?/, /\bbędzie\b.*\?/, /\buda się\b/,
            /\bzostanie\b.*\?/, /\bmoże\b.*\?/, /\bpowieść\b.*\?/
        ];

        // Pytania o wygląd
        const appearancePatterns = [
            /\bjak wygląda\b/, /\bkto to\b/, /\bjaki jest\b.*wygląd/,
            /\bjak wyglądała\b/, /\bjak wyglądał\b/, /\bpostać\b/,
            /\bkim jest\b/, /\bjak się prezentuje\b/
        ];

        if (yesNoPatterns.some(pattern => pattern.test(lowerQuestion))) {
            return 'yesno';
        } else if (appearancePatterns.some(pattern => pattern.test(lowerQuestion))) {
            return 'appearance';
        } else {
            return 'contextual';
        }
    }

    // Funkcja generowania odpowiedzi na pytania o wygląd
    function generateAppearanceResponse(question, cards) {
        const primaryCard = cards[0]; // Główna karta
        const appearance = appearanceDescriptions[primaryCard.name];

        if (appearance) {
            return `Na Twoje pytanie: "<strong>${question}</strong>" - karty wskazują na osobę, która <strong>${appearance}</strong>. To sugeruje, że ${primaryCard.meaning}`;
        } else {
            return `Na Twoje pytanie: "<strong>${question}</strong>" - karty ${cards.map(c => c.name).join(', ')} symbolizują ${primaryCard.meaning}`;
        }
    }

    // Funkcja generowania kontekstowych odpowiedzi
    function generateContextualResponse(question, cards) {
        const lowerQuestion = question.toLowerCase();
        const cardNames = cards.map(c => c.name);
        let contextType = '';

        // Analiza kontekstu pytania
        if (lowerQuestion.includes('miłość') || lowerQuestion.includes('związek') || lowerQuestion.includes('partner')) {
            contextType = 'miłość';
        } else if (lowerQuestion.includes('praca') || lowerQuestion.includes('kariera') || lowerQuestion.includes('zawód')) {
            contextType = 'praca';
        } else if (lowerQuestion.includes('pieniądz') || lowerQuestion.includes('finanse') || lowerQuestion.includes('bogactwo')) {
            contextType = 'finanse';
        } else if (lowerQuestion.includes('zdrowie') || lowerQuestion.includes('choroba')) {
            contextType = 'zdrowie';
        } else if (lowerQuestion.includes('przyszłość') || lowerQuestion.includes('los')) {
            contextType = 'przyszłość';
        } else {
            contextType = 'ogólne';
        }

        const responses = {
            miłość: `W kwestiach miłości karty ${cardNames.join(', ')} wskazują na ${cards[0].meaning} Karty sugerują, że w Twoich relacjach pojawi się nowy wymiar związany z ${cards[1].meaning}`,
            praca: `W sprawach zawodowych karty ${cardNames.join(', ')} zapowiadają ${cards[0].meaning} To czas na ${cards[1].meaning} w Twojej karierze.`,
            finanse: `W kwestiach finansowych karty ${cardNames.join(', ')} symbolizują ${cards[0].meaning} Karty sugerują ${cards[1].meaning} w zarządzaniu zasobami.`,
            zdrowie: `W sprawach zdrowotnych karty ${cardNames.join(', ')} niosą przesłanie o ${cards[0].meaning} To czas na ${cards[1].meaning} w dbaniu o siebie.`,
            przyszłość: `Patrząc w przyszłość, karty ${cardNames.join(', ')} wskazują na ${cards[0].meaning} Przed Tobą ${cards[1].meaning} które odmieni Twój los.`,
            ogólne: `Na Twoje pytanie: "${question}" - karty ${cardNames.join(', ')} niosą przesłanie o ${cards[0].meaning} Energia kart sugeruje ${cards[1].meaning} w tej sytuacji.`
        };

        return responses[contextType] || responses['ogólne'];
    }

    function generateSummary(cards, question = null) {
        const cardNames = cards.map(c => c.name);

        let summary = '';

        if (!question) {
            // Bez pytania - standardowa interpretacja
            const positiveCount = cardNames.filter(name => positiveCards.includes(name)).length;
            const negativeCount = cardNames.filter(name => negativeCards.includes(name)).length;
            const isPositive = positiveCount >= 2 ? true : negativeCount >= 2 ? false : Math.random() > 0.5;

            summary = isPositive
                ? `Karty ${cardNames.join(', ')} niosą <strong>pozytywną energię</strong> i zapowiadają pomyślny rozwój wydarzeń w Twoim życiu.`
                : `Karty ${cardNames.join(', ')} wskazują na <strong>wyzwania i trudności</strong>, które będą wymagały od Ciebie siły i determinacji.`;
        } else {
            // Z pytaniem - analizujemy typ
            const questionType = analyzeQuestionType(question);

            if (questionType === 'yesno') {
                // Pytanie tak/nie - używamy starej logiki
                const positiveCount = cardNames.filter(name => positiveCards.includes(name)).length;
                const negativeCount = cardNames.filter(name => negativeCards.includes(name)).length;
                const isPositive = positiveCount >= 2 ? true : negativeCount >= 2 ? false : Math.random() > 0.5;

                summary = isPositive
                    ? `Na Twoje pytanie: "<strong>${question}</strong>" - karty wskazują na <strong>pozytywną odpowiedź</strong>. Energia kart ${cardNames.join(', ')} sugeruje pomyślny rozwój wydarzeń i spełnienie Twoich oczekiwań.`
                    : `Na Twoje pytanie: "<strong>${question}</strong>" - karty wskazują na <strong>negatywną lub trudną odpowiedź</strong>. Energia kart ${cardNames.join(', ')} sugeruje wyzwania i przeszkody, które należy pokonać.`;
            } else if (questionType === 'appearance') {
                // Pytanie o wygląd
                summary = generateAppearanceResponse(question, cards);
            } else {
                // Pytanie kontekstowe
                summary = generateContextualResponse(question, cards);
            }
        }

        return `<strong>Interpretacja:</strong> ${summary}`;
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
