import {beforeEach,describe,expect,it,vi} from 'vitest';

class FakeAudio {
 static instances:FakeAudio[]=[];
 src:string;
 currentTime=0;
 volume=1;
 loop=false;
 paused=true;
 constructor(src:string){this.src=src;FakeAudio.instances.push(this);}
 play(){this.paused=false;return Promise.resolve();}
 pause(){this.paused=true;}
}

beforeEach(()=>{vi.resetModules();FakeAudio.instances=[];vi.stubGlobal('Audio',FakeAudio);});

describe('game music',()=>{
 it('stops the previous track when a new one starts',async()=>{
  const audio=await import('./audio');
  audio.playMenuTheme();const menu=FakeAudio.instances[0]!;
  audio.playRoundTheme();const question=FakeAudio.instances[1]!;
  expect(menu.paused).toBe(true);expect(question.paused).toBe(false);
  audio.playWin();expect(question.paused).toBe(true);expect(FakeAudio.instances[2]!.src).toBe('/sounds/win.mp3');
 });
 it('pauses the current track for the secret and resumes at the same position',async()=>{
  const audio=await import('./audio');
  audio.playRoundTheme();const question=FakeAudio.instances[0]!;question.currentTime=42;
  audio.openSecretAudio();const secret=FakeAudio.instances[1]!;
  expect(question.paused).toBe(true);expect(secret.paused).toBe(false);
  audio.closeSecretAudio();expect(secret.paused).toBe(true);expect(question.paused).toBe(false);expect(question.currentTime).toBe(42);
 });
});
