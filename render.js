const {chromium}=require('playwright'),fs=require('fs');
const cred=fs.existsSync('creditos.json')?JSON.parse(fs.readFileSync('creditos.json')):{};
const S=[
{tag:'Futuro do trabalho',cover:1,h:'O emprego das 9 às 17h vai mesmo acabar até 2034?',p:'A previsão viralizou. Fomos conferir o que há por trás dela.'},
{tag:'De onde saiu',h:'A data ganhou força num post de julho de 2024',p:'O empreendedor Neal Taparia publicou no X um vídeo de Reid Hoffman, cofundador do LinkedIn, e escreveu que o emprego das 9 às 17h estaria extinto até 2034. A imprensa atribuiu a previsão a Hoffman.'},
{tag:'O que ele diz',h:'“Você pode acabar trabalhando na economia dos bicos, ou ter dois ou três trabalhos”',p:'É a fala de Hoffman citada pela imprensa, em tradução livre. Não localizamos a entrevista original para confirmar se ele mesmo cravou o ano de 2034.'},
{tag:'No mundo',h:'Vagas somem, mas outras surgem até 2030',n:[['170 mi','de vagas criadas'],['92 mi','de vagas eliminadas'],['+78 mi','de saldo']],p:'Projeção do Fórum Econômico Mundial, no relatório Futuro do Trabalho 2025.'},
{tag:'No Brasil',h:'Quem vive de aplicativo trabalha mais e ganha menos por hora',n:[['44,7 h','por semana, contra 39,3 h dos demais'],['R$ 16,20','por hora, contra R$ 18,40 dos demais']],p:'Quase 2 milhões de pessoas trabalharam por aplicativo em 2025, 1,9% dos ocupados. Fonte: IBGE, estatística experimental.'},
{tag:'Como se preparar',h:'Quase 40% das habilidades exigidas devem mudar até 2030',l:['Aprenda a usar inteligência artificial na sua área','Teste uma segunda renda antes de precisar dela','Por conta própria? Mantenha o INSS em dia'],p:'Percentual: Fórum Econômico Mundial. Dicas: Fala Meu Ilustre.'},
{tag:'E você?',h:'O trabalho está mudando. O fim do emprego fixo em 2034 é só uma previsão.',p:'Você trocaria a carteira assinada por trabalhar por conta própria? Conte nos comentários.'}];
(async()=>{const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1080,height:1350}});
const d=(f,m)=>`data:${m};base64,`+fs.readFileSync(f).toString('base64');
for(let i=0;i<S.length;i++){const s=S[i],f=`fotos/${i+1}.jpg`,has=fs.existsSync(f);
await pg.setContent(`<meta charset=utf-8><style>@font-face{font-family:M;src:url(${d('mont.ttf','font/ttf')});font-weight:100 900}@font-face{font-family:A;src:url(${d('archivo.ttf','font/ttf')})}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:M;color:#fff;display:flex;flex-direction:column;background:#8fa1bb}
.ph{flex:1;min-height:0;position:relative;background:${has?`url(${d(f,'image/jpeg')}) ${(cred[i+1]||{}).pos||'50% 30%'}/cover`:'#8fa1bb'}}
.ph:after{content:'';position:absolute;inset:0;background:linear-gradient(rgba(10,26,50,.5),transparent 300px,transparent 60%,rgba(0,0,0,.5))}
.lg{position:absolute;z-index:2;top:32px;${s.cover?'left:422px;width:236px':'left:28px;width:150px'};filter:drop-shadow(0 8px 14px rgba(5,14,30,.55))}
.cr{position:absolute;z-index:2;right:24px;top:24px;font:600 20px M;text-shadow:0 1px 4px #000}
.pn{position:relative;padding:76px 68px 40px;background:linear-gradient(90deg,#000,#0c0c32 25%,#1a1965 50%,#262698 75%,#3633cc)}
.tg{position:absolute;z-index:3;left:68px;top:-46px;height:76px;padding:0 34px;border-radius:22px;background:#e00020;font:44px/80px A}
.tg:after{content:'';position:absolute;left:40px;top:75px;border:solid transparent;border-width:0 52px 27px 0;border-color:transparent #e00020 transparent transparent;transform:scaleX(-1)}
h1{font:800 ${s.cover?62:46}px/1.16 M;text-wrap:balance;margin-top:16px}p{font:500 32px/1.38 M;margin-top:22px;text-wrap:pretty}
.n{display:flex;gap:36px;margin-top:26px}.n div{flex:1;font:600 28px/1.25 M}.n b{display:block;font:58px/1.15 A;white-space:nowrap}
ol{padding:0;list-style:none;margin-top:20px}li{font:700 33px/1.3 M;padding:13px 0;border-top:2px solid rgba(255,255,255,.28)}
.n~p,ol~p{font-size:27px}.ft{height:60px;background:#852478;padding:0 68px;display:flex;justify-content:space-between;align-items:center;font:700 29px M}</style>
<img class=lg src="${d('logo.png','image/png')}">${cred[i+1]?`<div class=cr>Foto ilustrativa: ${cred[i+1].c}</div>`:''}<div class=ph></div>
<div class=pn><div class=tg>${s.tag}</div><h1>${s.h}</h1>${s.n?`<div class=n>${s.n.map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`:''}${s.l?`<ol>${s.l.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}<p>${s.p}</p></div>
<div class=ft><span>@falameuilustre</span><span>${i<S.length-1?'Arraste para o lado':''} ${i+1}/${S.length}</span></div>`);
await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`slide-${i+1}.jpg`,type:'jpeg',quality:92})}
await pg.setViewportSize({width:1480,height:930});
await pg.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;gap:6px">`+S.map((_,i)=>`<img width=364 src="${d(`slide-${i+1}.jpg`,'image/jpeg')}">`).join(''));
await pg.screenshot({path:'previa.png'});await b.close()})()
