// The five scenes of the atelier and every planted difference, with the spot a
// click must land near (panel coordinates, 580x504) and a fair hint for each.
import { paintHarbour, paintAlpine } from './scenes-a.js';
import { paintMarket, paintGlasshouse, paintReef } from './scenes-b.js';

export const PANEL_W = 580;
export const PANEL_H = 504;

export const LEVELS = [
  {
    id: 'harbour', name: 'Harbour Dawn', subtitle: 'Scene I · the fishing fleet wakes',
    paint: paintHarbour, time: 210, accent: '#ffb45e',
    diffs: [
      { id: 'sun-disc', x: 462, y: 92, r: 44, label: 'the sun has gone pale as the moon', hint: 'Look high, where the light comes from.' },
      { id: 'extra-gull', x: 398, y: 138, r: 34, label: 'an extra gull joins the flight', hint: 'Count the birds over the rooftops.' },
      { id: 'dark-window', x: 263, y: 332, r: 40, label: 'one cottage has gone dark', hint: 'Someone has blown out their lamps.' },
      { id: 'lighthouse-band', x: 77, y: 340, r: 46, label: 'the lighthouse changed its stripes', hint: 'The keeper repainted something tall.' },
      { id: 'sail-star', x: 322, y: 356, r: 36, label: 'the sail lost its red star', hint: 'The big sail is plainer than it was.' },
      { id: 'boat-name', x: 294, y: 435, r: 40, label: 'the boat was renamed', hint: 'Read the name on the hull.' },
      { id: 'buoy-flag', x: 525, y: 405, r: 34, label: 'the buoy lost its flag', hint: 'Something small no longer waves.' },
      { id: 'jumping-fish', x: 418, y: 466, r: 38, label: 'the jumping fish stayed under', hint: 'The water near the sun-path is calmer.' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Village', subtitle: 'Scene II · the little train is due',
    paint: paintAlpine, time: 210, accent: '#7ad0c2',
    diffs: [
      { id: 'clock-hands', x: 280, y: 232, r: 38, label: 'the tower clock tells another hour', hint: 'What time does the tower say?' },
      { id: 'missing-pine', x: 446, y: 318, r: 46, label: 'a pine has vanished from the wood', hint: 'The forest edge has a gap.' },
      { id: 'chimney-smoke', x: 212, y: 205, r: 44, label: 'the chimney smoke is gone', hint: 'One roof is not breathing.' },
      { id: 'station-sign', x: 193, y: 361, r: 46, label: 'the station sign lost a letter', hint: 'Read the sign very carefully.' },
      { id: 'carriage-colour', x: 438, y: 418, r: 48, label: 'the carriage was repainted', hint: 'The train is not its usual colour.' },
      { id: 'snowman-scarf', x: 84, y: 424, r: 38, label: 'the snowman changed his scarf', hint: 'Someone dressed for the cold differently.' },
      { id: 'skier-hat', x: 514, y: 390, r: 32, label: 'the skier swapped hats', hint: 'Check the figure by the pond.' },
      { id: 'tower-flag', x: 298, y: 138, r: 34, label: 'a flag appeared on the tower', hint: 'Something new flies at the very top.' },
    ],
  },
  {
    id: 'market', name: 'Night Market', subtitle: 'Scene III · lanterns, noodles, a cat',
    paint: paintMarket, time: 240, accent: '#ff8ab0',
    diffs: [
      { id: 'lantern-colour', x: 290, y: 156, r: 38, label: 'the middle lantern turned blue', hint: 'Follow the string of lanterns.' },
      { id: 'missing-melon', x: 76, y: 362, r: 42, label: 'the big melon was sold', hint: 'The fruit stall is missing its giant.' },
      { id: 'noodle-sign', x: 300, y: 280, r: 48, label: 'the stall changed its menu', hint: 'What is the middle stall selling?' },
      { id: 'steam-swirl', x: 262, y: 310, r: 40, label: 'the noodle steam stopped rising', hint: 'Dinner looks colder than before.' },
      { id: 'toy-block', x: 521, y: 379, r: 34, label: 'a toy block changed its face', hint: 'Check the alphabet blocks.' },
      { id: 'balloon-count', x: 544, y: 196, r: 38, label: 'a balloon floated away', hint: 'Count the balloons.' },
      { id: 'cat-tail', x: 232, y: 376, r: 40, label: 'the cat curls its tail the other way', hint: 'The cat is up to something.' },
      { id: 'price-tag', x: 122, y: 417, r: 40, label: 'the price went down', hint: 'A bargain appeared somewhere low.' },
      { id: 'extra-star', x: 392, y: 120, r: 34, label: 'a new star came out', hint: 'The sky gained a sparkle.' },
    ],
  },
  {
    id: 'glasshouse', name: 'Botanical Glasshouse', subtitle: 'Scene IV · ferns, fountains, butterflies',
    paint: paintGlasshouse, time: 240, accent: '#8ad08a',
    diffs: [
      { id: 'fountain-fish', x: 248, y: 444, r: 36, label: 'a fountain fish swam off', hint: 'Count the fish in the fountain.' },
      { id: 'flower-colour', x: 110, y: 462, r: 50, label: 'the left flower bed changed colour', hint: 'One bed bloomed differently.' },
      { id: 'watering-can', x: 190, y: 450, r: 44, label: 'the watering can was put away', hint: 'The gardener left something behind — or not.' },
      { id: 'butterfly-wing', x: 212, y: 216, r: 38, label: 'a butterfly has mismatched wings', hint: 'One butterfly dressed asymmetrically.' },
      { id: 'glass-bird', x: 492, y: 238, r: 40, label: 'the little blue bird flew off', hint: 'A perch on the right is empty.' },
      { id: 'fern-sign', x: 109, y: 363, r: 44, label: 'the fern sign points the other way', hint: 'Which way to the ferns?' },
      { id: 'bench-book', x: 489, y: 389, r: 36, label: 'the bench book changed its cover', hint: 'Someone swapped the reading.' },
      { id: 'fountain-frog', x: 358, y: 436, r: 34, label: 'the fountain frog hopped away', hint: 'A small green resident is missing.' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', subtitle: 'Scene V · the turtle keeps the treasure',
    paint: paintReef, time: 240, accent: '#5ec8ff',
    diffs: [
      { id: 'seaweed-height', x: 548, y: 400, r: 48, label: 'the tall seaweed was trimmed', hint: 'Something on the edge shrank.' },
      { id: 'turtle-spots', x: 392, y: 168, r: 52, label: 'the turtle lost its golden spots', hint: 'The turtle looks plainer.' },
      { id: 'school-fish', x: 196, y: 160, r: 38, label: 'a fish left the school', hint: 'Count the little yellow fish.' },
      { id: 'clown-stripe', x: 116, y: 300, r: 40, label: 'the clownfish stripe darkened', hint: 'One fish changed its outfit.' },
      { id: 'chest-gem', x: 316, y: 387, r: 38, label: 'the great ruby is gone', hint: 'The treasure lost its crown jewel.' },
      { id: 'starfish-colour', x: 196, y: 462, r: 36, label: 'the starfish turned blue', hint: 'Down on the sand, a colour changed.' },
      { id: 'big-bubble', x: 84, y: 208, r: 38, label: 'the great bubble popped', hint: 'Something round is missing on the left.' },
      { id: 'jellyfish', x: 512, y: 140, r: 52, label: 'the jellyfish drifted away', hint: 'A pink visitor has left.' },
    ],
  },
];
// Difficulty rises by scene: later twins hide subtler lies under a longer clock.
export function levelByIndex(i) { return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, i))]; }
export function totalDifferences() { return LEVELS.reduce((n, l) => n + l.diffs.length, 0); }
