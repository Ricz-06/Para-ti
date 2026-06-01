(() => {
  const root = document.body;
  const openBtn = document.getElementById('openBtn');
  const replayBtn = document.getElementById('replayBtn');
  const hint = document.getElementById('hint');

  const l1 = document.getElementById('l1');
  const l2 = document.getElementById('l2');
  const l3 = document.getElementById('l3');
  const l4 = document.getElementById('l4');

  const lines = [l1, l2, l3, l4];

  // Texto (4 líneas/“bloques”) con saltos de línea incluidos
  const TEXT = [
    "Mamá Mami hermosa, hoy quería decirte cuánto te amo y lo importante que eres para mí.",
    "No necesitamos una fecha especial para recordarte lo valiosa que eres en nuestras vidas, porque todos los días agradecemos a Dios por permitirnos seguir compartiendo a tu lado.",
    "Tal vez no eh sido la hija perfecta, pero tú siempre has estado ahí, con tu amor, tu paciencia y tus palabras para levantarme cuando más lo necesitamos.\n\nGracias por cada consejo, por cada abrazo y por nunca soltarnos la mano, incluso en nuestros momentos más difíciles.",
    "Hoy solo quiero que sepas que te amo profundamente, que te valoro y que estoy orgullosa de tener una Mami tan fuerte, tan noble y tan especial como tú.\n\nQue Dios te bendiga siempre y nos permita seguir construyendo recuerdos juntos, llenos de amor y unión.\n\nCon todo nuestro cariño\nFELIZ DÍA DE LAS MADRES"
  ];

  // Ajustes de velocidad
  const SPEED_MS = 45; // más lento (ms por letra)
  const STAGGER_MS = 220; // espera entre bloques (más calma)
  const OPEN_DELAY_MS = 650; // cuando termina la animación de abrir
  const REVEAL_DELAY_MS = 520; // espera antes de que inicie la primera línea

  let timers = [];

  function clearTimers() {
    for (const t of timers) {
      try { clearTimeout(t); } catch {}
    }
    timers = [];
  }

  function resetUI() {
    clearTimers();

    root.classList.remove('state-open');
    root.classList.remove('state-showPaper');

    // reset texto
    lines.forEach((el) => {
      el.textContent = '';
      el.classList.remove('reveal');
    });

    replayBtn.hidden = true;
    hint.textContent = '';

    openBtn.hidden = false;
  }

  function typeInto(el, text) {
    el.textContent = '';
    let i = 0;

    return new Promise((resolve) => {
      const tick = () => {
        i++;
        el.textContent = text.slice(0, i);
        if (i >= text.length) {
          resolve();
          return;
        }
        const t = setTimeout(tick, SPEED_MS);
        timers.push(t);
      };
      tick();
    });
  }

  function revealLine(el) {
    el.classList.add('reveal');
  }

  async function playSequence() {
    openBtn.hidden = true;
    hint.textContent = 'Abriendo la carta…';

    root.classList.add('state-open');

    // esperar a que termine la animación de la portada
    const t1 = setTimeout(async () => {
      hint.textContent = '.';
      root.classList.add('state-showPaper');
      replayBtn.hidden = true;

      // tiempo de espera para que la hoja esté lista
      const t2 = setTimeout(async () => {
        for (let i = 0; i < lines.length; i++) {
          revealLine(lines[i]);
          await typeInto(lines[i], TEXT[i]);
          await new Promise(r => {
            const tt = setTimeout(r, STAGGER_MS);
            timers.push(tt);
          });
        }


        replayBtn.hidden = false;
        hint.textContent = 'Toca “Reiniciar” si quieres volver a leer.';
      }, REVEAL_DELAY_MS);
      timers.push(t2);
    }, OPEN_DELAY_MS);

    timers.push(t1);
  }

  openBtn.addEventListener('click', () => {
    if (root.classList.contains('state-showPaper')) return;
    playSequence();
  });

  replayBtn.addEventListener('click', () => {
    resetUI();
  });

  // Estado inicial
  resetUI();
})();

