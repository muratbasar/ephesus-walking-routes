const test = require('node:test');
const assert = require('node:assert/strict');
const { route } = require('./app.js');

test('the gates and all eight stops reverse together', () => {
  const walk = route('upper');
  const back = route('lower');
  assert.equal(walk.origin, 'Upper Gate');
  assert.equal(walk.exit, back.origin);
  assert.equal(back.exit, walk.origin);
  assert.equal(walk.stops[0].title, 'Odeon');
  assert.equal(back.stops[0].title, 'Great Theatre');
  assert.deepEqual(back.stops, [...walk.stops].reverse());
  assert.deepEqual(route('upper'), walk);
});

test('every stop has an observation cue and a unique title', () => {
  const list = route('upper').stops;
  assert.equal(new Set(list.map((s) => s.title)).size, 8);
  assert.ok(list.every((s) => s.story && s.prompt && s.x >= 15 && s.x <= 49));
});

test('reject an unsupported starting point', () => {
  assert.throws(() => route('east'), RangeError);
});
