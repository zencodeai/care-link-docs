import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyState,readState,reportFor,storageKey} from '../../src/lib/validation.mjs';
const scenario={id:'example',revision:'1',steps:[{id:'s1',action:'Action',expected:'Expected'},{id:'s2',action:'Action',expected:'Expected'}]};
test('default not tested and report counts explicit observations',()=>{const state=emptyState(scenario,'candidate');state.results.s1='blocked';const report=reportFor(state,scenario,{demo:'abc'});assert.deepEqual(report.totals,{'not-tested':1,pass:0,fail:0,blocked:1});assert.equal(report.scenarioRevision,'1');assert.equal(report.candidate,'candidate');});
test('valid saved state round trips; invalid records rejected',()=>{const state=emptyState(scenario,'candidate');assert.deepEqual(readState(JSON.stringify(state),scenario,'candidate'),state);state.results.s1='unknown';assert.throws(()=>readState(JSON.stringify(state),scenario,'candidate'));assert.throws(()=>readState('{}',scenario,'candidate'));});
test('candidate and scenario revision isolate storage',()=>{assert.notEqual(storageKey(scenario,'a'),storageKey(scenario,'b'));assert.notEqual(storageKey(scenario,'a'),storageKey({...scenario,revision:'2'},'a'));});
