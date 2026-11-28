// SPDX-License-Identifier: GPL-3.0-only
const fs=require('node:fs'),assert=require('node:assert/strict');
function load(path){const s=fs.readFileSync(path,'utf8');return new Function(s.slice(s.indexOf('const reverbProfiles='),s.indexOf('function irBytes('))+';return {roomSettings,makeImpulse}')()}
const old=load(process.argv[2]),now=load(__dirname+'/index.html');
const ctx=sr=>({sampleRate:sr,createBuffer(c,n){const d=Array.from({length:c},()=>new Float32Array(n));return{length:n,numberOfChannels:c,getChannelData:i=>d[i]}}});
let count=0;
for(const sr of [32000,44100,48000,96000])for(const roomSeconds of [3.5,5])for(const roomTone of [0,1,2])for(const roomPre of [0,18,35,60,100]){
 const p={reverb:4,wet:100,roomSeconds,roomTone,roomPre,long:false};const a=old.roomSettings(p),b=now.roomSettings(p);assert.deepEqual(a,b);const x=old.makeImpulse(a.secs,4,ctx(sr),a.pr),y=now.makeImpulse(b.secs,4,ctx(sr),b.pr);for(let i=0;i<2;i++)assert.deepEqual(x.getChannelData(i),y.getChannelData(i));count++;
 if(roomSeconds===3.5&&roomTone===0&&roomPre===100){const c=now.roomSettings({reverb:7,wet:0,long:true,roomSeconds:5,roomTone:2,roomPre:0});assert.deepEqual(b,c);const z=now.makeImpulse(c.secs,4,ctx(sr),c.pr);for(let i=0;i<2;i++)assert.deepEqual(y.getChannelData(i),z.getChannelData(i));}
}
const report={longRoomConfigurations:count,exactFloat32Samples:true,backroomsMatchesLibre:true,rateList:[32000,44100,48000,96000]};fs.writeFileSync(__dirname+'/BACKROOMS-IR-TESTS.json',JSON.stringify(report,null,2));console.log(report);
