const TOKEN = "SECURE_TOKEN_2025";
 const canvas = document.getElementById('c');
        const ctx = canvas.getContext('2d');
        const car = document.getElementById('car-container');
        
        let w, h, cx, cy;
        let currentSpeed = 0, visualSpeed = 0, offset = 0;
        let particles = [];
		
// ===== Android → JS =====
window.onAndroidEvent = function (type, data) {
  console.log("AndroidEvent:", type, data);

  switch (type) {

    case "speed": {
      const speed = Number(data.value) || 0;
      change(speed);
      break;
    }
  }
};

function change(Speed) {
	currentSpeed = Speed;
}

//change(10);



       

        function init() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            cx = w / 2; cy = h / 2;
            particles = Array.from({length: 120}, () => ({
                x: Math.random() * w, y: Math.random() * h, z: Math.random() * w,
                color: `hsl(${Math.random() * 360}, 100%, 75%)`
            }));
        }

        function draw() {
            visualSpeed += (currentSpeed - visualSpeed) * 0.15;
			
			//console.log(visualSpeed);
            let moveStep = (visualSpeed * 6.0) + 15; 
            offset += moveStep;
            let time = Date.now() * 0.002;

            // Hyper-Bounce Vibration
            let bounce = Math.sin(time * 4) * (visualSpeed * 0.1 + 3);
            let drift = Math.cos(time * 2) * (visualSpeed * 0.05);
            car.style.transform = `translateX(calc(-50% + ${drift}px)) translateY(${bounce}px) scale(${1 + Math.sin(time)*0.01})`;

            // Clear with slight trail for motion blur
            ctx.fillStyle = 'rgba(0,0,0,0.2)';
            ctx.fillRect(0, 0, w, h);

            // 1. PRISMATIC STAR-FIELD (3D Warp)
            particles.forEach(p => {
                p.z -= moveStep * 0.7;
                if (p.z <= 0) p.z = w;
                let sx = (p.x - cx) * (w / p.z) + cx;
                let sy = (p.y - cy) * (w / p.z) + cy;
                let size = (1 - p.z / w) * 8;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(sx, sy, size, 0, Math.PI * 2);
                ctx.fill();
            });

            // 2. LIQUID NEON MIRROR FLOOR
            for (let i = 0; i < (h - cy); i += 30) {
                let lineY = cy + ((i + offset) % (h - cy));
                let alpha = Math.pow((lineY - cy) / (h - cy), 3.5);
                let hue = (time * 50 + i) % 360;
                
                ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${alpha})`;
                ctx.lineWidth = 2 + (alpha * 6);
                ctx.beginPath(); 
                ctx.moveTo(cx - (w * alpha), lineY); 
                ctx.lineTo(cx + (w * alpha), lineY); 
                ctx.stroke();
            }

            // 3. SUPERNOVA CENTER BEAMS (Prismatic Pulse)
            ctx.shadowBlur = 50;
            for (let i = 0; i < 4; i++) {
                let yStart = cy + ((i * 300 + offset * 4) % (h - cy));
                let alpha = Math.pow((yStart - cy) / (h - cy), 5);
                let beamHue = (time * 100 + i * 40) % 360;
                
                ctx.shadowColor = `hsl(${beamHue}, 100%, 50%)`;
                ctx.lineWidth = 25;
                ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`; 
                ctx.beginPath();
                ctx.moveTo(cx, yStart); 
                ctx.lineTo(cx, yStart + (350 * alpha));
                ctx.stroke();
            }
            ctx.shadowBlur = 0;

            // 4. BASS-WAVE VORTEX (Ribbons)
            ctx.lineWidth = 5;
            ctx.strokeStyle = `hsla(${(time * 100) % 360}, 100%, 70%, ${0.2 + (visualSpeed * 0.005)})`;
            ctx.beginPath();
            ctx.moveTo(cx - 150, cy); ctx.lineTo(-w * 0.5, h);
            ctx.moveTo(cx + 150, cy); ctx.lineTo(w * 1.5, h);
            ctx.stroke();

            requestAnimationFrame(draw);
        }

        window.addEventListener('resize', init);
        init();
        draw();

// ===== Init =====
document.addEventListener("DOMContentLoaded", function () {

  console.log("androidApi =", window.androidApi);

  // Сообщаем Android, что JS готов
  if (window.androidApi && window.androidApi.onJsReady) {
    window.androidApi.onJsReady(TOKEN);
  }

});