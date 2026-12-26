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
R('__NO__',no); R('__TITLE__',C.title); R('__KO__',C.ko); R('__UNITS__',C.unitsLabel);
R('__KEY__',no==='01'?'v22k_ch1_v2':`v22k_ch${+no}_v1`); // 학습 기록 이름 — 바꾸면 학생 기록이 사라진다
R('</style>\n</head>', fs.readFileSync(path.join(__dirname,'fresh.css'),'utf8')+'</style>\n</head>');
R('__DATA__', JSON.stringify(D));
fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});
const f=path.join(__dirname,'out',`Vocabulary22000_Chapter${no}.html`);
fs.writeFileSync(f,t);
console.log(no,'words',n,'groups',D.map(g=>g.words.length).join('/'),'bytes',t.length);
