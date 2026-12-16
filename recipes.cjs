const {plan} = require('./sdk.js');
const assert = require('node:assert/strict');

const examples = [
  ['Puzzle', [
    {id:'drag_tile', phase:'playing'},
    {id:'out_of_moves', phase:'failed', reward:'One hint'}
  ], [null, 'rewarded']],
  ['Arcade', [
    {id:'race', phase:'playing'},
    {id:'scoreboard', phase:'between_rounds'}
  ], [null, 'interstitial']],
  ['Idle', [
    {id:'shop', phase:'menu'},
    {id:'home', phase:'menu', reservedSlot:true}
  ], [null, 'banner']]
];
for (const [title, events, expected] of examples) {
  const slots = plan({events});
  assert.deepEqual(slots.map(slot => slot.format), expected);
  console.log(title);
  console.table(slots);
}
