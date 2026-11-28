// SPDX-License-Identifier: GPL-3.0-only
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const {roomSettings,makeImpulse,outputGain}=new Function(html.slice(html.indexOf('const reverbProfiles='),html.indexOf('function irBytes('))+html.slice(html.indexOf('function outputGain('),html.indexOf('function updateFx('))+';return {roomSettings,makeImpulse,outputGain}')();
const ctx=sr=>({sampleRate:sr,createBuffer(c,n){const d=Array.from({length:c},()=>new Float32Array(n));return{length:n,numberOfChannels:c,getChannelData:i=>d[i]}}});
const free={reverb:4,wet:100,roomSeconds:1.25,roomTone:1,roomPre:60,long:false,volume:57};const a=roomSettings(free);let count=0;
for(const sr of [32000,44100,48000,96000])for(const long of [false,true]){const p={reverb:5,wet:0,roomSeconds:5,roomTone:2,roomPre:0,long,volume:57},b=roomSettings(p);assert.deepEqual(a,b);assert.equal(outputGain(free),outputGain(p));const x=makeImpulse(a.secs,4,ctx(sr),a.pr),y=makeImpulse(b.secs,4,ctx(sr),b.pr);for(let i=0;i<2;i++)assert.deepEqual(x.getChannelData(i),y.getChannelData(i));count++}
const result={configurations:count,exactFloat32Samples:true,identicalWetDryAndCacheKey:true,identicalOutputGain:true,settings:free};fs.writeFileSync(__dirname+'/CONCERT-PRESET-TESTS.json',JSON.stringify(result,null,2));console.log(result);
