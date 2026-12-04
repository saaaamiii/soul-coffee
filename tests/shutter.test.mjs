import test from 'node:test';
import assert from 'node:assert/strict';
import {createShutter} from '../dist/shutter.js';
function setup(startWorks=true){let callback=null;const calls=[];const shutter=createShutter({photo:()=>calls.push('photo'),start:()=>{calls.push('start');return startWorks},stop:()=>calls.push('stop'),schedule:fn=>{callback=fn;return 1},unschedule:()=>callback=null});return {shutter,calls,hold:()=>callback?.()};}
test('a quick tap captures exactly one photo',()=>{const t=setup();t.shutter.down();t.shutter.up();t.hold();t.shutter.up();assert.deepEqual(t.calls,['photo']);});
test('holding records, then release stops without a photo',()=>{const t=setup();t.shutter.down();t.hold();t.shutter.up();assert.deepEqual(t.calls,['start','stop']);});
test('cancel before threshold does not capture a photo',()=>{const t=setup();t.shutter.down();t.shutter.cancel();t.hold();t.shutter.up();assert.deepEqual(t.calls,[]);});
test('pointer cancellation stops an active recording once',()=>{const t=setup();t.shutter.down();t.hold();t.shutter.cancel();t.shutter.up();assert.deepEqual(t.calls,['start','stop']);});
test('failed video start does not unexpectedly capture a photo',()=>{const t=setup(false);t.shutter.down();t.hold();t.shutter.up();assert.deepEqual(t.calls,['start']);});
test('auto-stop reset prevents release from taking a photo',()=>{const t=setup();t.shutter.down();t.hold();t.shutter.reset();t.shutter.up();assert.deepEqual(t.calls,['start']);});
