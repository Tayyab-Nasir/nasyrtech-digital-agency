import test from 'node:test';
import assert from 'node:assert/strict';
import {buyerQuestions} from '../../src/buyer-questions.ts';
test('buyer answers are distinct and do not promise search or business outcomes',()=>{
  assert.equal(Object.keys(buyerQuestions).length,8);
  const titles=[];
  for(const items of Object.values(buyerQuestions)) {
    assert.equal(items.length,2);
    for(const item of items){assert(item.copy.length>150);titles.push(item.title);assert(!/guaranteed (rankings|leads|sales)|#1|100% accuracy/i.test(item.copy));}
  }
  assert.equal(new Set(titles).size,16);
});
