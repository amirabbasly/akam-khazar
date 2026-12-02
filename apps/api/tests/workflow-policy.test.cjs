const {test} = require('node:test');
const assert = require('node:assert/strict');
const {canTransition,transitions,statuses} = require('../dist/workflow/policy');
test('every defined status has a transition policy', () => assert.deepEqual(Object.keys(transitions).sort(), [...statuses].sort()));
test('approval and completion follow the allowed path', () => {
  for (const [from,to] of [['NEW','REFERRED'],['REFERRED','REVIEW'],['REVIEW','AWAITING_APPROVAL'],['AWAITING_APPROVAL','APPROVED'],['APPROVED','DONE'],['DONE','ARCHIVED']]) assert.equal(canTransition(from,to),true);
});
test('rejects bypasses, archived changes and unknown or prototype statuses', () => {
  for (const [from,to] of [['NEW','DONE'],['REVIEW','APPROVED'],['ARCHIVED','NEW'],['__proto__','NEW'],['bogus','NEW'],['NEW','bogus']]) assert.equal(canTransition(from,to),false);
});
