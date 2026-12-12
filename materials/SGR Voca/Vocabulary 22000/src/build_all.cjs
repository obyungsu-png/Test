// usage: node build_all.cjs <chapterNo>  (reads data/chNN.cjs, writes out/Vocabulary22000_ChapterNN.html)
const fs=require('fs'),path=require('path');
const no=String(process.argv[2]).padStart(2,'0');
const C=require('./data/ch'+no+'.cjs'); // {title, ko, unitsLabel, groups:[...]}
const D=C.groups, errs=[], seen=new Set();
for(const g of D) for(const r of g.words){
  const [w,pos,ko,def,ex,syn,ant]=r;
  if(r.length!==7) errs.push(`${w}: ${r.length} fields`);
  const m=/\*([^*]+)\*/.exec(ex||''); if(!m){errs.push(`${w}: no *target*`);continue;}
  const t=m[1].toLowerCase(), base=w.toLowerCase();
  const stem=base.replace(/(e|y)$/,'').slice(0,Math.max(3,base.replace(/(e|y)$/,'').length-1));
  if(!(t===base||t.startsWith(base)||t.startsWith(stem)||base.includes(' ')&&t.includes(base.split(' ')[0]))) errs.push(`${w}: target "${m[1]}"`);
  if(seen.has(base)) errs.push(`dup ${w}`); seen.add(base);
}
if(errs.length){console.error(errs.join('\n'));process.exit(1);}
const n=D.reduce((a,g)=>a+g.words.length,0);
let t=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
const R=(a,b)=>{ if(!t.includes(a)) throw new Error('MISSING '+a.slice(0,70)); t=t.split(a).join(b); };
const full=`Vocabulary 22000 · Chapter ${no} — ${C.title}`;
R('<title>Vocabulary 22000 · Chapter 01 — Learning New Words From the Context</title>',`<title>${full}</title>`);
R(`      <div class="eyebrow">SGR Series · Vocabulary 22000</div>
      <h1>Chapter 01 · Learning New Words From the Context<small>문맥을 통한 새 어휘 학습 · 4 Units · 8 Groups · <span id="totalWords"></span> words</small></h1>
    </div>
    <div class="prog-top" title="외운 단어"><span id="ringTxt"></span><div class="tr"><div id="ring"></div></div></div>
    <button class="icon-btn" id="snd" title="소리 켜기/끄기"></button>`,
`      <div class="eyebrow">SGR Series · Vocabulary 22000</div>
      <span class="ch-no">CHAPTER ${no}</span>
      <h1>${C.title}<small>${C.ko} · ${C.unitsLabel} · ${D.length} Groups · <span id="totalWords"></span> words</small></h1>
    </div>
    <div class="side"><div class="prog-top" title="외운 단어"><span id="ringTxt"></span><div class="tr"><div id="ring"></div></div></div>
    <button class="icon-btn" id="snd" title="소리 켜기/끄기"></button></div>`);
R("const KEY = 'v22k_ch1_v2';", no==='01'?"const KEY = 'v22k_ch1_v2';":`const KEY = 'v22k_ch${+no}_v1';`);
R('CHAPTER 01 · FINAL',`CHAPTER ${no} · FINAL`);
R('8개 그룹 ${ALL.length}단어',`${D.length}개 그룹 \${ALL.length}단어`);
R('</style>\n</head>', fs.readFileSync(path.join(__dirname,'fresh.css'),'utf8')+'</style>\n</head>');
R('__DATA__', JSON.stringify(D));
fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});
const f=path.join(__dirname,'out',`Vocabulary22000_Chapter${no}.html`);
fs.writeFileSync(f,t);
console.log(no,'words',n,'groups',D.map(g=>g.words.length).join('/'),'bytes',t.length);
