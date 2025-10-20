 function playGame(gameNumber) {
            const gameNames = {
                1: 'Memory Cats',
                2: 'Catch the Words',
                3: 'Kitty Trivia',
                4: 'Sentence Builder',
                5: 'Vocabulary Quest',
                6: 'Spelling Cat'
            };
            
            alert('🐱 Cargando ' + gameNames[gameNumber] + '...\n\n¡Prepárate para aprender inglés de forma divertida!');
            
            // Cuando tengas los juegos listos, usa esto:
            // window.location.href = 'juego' + gameNumber + '.html';
        }

        // Animación de entrada para las tarjetas
        window.addEventListener('load', function() {
            const cards = document.querySelectorAll('.game-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150);
            });
        });

        // Efecto de pulsación en las tarjetas
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', function(e) {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            });
        });