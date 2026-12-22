'use strict';

// Each x position is a design offset, not a geographic coordinate.
const stops = [
  {
    title: 'Odeon',
    x: 38,
    story:
      'This small auditorium by the State Agora doubled as a council chamber. Its formal name, Bouleuterion, comes from that civic role.',
    prompt:
      'Trace the arc of the seats. How would this space compare with the Great Theatre for a debate?',
  },
  {
    title: 'Prytaneion',
    x: 27,
    story:
      'Ephesus kept its civic hearth here. A sacred flame connected the public business of the city with ritual.',
    prompt:
      'Look at the standing columns. Imagine exchanging the rows of seats at the Odeon for a courtyard gathering.',
  },
  {
    title: 'Memmius Monument',
    x: 20,
    story:
      'A family monument at a prominent crossing kept the name of Gaius Memmius in public view.',
    prompt:
      'Find the relief panels. Which direction would give an approaching pedestrian the clearest view?',
  },
  {
    title: 'Hercules Gate',
    x: 25,
    story:
      'Two sculpted pillars narrowed the passage on Curetes Street. The opening left room for pedestrians and kept carriages out.',
    prompt: 'Look for the lion skin on the figures of Heracles, known to the Romans as Hercules.',
  },
  {
    title: 'Fountain of Trajan',
    x: 36,
    story:
      'An aqueduct carried water into this monumental fountain. Its setting on Curetes Street turned a daily necessity into a public spectacle.',
    prompt: 'Follow the edge of the basin. Picture where people would stand to draw water.',
  },
  {
    title: 'Temple of Hadrian',
    x: 42,
    story:
      'This small temple faces Curetes Street. Its carved front would have been visible to people passing the shops and fountains.',
    prompt: 'Look above the columns for the meeting of a curved arch and straight stone beams.',
  },
  {
    title: 'Library of Celsus',
    x: 23,
    story:
      'The two-storey façade, reassembled in the 1970s, marked a library built in honour of Celsus.',
    prompt:
      'Compare the openings in the two levels. Which columns line up and which appear offset?',
  },
  {
    title: 'Great Theatre',
    x: 34,
    story:
      'Set into the hillside above the harbour district, the theatre hosted public assemblies as well as performances.',
    prompt:
      'Look from the seating area toward the old harbour road if access allows. Where would a speaker have stood?',
  },
];

function route(start) {
  if (!['upper', 'lower'].includes(start)) throw new RangeError('Choose upper or lower');
  const up = start === 'upper';
  return {
    origin: up ? 'Upper Gate' : 'Lower Gate',
    exit: up ? 'Lower Gate' : 'Upper Gate',
    stops: up ? [...stops] : [...stops].reverse(),
  };
}

function activateWalk() {
  const el = (key) => document.getElementById('walk-' + key);
  let walk;
  let selected = 0;
  function show(i) {
    if (!Number.isInteger(i) || i < 0 || i >= walk.stops.length) return;
    selected = i;
    const place = walk.stops[i];
    for (const [j, button] of el('list').querySelectorAll('button').entries()) {
      if (i === j) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    el('progress').textContent = 'Stop ' + (i + 1) + ' of ' + walk.stops.length;
    el('title').textContent = place.title;
    el('story').textContent = place.story;
    el('prompt').textContent = place.prompt;
    el('after').textContent = 'Next · ' + (walk.stops[i + 1]?.title || walk.exit);
    el('prev').disabled = i === 0;
    el('next').disabled = i === walk.stops.length - 1;
  }
  function build() {
    walk = route(el('direction').value);
    el('line').setAttribute(
      'd',
      walk.stops.map((s, i) => (i ? 'L' : 'M') + s.x + ' ' + (i * 50 + 25)).join(' '),
    );
    el('list').replaceChildren();
    for (const [i, s] of walk.stops.entries()) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const number = document.createElement('span');
      button.type = 'button';
      button.style.setProperty('--pin', s.x + 'px');
      number.textContent = String(i + 1);
      button.append(number, s.title);
      button.addEventListener('click', () => {
        show(i);
        if (window.matchMedia('(max-width:759px)').matches) {
          document.querySelector('.walk-focus').scrollIntoView({ block: 'start' });
        }
      });
      item.append(button);
      el('list').append(item);
    }
    el('exit').textContent = 'Finish · ' + walk.exit;
    const title = document.createElement('h3');
    title.textContent = walk.origin + ' to ' + walk.exit;
    const notes = document.createElement('ol');
    for (const s of walk.stops) {
      const row = document.createElement('li');
      const name = document.createElement('strong');
      name.textContent = s.title + '. ';
      row.append(name, s.story + ' ' + s.prompt);
      notes.append(row);
    }
    el('print').replaceChildren(
      title,
      notes,
      'Schematic order only. Follow posted signs for current access.',
    );
    show(0);
  }
  el('direction').addEventListener('change', build);
  el('prev').addEventListener('click', () => show(selected - 1));
  el('next').addEventListener('click', () => show(selected + 1));
  build();
}

if (typeof module !== 'undefined') module.exports = { route };
if (typeof document !== 'undefined') activateWalk();

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
