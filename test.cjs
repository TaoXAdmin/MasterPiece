const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
let total=0;
for(const repo of ['MasterPiece']){
 for(const p of ['index','en','sp','it','de']){
  const nodes={},urls=[];
  const block=()=>({children:[],append(child){this.children.push(child)}});
  const span=tag=>({tag,textContent:''});
  const el=id=>nodes[id]??={classList:{toggle(){},remove(){}},replaceChildren(f){this.children=f?.children||[];this.textContent=this.children.map(x=>x.textContent).join('')},setAttribute(){},setCustomValidity(){},prepend(){},options:[],add(opt){this.options.push(opt);this.value??=opt.value},append(){}};
  const ctx=vm.createContext({window:{addEventListener(){},SpeechRecognition:class {
   start(){ctx.engine=this;this.onstart()}
   abort(){this.onend()}
  }},location:{assign(url){urls.push(url)}},Option:class{constructor(text,value){Object.assign(this,{text,value})}},
  document:{body:{},querySelectorAll:()=>[],title:repo,addEventListener(){},getElementById:el,createDocumentFragment:block,createElement:t=>["mark","span"].includes(t)?span(t):el(t),querySelector:s=>el(s==='details p'?'p':s)},URL,clearTimeout,setTimeout});
  const run=s=>vm.runInContext(s,ctx);
  const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
  for(const [,file,code] of read(p+'.html').matchAll(/<script(?: src="([^"]+)")?>(.*?)<\/script>/g))run(file?read(file.split("?")[0]):code);
  const results=run('('+function(){
    let count=0,errors=[];
    function check(input,expected){
      const actual=decodeSpeech(clean(input));
      if (expected) {
        const rendered=displaySpeech({history:input});
        const markup=document.getElementById('transcript');
        if (rendered!==expected || markup.textContent!==input ||
            !markup.children.some(node=>node.tag==='mark')) errors.push(['markup',input]);
      }
      if(actual!==expected)errors.push([input,expected,actual]);
      count++;
    }
      for(const [artist,keys] of Object.entries(artistKeywords)){
        for(const key of keys)for(const [ord,url] of Object.entries(works[artist]))check(key+' '+ord,url);
      }
      check('facteur premier');
      if(language==='fr')check('2 chanteurs la 2ème',works['Frank Sinatra']['2e']);
      if(language==='de')check('zwei Sänger und das zweite Lied', works['Frank Sinatra']['2']);
      if(language==='it')check('due cantanti e la seconda canzone', works['Frank Sinatra']['2']);
    return {count,errors};
  }.toString()+')()');
  console.log(repo,p,results.count,results.errors.length,results.errors.slice(0,2));total+=results.count;
  if(results.errors.length)process.exitCode=1;
  run("render('processing',ui[5])");
  assert.equal(ctx.document.body.className,'processing');
  run('endListening()');
  assert.equal(ctx.document.body.className,'idle');
  el('listen').onclick();
  assert.equal(ctx.document.body.className,'active listening');
  assert.equal(ctx.engine.lang, {index:'fr-FR',en:'en-US',sp:'es-ES',it:'it-IT',de:'de-DE'}[p]);
  ctx.engine.onerror({error:'not-allowed'});
  assert.equal(ctx.document.body.className,'error');
  assert.equal(run('session'),null);
  if (p === 'index') {
    const [phrase, expected, answer] = {
      MindCard:['Au final, tu as choisi une carte par intuition.', ['Au final','choisi','intuition'], 'Neuf de Cœur'],
      Passport:['Tu avais le huit de CŒUR !', ['huit de CŒUR'], 'drapeau de la France'],
      MasterPiece:['Parmi les deux chanteurs, la 2ème chanson.', ['deux chanteurs','2ème'], 'New York, New York (chanson)']
    }[repo];
    el('rehearsal').checked=true;
    el('listen').onclick();
    const speak=(...tokens)=>ctx.engine.onresult({results:tokens.map(([transcript,isFinal])=>Object.assign([{transcript}],{isFinal}))});
    const prefix='bonjour '.repeat(60)+'<test>';
    speak([prefix,true],[phrase,false]);
    const marks=()=>el('transcript').children.filter(x=>x.tag==='mark');
    assert.deepEqual(marks().map(x=>x.textContent),expected);
    assert.ok(marks().every(x=>x.className==='draft'));
    assert.equal(el('transcript').textContent,prefix+' '+phrase);
    speak([prefix,true],['correction',false]);
    assert.equal(marks().length,0);
    speak([prefix,true],[phrase,true]);
    assert.equal(el('transcript').textContent,prefix+' '+phrase);
    assert.deepEqual(marks().map(x=>x.textContent),expected);
    assert.equal(el('answer').textContent,answer);
    assert.equal(urls.length,0);
    assert.equal(run('session'),null);
    el('clear').onclick();
    assert.equal(el('transcript').textContent,'');
    el('rehearsal').checked=false;
  }


 }
}
console.log(total);

// Exercise the audio worklet with synthetic microphone blocks.
for (const sampleRate of [44100, 48000]) {
  let capture;
  const clips = [];
  vm.runInNewContext(fs.readFileSync(__dirname + '/capture.js', 'utf8'), {
    sampleRate,
    AudioWorkletProcessor: class { port = {postMessage: x => clips.push(x)} },
    registerProcessor: (name, Processor) => { capture = new Processor(); }
  });
  function play(seconds, level) {
    for (let i = 0; i < sampleRate * seconds; i += 128) {
      capture.process([[new Float32Array(128).fill(level)]]);
    }
  }
  capture.port.onmessage();
  play(4, 0);
  assert.equal(clips.length, 0);
  play(1, 0.04);
  play(2, 0);
  assert.equal(clips.length, 1);
  capture.port.onmessage();
  play(17, 0.06);
  assert.equal(clips.length, 2);
  assert.ok(Math.abs(clips[1].length / sampleRate - 15) < 0.01);
}
