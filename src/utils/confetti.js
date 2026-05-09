import confetti from "canvas-confetti";

/**
 * Fire a rocket-style burst of confetti from the clicked element,
 * then open the link after a short delay so the animation is visible.
 */
export const fireRocketConfetti = (e) => {
  e.preventDefault();
  const href = e.currentTarget.href;

  // Get button position for origin
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (rect.left + rect.width / 2) / window.innerWidth;
  const y = (rect.top + rect.height / 2) / window.innerHeight;

  // Initial burst
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { x, y },
    colors: ["#7c3aed", "#a78bfa", "#4fb7dd", "#ffffff", "#f59e0b"],
    startVelocity: 35,
    gravity: 0.8,
    ticks: 100,
    shapes: ["circle", "square"],
    scalar: 1,
  });

  // Delayed secondary burst
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 100,
      origin: { x, y: y - 0.05 },
      colors: ["#7c3aed", "#c084fc", "#22c55e", "#f59e0b"],
      startVelocity: 25,
      gravity: 1,
      ticks: 80,
      shapes: ["circle"],
      scalar: 0.8,
    });
  }, 200);

  // Open the link after the confetti is visible
  setTimeout(() => {
    window.open(href, "_blank", "noopener,noreferrer");
  }, 700);
};

/**
 * Fire a full-screen celebration confetti shower,
 * then open the link after a delay.
 */
export const fireCelebration = (e) => {
  e.preventDefault();
  const href = e.currentTarget.href;

  const duration = 1200;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors: ["#7c3aed", "#a78bfa", "#4fb7dd", "#ffffff"],
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors: ["#7c3aed", "#a78bfa", "#4fb7dd", "#ffffff"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();

  // Open the link after the celebration
  setTimeout(() => {
    window.open(href, "_blank", "noopener,noreferrer");
  }, 800);
};
