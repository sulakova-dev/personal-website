import { useEffect, useRef } from "react";
import "./StarsBackground.css";

function StarsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let stars = [];
    let satellites = [];
    let shootingStars = [];
    let lastShootingStarTime = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createStars = () => {
      stars = [];

      const count = Math.floor(
        (canvas.width * canvas.height) / 6000
      );

      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.2 + 0.3,
          opacity: Math.random() * 0.3 + 0.1,
          speed: Math.random() * 0.005 + 0.002,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const createSatellites = () => {
      satellites = [];

      const count = 2 + Math.floor(Math.random() * 2);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;

        const radius =
          Math.random() *
            Math.min(canvas.width, canvas.height) *
            0.08 +
          30;

        satellites.push({
          cx:
            canvas.width / 2 +
            (Math.random() - 0.5) * canvas.width * 0.15,
          cy:
            canvas.height / 2 +
            (Math.random() - 0.5) * canvas.height * 0.15,
          radius,
          angle,
          speed:
            (Math.random() * 0.0015 + 0.0008) *
            (Math.random() > 0.5 ? 1 : -1),
          size: Math.random() * 0.8 + 0.6,
          opacity: Math.random() * 0.35 + 0.25,
          trail: [],
          maxTrail: 20,
          layer: Math.random(),
        });
      }
    };

    const createShootingStar = () => {
      const x =
        Math.random() * canvas.width * 0.7 +
        canvas.width * 0.15;

      const y = Math.random() * canvas.height * 0.25;
      const angle =
        Math.PI / 4 + (Math.random() * Math.PI) / 6;
      const speed = 8 + Math.random() * 4;

      shootingStars.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        speed,
        length: 80 + Math.random() * 60,
        opacity: 0.6 + Math.random() * 0.3,
      });
    };

    const drawStars = () => {
      const time = Date.now();

      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      stars.forEach((star) => {
        const pulse = Math.sin(
          (time / 2000) * star.speed * 10 +
            star.phase
        );

        const currentOpacity = Math.max(
          0,
          Math.min(0.8, 0.3 + pulse * 0.3)
        );

        ctx.beginPath();
        ctx.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.fill();
      });

      satellites.forEach((sat) => {
        sat.angle += sat.speed;

        const x =
          sat.cx +
          Math.cos(sat.angle) * sat.radius;

        const y =
          sat.cy +
          Math.sin(sat.angle) * sat.radius;

        sat.trail.push({ x, y });

        if (sat.trail.length > sat.maxTrail) {
          sat.trail.shift();
        }

        const depthFactor =
          0.5 + sat.layer * 0.5;

        const size =
          sat.size * (0.6 + sat.layer * 0.4);

        const opacity =
          sat.opacity * (0.5 + sat.layer * 0.5);

        for (
          let i = 0;
          i < sat.trail.length - 1;
          i++
        ) {
          const trailOpacity =
            (i / sat.trail.length) *
            opacity *
            0.2 *
            depthFactor;

          ctx.beginPath();

          ctx.arc(
            sat.trail[i].x,
            sat.trail[i].y,
            size * 0.4,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = `rgba(255, 255, 255, ${trailOpacity})`;
          ctx.fill();
        }

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        const glowSize =
          size * (3 + sat.layer * 2);

        const glow =
          ctx.createRadialGradient(
            x,
            y,
            0,
            x,
            y,
            glowSize
          );

        glow.addColorStop(
          0,
          `rgba(255, 255, 255, ${
            opacity * 0.12 * depthFactor
          })`
        );

        glow.addColorStop(
          1,
          "rgba(255, 255, 255, 0)"
        );

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          glowSize,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      if (
        time - lastShootingStarTime > 15000 &&
        Math.random() < 0.1
      ) {
        createShootingStar();
        lastShootingStarTime = time;
      }

      for (
        let i = shootingStars.length - 1;
        i >= 0;
        i--
      ) {
        const star = shootingStars[i];

        star.x += star.vx;
        star.y += star.vy;
        star.life -= 0.006;

        if (star.life > 0) {
          const gradient =
            ctx.createLinearGradient(
              star.x,
              star.y,
              star.x -
                (star.vx / star.speed) *
                  star.length,
              star.y -
                (star.vy / star.speed) *
                  star.length
            );

          gradient.addColorStop(
            0,
            `rgba(255, 255, 255, ${
              star.opacity * star.life
            })`
          );

          gradient.addColorStop(
            0.3,
            `rgba(255, 255, 255, ${
              star.opacity *
              star.life *
              0.5
            })`
          );

          gradient.addColorStop(
            1,
            "rgba(255, 255, 255, 0)"
          );

          ctx.beginPath();

          ctx.moveTo(star.x, star.y);

          ctx.lineTo(
            star.x -
              (star.vx / star.speed) *
                star.length,
            star.y -
              (star.vy / star.speed) *
                star.length
          );

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();

          ctx.arc(
            star.x,
            star.y,
            2,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = `rgba(255, 255, 255, ${
            star.opacity * star.life
          })`;

          ctx.fill();
        } else {
          shootingStars.splice(i, 1);
        }
      }

      animationId =
        requestAnimationFrame(drawStars);
    };

    resize();
    createStars();
    createSatellites();
    drawStars();

    window.addEventListener("resize", () => {
      resize();
      createStars();
      createSatellites();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener(
        "resize",
        resize
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="stars-background"
    />
  );
}

export default StarsBackground;