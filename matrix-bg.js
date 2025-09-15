class MatrixBackground {
    constructor() {
        this.canvas = document.getElementById('matrix-bg');
        this.ctx = this.canvas.getContext('2d');
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.charArray = this.chars.split('');
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];

        this.initCanvas();
        this.initDrops();
        this.animate();

        window.addEventListener('resize', () => this.handleResize());
    }

    initCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    initDrops() {
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = {
                y: Math.random() * this.canvas.height,
                speed: Math.random() * 3 + 2,
                opacity: Math.random() * 0.5 + 0.3
            };
        }
    }

    handleResize() {
        this.initCanvas();
        this.initDrops();
    }

    draw() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = 0; i < this.drops.length; i++) {
            const drop = this.drops[i];
            const char = this.charArray[Math.floor(Math.random() * this.charArray.length)];

            const brightness = Math.random() * 0.5 + 0.5;
            const green = Math.floor(255 * brightness);
            this.ctx.fillStyle = `rgba(0, ${green}, 0, ${drop.opacity})`;
            this.ctx.font = `${this.fontSize}px monospace`;

            this.ctx.fillText(char, i * this.fontSize, drop.y);

            drop.y += drop.speed;

            if (drop.y > this.canvas.height && Math.random() > 0.975) {
                drop.y = 0;
                drop.speed = Math.random() * 3 + 2;
                drop.opacity = Math.random() * 0.5 + 0.3;
            }
        }
    }

    animate() {
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MatrixBackground();
});