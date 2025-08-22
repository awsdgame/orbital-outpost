// script.js
// Orbital Outpost Game Script
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    let score = 0;
    let health = 100;

    const base = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: 30
    };

    let projectiles = [];
    let asteroids = [];

    // Shoot projectile
    document.addEventListener("click", e => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const dx = mouseX - base.x;
      const dy = mouseY - base.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      projectiles.push({
        x: base.x,
        y: base.y,
        dx: dx/dist * 5,
        dy: dy/dist * 5,
        radius: 5
      });
    });

    // Spawn asteroids
    function spawnAsteroid() {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.max(canvas.width, canvas.height) / 2 + 50;
      const x = base.x + Math.cos(angle) * distance;
      const y = base.y + Math.sin(angle) * distance;
      const speed = 1 + Math.random() * 2;
      asteroids.push({ x, y, dx: (base.x - x) / 200 * speed, dy: (base.y - y) / 200 * speed, radius: 20 });
    }
    setInterval(spawnAsteroid, 1500);

    // Game loop
    function update() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw base
      ctx.fillStyle = "cyan";
      ctx.beginPath();
      ctx.arc(base.x, base.y, base.radius, 0, Math.PI * 2);
      ctx.fill();

      // Update projectiles
      projectiles.forEach((p, pi) => {
        p.x += p.dx;
        p.y += p.dy;

        ctx.fillStyle = "yellow";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Remove if out of bounds
        if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          projectiles.splice(pi, 1);
        }
      });

      // Update asteroids
      asteroids.forEach((a, ai) => {
        a.x += a.dx;
        a.y += a.dy;

        ctx.fillStyle = "brown";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();

        // Collision with base
        const distBase = Math.hypot(base.x - a.x, base.y - a.y);
        if (distBase < base.radius + a.radius) {
          health -= 10;
          asteroids.splice(ai, 1);
          if (health <= 0) gameOver();
        }

        // Collision with projectile
        projectiles.forEach((p, pi) => {
          const dist = Math.hypot(p.x - a.x, p.y - a.y);
          if (dist < p.radius + a.radius) {
            asteroids.splice(ai, 1);
            projectiles.splice(pi, 1);
            score += 10;
          }
        });
      });

      // Update scoreboard
      document.getElementById("scoreBoard").innerText = `Score: ${score} | Health: ${health}`;
    }

    function gameOver() {
      alert("Game Over! Final Score: " + score);
      document.location.reload();
    }

    function loop() {
      update();
      requestAnimationFrame(loop);
    }
    loop();
