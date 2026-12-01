type Cue = 'correct'|'incorrect';
const cues:Partial<Record<Cue,HTMLAudioElement>>={};
let menu:HTMLAudioElement|undefined;
let question:HTMLAudioElement|undefined;
let win:HTMLAudioElement|undefined;
let korn:HTMLAudioElement|undefined;
let suspense:HTMLAudioElement|undefined;
let timerTick:HTMLAudioElement|undefined;
let active:HTMLAudioElement|undefined;
let resumeAfterSecret:HTMLAudioElement|undefined;
let secretOpen=false;
let masterVolume=.7;
let enabled=true;
const level=()=>enabled?masterVolume:0;
function stop(audio?:HTMLAudioElement){if(audio){audio.pause();audio.currentTime=0;}}
function volumeFor(audio:HTMLAudioElement){if(audio===menu)return .32;if(audio===question)return .18;if(audio===korn)return .6;if(audio===suspense)return .5;if(audio===timerTick)return .15;return .8;}
function playTrack(audio:HTMLAudioElement,loop=false){if(secretOpen){stop(korn);secretOpen=false;resumeAfterSecret=undefined;}stop(active);active=audio;audio.loop=loop;audio.volume=volumeFor(audio)*level();if(enabled&&masterVolume>0)void audio.play().catch(()=>{});}
export function setAudioVolume(volume:number){masterVolume=Math.max(0,Math.min(1,volume/100));for(const audio of [menu,question,win,korn,suspense,timerTick,...Object.values(cues)])if(audio)audio.volume=volumeFor(audio)*level();}
export function setAudioEnabled(value:boolean){enabled=value;if(!enabled){active?.pause();timerTick?.pause();}else if(active&&masterVolume>0)void active.play().catch(()=>{});}
export function playMenuTheme(){menu??=new Audio('/sounds/menu.mp3');playTrack(menu,true);}
export function playRoundTheme(){question??=new Audio('/sounds/question.mp3');playTrack(question,true);}
export function playWin(){win??=new Audio('/sounds/win.mp3');playTrack(win,false);}
export function playSuspense(){suspense??=new Audio('/sounds/answer-suspense.mp3');playTrack(suspense,false);}
export function stopSuspense(){if(active===suspense){stop(suspense);active=undefined;}}
export function playCue(name:Cue){const audio=cues[name]??new Audio(`/sounds/millionaire-${name}.mp3`);cues[name]=audio;playTrack(audio,false);}
export function openSecretAudio(){if(secretOpen)return;korn??=new Audio('/sounds/korn.mp3');resumeAfterSecret=active;active?.pause();active=korn;secretOpen=true;korn.currentTime=0;korn.loop=false;korn.volume=volumeFor(korn)*level();if(enabled&&masterVolume>0)void korn.play().catch(()=>{});}
export function closeSecretAudio(){if(!secretOpen)return;stop(korn);secretOpen=false;active=resumeAfterSecret;resumeAfterSecret=undefined;if(active&&enabled&&masterVolume>0)void active.play().catch(()=>{});}
export function stopAllAudio(){stop(active);stop(korn);stop(resumeAfterSecret);stop(timerTick);active=undefined;resumeAfterSecret=undefined;secretOpen=false;}
export function playTimerTick(){if(!enabled||masterVolume===0)return;timerTick??=new Audio('/sounds/timer-tick.wav');timerTick.currentTime=0;timerTick.volume=.15*level();void timerTick.play().catch(()=>{});}
