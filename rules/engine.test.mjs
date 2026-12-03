import test from "node:test";
import assert from "node:assert/strict";
import {abilityModifier,proficiencyBonus,checkModifier,spellSaveDC,availableFeatures,recoverResource,spendResource} from "./engine.mjs";
test("ability modifiers",()=>{assert.equal(abilityModifier(9),-1);assert.equal(abilityModifier(17),3);assert.throws(()=>abilityModifier(0));});
test("proficiency progression",()=>{assert.deepEqual([1,4,5,9,13,17,20].map(proficiencyBonus),[2,2,3,4,5,6,6]);assert.throws(()=>proficiencyBonus(21));});
test("proficiency and expertise",()=>{assert.equal(checkModifier(15,3,"proficient"),4);assert.equal(checkModifier(15,3,"expertise"),6);assert.equal(spellSaveDC(15,3),12);});
test("edition and verification gates",()=>{const f={ruleset:2024,verification:"verified",enabled:true,unlockLevel:3};assert.deepEqual(availableFeatures([f,{...f,ruleset:2014},{...f,verification:"pending"},{...f,unlockLevel:7}],{ruleset:2024,classLevel:3}),[f]);});
test("resource use and recovery",()=>{const r={max:2,remaining:2,recovery:"long"};const used=spendResource(r);assert.equal(used.remaining,1);assert.equal(recoverResource(used,"short").remaining,1);assert.equal(recoverResource(used,"long").remaining,2);assert.throws(()=>spendResource(used,2));});
