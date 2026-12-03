// Monta a pasta www/ (o que vai dentro do app) a partir dos arquivos ORIGINAIS do jogo.
// Não altera os originais: só copia e faz 2 ajustes na CÓPIA (three.js local + modo app).
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),www=path.join(root,'www');
const need=['Arrancada_3D.html','atualizacoes.js','carros','icons'];
for(const n of need)if(!fs.existsSync(path.join(root,n))){console.error('ERRO: falta '+n+' na pasta do projeto. Extraia os zips do jogo (v46) aqui.');process.exit(1)}
fs.rmSync(www,{recursive:true,force:true});fs.mkdirSync(www,{recursive:true});
fs.cpSync(path.join(root,'carros'),path.join(www,'carros'),{recursive:true});
fs.cpSync(path.join(root,'icons'),path.join(www,'icons'),{recursive:true});
fs.copyFileSync(path.join(root,'atualizacoes.js'),path.join(www,'atualizacoes.js'));
fs.copyFileSync(path.join(root,'vendor','three.min.js'),path.join(www,'three.min.js'));
let h=fs.readFileSync(path.join(root,'Arrancada_3D.html'),'utf8');
const cdn='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
if(!h.includes(cdn)){console.error('ERRO: referência ao three.js (CDN) não encontrada no HTML');process.exit(1)}
h=h.split(cdn).join('three.min.js'); // funciona sem internet
// Desempenho Android: limita resolução interna a 1.5x (celulares têm 3x+), só na cópia do app
h=h.split('Math.min(devicePixelRatio,2)').join('Math.min(devicePixelRatio,1.5)').split('Math.min(2,window.devicePixelRatio||1)').join('Math.min(1.5,window.devicePixelRatio||1)');
const nat='<script>try{if(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()){document.documentElement.classList.add("nativeapp")}}catch(e){}</script>'+
 '<style>.nativeapp .mb.atz,.nativeapp #atzB{display:none!important}</style>';
if(!h.includes('</head>')){console.error('ERRO: </head> não encontrado');process.exit(1)}
h=h.replace('</head>',nat+'</head>');
fs.writeFileSync(path.join(www,'Arrancada_3D.html'),h);
fs.writeFileSync(path.join(www,'index.html'),'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#000"><script>location.replace("Arrancada_3D.html")</script>');
console.log('www/ pronto.');
