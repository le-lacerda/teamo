<script>
    const container = document.getElementById('heart-container');
    const totalFlowers = 150; // Quantidade de flores

    function createHeart() {
        for (let i = 0; i < totalFlowers; i++) {
            setTimeout(() => {
                const flower = document.createElement('div');
                flower.className = 'flower';
                
                // Equação paramétrica do coração
                const t = (i / totalFlowers) * 2 * Math.PI;
                const x = 16 * Math.pow(Math.sin(t), 3);
                const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
                
                // Ajuste de escala e posicionamento
                const posX = 300 + x * 15;
                const posY = 300 + y * 15;

                flower.style.left = `${posX}px`;
                flower.style.top = `${posY}px`;
                
                // Variação leve de cor para as flores
                const colors = ['#ff85a2', '#ffb3c1', '#fb6f92', '#ffc2d1'];
                flower.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                container.appendChild(flower);
            }, i * 30); // Delay entre cada flor para o efeito de desenho
        }
    }

    window.onload = createHeart;
</script>