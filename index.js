import React from "react";
import { useState } from "react";

const OL="#6B7C45",OL_D="#4a5730",OL_BG="#f4f3ee",OL_LT="#f0f2e8";
const SAND="#f9f7f2",BD="#ddd9ce",TX="#2c2b27",MU="#7a786f";
const AM="#d97706",AM_BG="#fef3c7",AM_BD="#fcd34d";
const RD="#dc2626",RD_BG="#fee2e2",RD_BD="#fca5a5";
const GF=`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');`;

const SCHOOL={
  naam:"Basisschool De Harp",plaats:"Zwanendal",url:"www.obsdeharp.nl/ok",
  visie:"Wij zijn basisschool De Harp in Zwanendal. Een school waar we geloven in spelend leren, eigenaarschap en talentontwikkeling. Wij werken samen met ouders, buurt en omgeving om kinderen zo goed mogelijk voor te bereiden op hun toekomst.",
  themas:[
    {id:"th1",l:"Lezen & taalontwikkeling",c:"t2"},
    {id:"th6",l:"Leesplezier & leesvaardigheid",c:"t2"},
    {id:"th8",l:"Eigenaarschap & zelfregulatie",c:"t7"},
    {id:"th10",l:"Talentontwikkeling",c:"t1"},
    {id:"th16",l:"21e-eeuwse vaardigheden",c:"t8"},
  ],
  samen:[
    "Op structurele wijze terugkomt (minimaal 4 jaar)",
    "Ruimte biedt voor aanpassing aan onze schoolcontext",
    "Betrokkenheid van onze leerkrachten vergemakkelijkt",
    "Verweven kan worden in het bestaande curriculum",
  ],
  extras:[
    {id:"ex1",l:"Kunst & Cultuur",c:"t1",sub:"mits verbonden aan de thema's in ons onderwijs"},
    {id:"ex2",l:"Natuur- en milieueducatie",c:"t4",sub:"die aansluit op onderzoekend leren"},
    {id:"ex9",l:"Sport & bewegen",c:"t3",sub:"binnen de schooldag"},
    {id:"ex14",l:"Ondernemerschap & creativiteit",c:"t8",sub:"als onderdeel van talentontwikkeling"},
  ],
  slot:"…een aanbieder onze leerlingen serieus neemt als mede-eigenaar van hun leerproces. We zoeken partijen die met ons meedenken en openstaan voor evaluatie, terugkoppeling en verbetering.",
};

// All possible themes + extras to pick from as aanbieder
const ALL_THEMES=[
  {id:"th1",l:"Lezen & taalontwikkeling",c:"t2"},
  {id:"th2",l:"Rekenen & wiskunde",c:"t4"},
  {id:"th3",l:"Formatief handelen",c:"t1"},
  {id:"th4",l:"Burgerschap",c:"t3"},
  {id:"th5",l:"Digitale geletterdheid",c:"t5"},
  {id:"th6",l:"Leesplezier & leesvaardigheid",c:"t2"},
  {id:"th7",l:"Sociaal-emotioneel leren",c:"t6"},
  {id:"th8",l:"Eigenaarschap & zelfregulatie",c:"t7"},
  {id:"th9",l:"Wereldoriëntatie & onderzoekend leren",c:"t4"},
  {id:"th10",l:"Talentontwikkeling",c:"t1"},
  {id:"th11",l:"Inclusie & diversiteit",c:"t8"},
  {id:"th12",l:"Executieve functies",c:"t5"},
  {id:"th13",l:"Mediawijsheid",c:"t3"},
  {id:"th14",l:"Engels in het basisonderwijs",c:"t7"},
  {id:"th15",l:"Pedagogisch klimaat",c:"t6"},
  {id:"th16",l:"21e-eeuwse vaardigheden",c:"t8"},
];
const ALL_EXTRAS=[
  {id:"ex1",l:"Kunst & Cultuur",c:"t1"},
  {id:"ex2",l:"Natuur- en milieueducatie",c:"t4"},
  {id:"ex3",l:"Beweging & gezondheid",c:"t3"},
  {id:"ex4",l:"Samenwerking ouders & buurt",c:"t7"},
  {id:"ex5",l:"Mentaal welbevinden",c:"t6"},
  {id:"ex6",l:"Financiële educatie",c:"t2"},
  {id:"ex7",l:"Voeding & duurzaamheid",c:"t4"},
  {id:"ex8",l:"Techniek & wetenschap",c:"t5"},
  {id:"ex9",l:"Sport & bewegen",c:"t3"},
  {id:"ex10",l:"Verkeersveiligheid",c:"t8"},
  {id:"ex11",l:"Mediaopvoeding",c:"t5"},
  {id:"ex12",l:"Sociale cohesie & wijkverbinding",c:"t7"},
  {id:"ex13",l:"Muziek & dans",c:"t1"},
  {id:"ex14",l:"Ondernemerschap & creativiteit",c:"t8"},
];

const SCAN_ITEMS=[
  {id:"q1",cat:"thema",label:"Ik kan concreet uitleggen hoe mijn aanbod bijdraagt aan de kerndoelen van de school"},
  {id:"q2",cat:"thema",label:"Mijn aanbod versterkt of vervangt bestaande lessen — het voegt toe aan de basis"},
  {id:"q3",cat:"samen",label:"Mijn aanbod is structureel inzetbaar voor minimaal 4 jaar"},
  {id:"q4",cat:"samen",label:"Ik bied ruimte voor aanpassing aan de specifieke schoolcontext"},
  {id:"q5",cat:"samen",label:"Mijn aanbod vraagt minimale voorbereiding van leerkrachten"},
  {id:"q6",cat:"samen",label:"Het aanbod kan worden verweven in het bestaande curriculum"},
  {id:"q7",cat:"aanbod",label:"Mijn aanbod ontzorgt de school volledig in de uitvoering"},
  {id:"q8",cat:"aanbod",label:"Ik kan aantoonbaar effect laten zien (resultaten, evaluaties, referenties)"},
  {id:"q9",cat:"aanbod",label:"Ik ben bereid tot co-creatie: meedenken en aanpassen op basis van feedback"},
  {id:"q10",cat:"aanbod",label:"Ik werk bij voorkeur samen met andere aanbieders i.p.v. een los aanbod te doen"},
];
const CAT_LABELS={thema:"Bijdrage aan kerndoelen",samen:"Samenwerking & structuur",aanbod:"Kwaliteit van het aanbod"};

const TAG_S={
  t1:{bg:"#fef7e3",color:"#9a6c00",border:"#f5d97e"},
  t2:{bg:"#e5f4f8",color:"#1e6478",border:"#8ecfe0"},
  t3:{bg:"#fdeee9",color:"#963d27",border:"#f0aa91"},
  t4:{bg:"#eef6e3",color:"#3f6820",border:"#9dc96a"},
  t5:{bg:"#f4eef8",color:"#5e3d80",border:"#c2a4dc"},
  t6:{bg:"#fdf0f5",color:"#8c2d52",border:"#e8a0bc"},
  t7:{bg:"#e8f4f0",color:"#1a6b52",border:"#7dcbb5"},
  t8:{bg:"#fef4e8",color:"#8a4e00",border:"#f0c07a"},
};

const scoreToPct=v=>Math.round((v-1)/4*100);
const avgPct=(ids,scores)=>{
  const vals=ids.map(id=>scores[id]).filter(v=>v!==undefined);
  if(!vals.length)return null;
  return Math.round(vals.reduce((a,v)=>a+scoreToPct(v),0)/vals.length);
};

function Tag({item,selected,onToggle,dim}){
  const s=TAG_S[item.c]||TAG_S.t1;
  const isSel=selected===undefined?true:selected;
  return(
    <button onClick={onToggle?()=>onToggle(item.id):undefined}
      style={{display:"inline-flex",alignItems:"center",gap:5,padding:"5px 13px",borderRadius:24,
        fontSize:13,border:`1.5px solid ${isSel?s.border:BD}`,
        background:isSel?s.bg:dim?"#f5f5f5":"#fff",
        color:isSel?s.color:dim?"#bbb":MU,
        cursor:onToggle?"pointer":"default",fontFamily:"inherit",
        transition:"all .12s",opacity:dim&&!isSel?.5:1}}>
      {isSel&&onToggle&&<span style={{fontSize:10}}>✓ </span>}{item.l}
    </button>
  );
}

function SecHead({children,light}){
  if(light) return <div style={{fontWeight:700,fontSize:14,color:TX,marginTop:22,marginBottom:10,paddingBottom:6,borderBottom:`2px solid ${OL}`,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</div>;
  return <div style={{background:OL,color:"#fff",fontWeight:600,fontSize:14.5,padding:"9px 16px",borderRadius:8,marginTop:26,marginBottom:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</div>;
}
function FL({children}){return <div style={{fontSize:14.5,fontWeight:600,color:TX,marginBottom:5,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</div>;}
function Hint({children}){return <p style={{fontSize:13,color:MU,marginBottom:8,lineHeight:1.55}}>{children}</p>;}

function Btn({children,ghost,small,onClick,disabled}){
  const [sc,setSc]=useState(false);
  return <button onClick={onClick} disabled={disabled}
    onMouseDown={()=>setSc(true)} onMouseUp={()=>setSc(false)} onMouseLeave={()=>setSc(false)}
    style={{display:"inline-flex",alignItems:"center",gap:7,background:ghost?"transparent":OL,
      color:ghost?OL:"#fff",border:ghost?`1.5px solid ${BD}`:"none",borderRadius:9,
      padding:small?"6px 14px":"10px 22px",fontFamily:"'Plus Jakarta Sans',sans-serif",
      fontSize:small?13.5:15,fontWeight:600,cursor:disabled?"not-allowed":"pointer",
      opacity:disabled?.45:1,transform:sc&&!disabled?"scale(.97)":"scale(1)",transition:"transform .1s"}}>
    {children}
  </button>;
}

function StepBar({step}){
  const steps=["Schoolprofiel","Aansluitcheck","Zelfscan","Aanmelding"];
  return(
    <div style={{display:"flex",alignItems:"center",background:OL_BG,borderBottom:`1px solid ${BD}`,padding:"9px 18px"}}>
      {steps.map((s,i)=>{
        const n=i+1,done=step>n,active=step===n;
        return(
          <div key={n} style={{display:"flex",alignItems:"center",flex:i<3?1:"initial"}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:21,height:21,borderRadius:"50%",display:"flex",alignItems:"center",
                justifyContent:"center",fontSize:10.5,fontWeight:700,
                background:active?OL:done?OL_BG:"#fff",
                border:`2px solid ${active||done?OL:BD}`,
                color:active?"#fff":done?OL:MU,flexShrink:0}}>
                {done?"✓":n}
              </div>
              <span style={{fontSize:11.5,color:active?OL_D:done?OL:MU,fontWeight:active?700:500,
                fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{s}</span>
            </div>
            {i<3&&<div style={{flex:1,height:1,background:BD,margin:"0 6px"}}/>}
          </div>
        );
      })}
    </div>
  );
}

// ── Geen match pagina ─────────────────────────────────────
function GeenMatch({reason,onBack}){
  const tips=[
    {icon:"🎯",title:"Sluit aan op kerndoelen",body:"Scholen zoeken aanbod dat bijdraagt aan taal, lezen, rekenen of burgerschap. Denk na hoe jouw aanbod daarmee verbonden kan worden — ook indirect."},
    {icon:"🤝",title:"Bundel krachten regionaal of lokaal",body:"Werk samen met andere aanbieders in jouw regio of thema. Een gecombineerd aanbod is veel aantrekkelijker dan losse initiatieven."},
    {icon:"🔗",title:"Verbind je aanbod aan een thema",body:"Past jouw aanbod bij Kunst & Cultuur, Bewegen, of Duurzaamheid? Zoek scholen die dat specifieke aandachtsgebied wél prioriteit geven."},
    {icon:"📅",title:"Denk in duurzame samenwerking",body:"Eenmalige projecten zijn moeilijk te verantwoorden. Ontwikkel een aanbod dat structureel terugkomt en aanpasbaar is aan de schoolcontext."},
  ];
  return(
    <div style={{padding:"26px"}}>
      <style>{GF}</style>
      <div style={{background:RD_BG,border:`2px solid ${RD_BD}`,borderRadius:14,padding:"22px 24px",marginBottom:24,textAlign:"center"}}>
        <div style={{fontSize:42,marginBottom:10}}>😔</div>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,fontWeight:700,color:RD,marginBottom:8,lineHeight:1.2}}>
          Jammer genoeg is er geen match
        </h2>
        <p style={{fontSize:14.5,color:TX,lineHeight:1.65,maxWidth:460,margin:"0 auto",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
          {reason}
        </p>
      </div>

      <h3 style={{fontFamily:"'Fraunces',serif",fontSize:19,fontWeight:700,color:TX,marginBottom:4}}>
        Wat kun je doen?
      </h3>
      <p style={{fontSize:14,color:MU,marginBottom:18,lineHeight:1.55,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
        Geen match bij deze school betekent niet dat er nooit een match komt. Met de juiste aanpassingen vergroot je je kansen aanzienlijk.
      </p>

      <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:28}}>
        {tips.map((t,i)=>(
          <div key={i} style={{display:"flex",gap:14,padding:"14px 16px",background:SAND,borderRadius:10,border:`1px solid ${BD}`,alignItems:"flex-start"}}>
            <span style={{fontSize:24,flexShrink:0,lineHeight:1,paddingTop:2}}>{t.icon}</span>
            <div>
              <div style={{fontSize:14.5,fontWeight:600,color:TX,marginBottom:4,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.title}</div>
              <div style={{fontSize:13.5,color:MU,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t.body}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{background:OL_BG,border:`1px solid ${OL}`,borderRadius:10,padding:"14px 16px",marginBottom:22}}>
        <p style={{fontSize:13.5,color:OL_D,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0,fontWeight:500}}>
          💡 Op zoek naar scholen die wél bij jou passen? Via het OntwikkelKompas-platform kun je straks zoeken op thema en aandachtsgebied.
        </p>
      </div>

      <Btn ghost onClick={onBack}>← Terug naar aansluitcheck</Btn>
    </div>
  );
}

// ── STEP 1: Schoolprofiel ─────────────────────────────────
function Step1({onNext}){
  return(
    <div style={{padding:"26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 1 van 4</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Schoolprofiel bekijken</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>
        Dit is het OntwikkelKompas van <strong style={{color:TX}}>{SCHOOL.naam}</strong>. Lees het goed door — zo weet je of jouw aanbod aansluit bij wat zij zoeken.
      </p>

      <div style={{background:SAND,border:`1px solid ${BD}`,borderRadius:14,overflow:"hidden",marginBottom:22}}>
        <div style={{background:OL,padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:17,color:"#fff",fontWeight:700}}>OntwikkelKompas</div>
            <div style={{fontSize:11.5,color:"rgba(255,255,255,.6)",marginTop:2}}>{SCHOOL.url}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:13.5,color:"#fff",fontWeight:600,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{SCHOOL.naam}</div>
            <div style={{fontSize:11.5,color:"rgba(255,255,255,.55)"}}>{SCHOOL.plaats}</div>
          </div>
        </div>
        <div style={{padding:"18px 20px 14px"}}>
          <p style={{fontSize:14,lineHeight:1.75,marginBottom:14,color:TX,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{SCHOOL.visie}</p>

          <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:4,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Onderwijsthema's</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>{SCHOOL.themas.map(t=><Tag key={t.id} item={t}/>)}</div>

          <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:4,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Wij zoeken samenwerking die…</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
            {SCHOOL.samen.map((txt,i)=>(
              <span key={i} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 13px",borderRadius:24,fontSize:12.5,border:`1px solid ${BD}`,background:"#fff",color:TX,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                <span style={{width:15,height:15,borderRadius:"50%",background:OL,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:9,color:"#fff"}}>✓</span>{txt}
              </span>
            ))}
          </div>

          <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:8,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Aandachtsgebieden komende 4 jaar</p>
          <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:14}}>
            {SCHOOL.extras.map(e=>(
              <div key={e.id} style={{display:"flex",alignItems:"flex-start",gap:12}}>
                <Tag item={e}/>
                {e.sub&&<span style={{fontSize:12.5,color:MU,paddingTop:5,lineHeight:1.45,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{e.sub}</span>}
              </div>
            ))}
          </div>

          <div style={{borderTop:`1px solid ${BD}`,paddingTop:14,marginTop:10,fontSize:13.5,fontStyle:"italic",lineHeight:1.75,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
            <strong style={{fontStyle:"normal",fontSize:12.5,fontWeight:700,color:TX,display:"block",marginBottom:4}}>Tot slot vinden wij het belangrijk dat…</strong>
            {SCHOOL.slot}
          </div>
        </div>
      </div>

      <div style={{background:"#fff",border:`1.5px solid ${OL}`,borderRadius:10,padding:"14px 16px",marginBottom:22,display:"flex",gap:12,alignItems:"flex-start"}}>
        <span style={{fontSize:20,flexShrink:0}}>💡</span>
        <p style={{fontSize:13.5,color:TX,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
          In stap 2 check je eerst of jouw aanbod aansluit op de thema's en aandachtsgebieden van deze school. Pas daarna volgt de volledige zelfscan.
        </p>
      </div>
      <Btn onClick={onNext}>Doe de aansluitcheck →</Btn>
    </div>
  );
}

// ── STEP 2: Aansluitcheck ─────────────────────────────────
function Step2({onNext,onBack,onNoMatch}){
  const [themeMap,setThemeMap]=useState({});
  const [extraMap,setExtraMap]=useState({});

  const schoolThemeIds=SCHOOL.themas.map(t=>t.id);
  const schoolExtraIds=SCHOOL.extras.map(e=>e.id);

  const selThemes=ALL_THEMES.filter(t=>themeMap[t.id]);
  const selExtras=ALL_EXTRAS.filter(e=>extraMap[e.id]);
  const totalSel=selThemes.length+selExtras.length;

  // Match logic
  const matchedThemes=selThemes.filter(t=>schoolThemeIds.includes(t.id));
  const matchedExtras=selExtras.filter(e=>schoolExtraIds.includes(e.id));
  const totalMatched=matchedThemes.length+matchedExtras.length;
  const hasThemeMatch=matchedThemes.length>0;
  const hasAnyMatch=totalMatched>0;

  const canCheck=totalSel>0;

  const doCheck=()=>{
    if(!hasAnyMatch){
      onNoMatch("Jouw aanbod sluit niet aan bij de thema's en aandachtsgebieden die deze school heeft geprioriteerd. Er is daarmee geen basis voor een goede samenwerking.");
      return;
    }
    if(!hasThemeMatch){
      onNoMatch("Jouw aanbod raakt een aandachtsgebied van de school, maar sluit niet aan bij hun onderwijsthema's. De school zoekt partners die bijdragen aan hun kerndoelen. Zonder die aansluiting is een duurzame samenwerking lastig.");
      return;
    }
    onNext({matchedThemes,matchedExtras,selThemes,selExtras});
  };

  // Show live feedback while selecting
  const showFeedback=totalSel>0;
  const feedbackColor=hasThemeMatch?"green":hasAnyMatch?"amber":"red";
  const feedbackMap={
    green:{bg:OL_BG,border:OL,color:OL_D,icon:"✓"},
    amber:{bg:AM_BG,border:AM_BD,color:AM,icon:"~"},
    red:{bg:RD_BG,border:RD_BD,color:RD,icon:"✕"},
  };
  const fb=feedbackMap[feedbackColor];

  return(
    <div style={{padding:"26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 2 van 4</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Aansluitcheck</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>
        Geef aan bij welke thema's en aandachtsgebieden jouw aanbod aansluit. We vergelijken dat met wat {SCHOOL.naam} zoekt.
      </p>

      {/* School thema's ter referentie */}
      <div style={{background:SAND,border:`1px solid ${BD}`,borderRadius:10,padding:"12px 14px",marginBottom:20}}>
        <p style={{fontSize:12.5,fontWeight:600,color:MU,marginBottom:8,textTransform:"uppercase",letterSpacing:".06em",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Deze school zoekt aansluiting bij</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8}}>
          {SCHOOL.themas.map(t=><Tag key={t.id} item={t}/>)}
        </div>
        <p style={{fontSize:12,color:MU,marginBottom:6,fontWeight:500,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>+ aandachtsgebieden:</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {SCHOOL.extras.map(e=><Tag key={e.id} item={e}/>)}
        </div>
      </div>

      <SecHead>Mijn aanbod richt zich op deze onderwijsthema's</SecHead>
      <Hint>Selecteer alle thema's waar jouw aanbod bij aansluit.</Hint>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:6}}>
        {ALL_THEMES.map(t=>{
          const schoolHas=schoolThemeIds.includes(t.id);
          const sel=!!themeMap[t.id];
          return(
            <div key={t.id} style={{position:"relative"}}>
              <Tag item={t} selected={sel} onToggle={id=>setThemeMap(p=>({...p,[id]:!p[id]}))}
                dim={!schoolHas}/>
              {sel&&schoolHas&&(
                <span style={{position:"absolute",top:-4,right:-4,width:14,height:14,borderRadius:"50%",
                  background:OL,border:"1.5px solid #fff",display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:8,color:"#fff",fontWeight:700}}>✓</span>
              )}
            </div>
          );
        })}
      </div>
      <p style={{fontSize:12,color:MU,marginTop:6,marginBottom:0,fontStyle:"italic",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
        Gedimd = de school heeft dit thema niet geprioriteerd
      </p>

      <SecHead>Mijn aanbod past bij deze aandachtsgebieden</SecHead>
      <Hint>Selecteer de aandachtsgebieden die van toepassing zijn op jouw aanbod.</Hint>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:6}}>
        {ALL_EXTRAS.map(e=>{
          const schoolHas=schoolExtraIds.includes(e.id);
          const sel=!!extraMap[e.id];
          return(
            <div key={e.id} style={{position:"relative"}}>
              <Tag item={e} selected={sel} onToggle={id=>setExtraMap(p=>({...p,[id]:!p[id]}))}
                dim={!schoolHas}/>
              {sel&&schoolHas&&(
                <span style={{position:"absolute",top:-4,right:-4,width:14,height:14,borderRadius:"50%",
                  background:OL,border:"1.5px solid #fff",display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:8,color:"#fff",fontWeight:700}}>✓</span>
              )}
            </div>
          );
        })}
      </div>
      <p style={{fontSize:12,color:MU,marginTop:6,fontStyle:"italic",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
        Gedimd = de school heeft dit aandachtsgebied niet geprioriteerd
      </p>

      {/* Live feedback */}
      {showFeedback&&(
        <div style={{background:fb.bg,border:`1.5px solid ${fb.border}`,borderRadius:10,
          padding:"12px 16px",marginTop:20,display:"flex",gap:12,alignItems:"flex-start"}}>
          <span style={{width:22,height:22,borderRadius:"50%",background:fb.border,color:"#fff",
            display:"inline-flex",alignItems:"center",justifyContent:"center",
            fontSize:12,fontWeight:700,flexShrink:0}}>{fb.icon}</span>
          <div>
            {hasThemeMatch&&(
              <p style={{fontSize:13.5,color:TX,lineHeight:1.55,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
                <strong>Goede aansluiting!</strong> Jouw aanbod raakt {matchedThemes.length} van de {SCHOOL.themas.length} onderwijsthema's van de school
                {matchedExtras.length>0?` en ${matchedExtras.length} aandachtsgebied(en)`:""}.
                Je kunt doorgaan naar de zelfscan.
              </p>
            )}
            {!hasThemeMatch&&hasAnyMatch&&(
              <p style={{fontSize:13.5,color:TX,lineHeight:1.55,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
                <strong>Gedeeltelijke aansluiting.</strong> Je raakt een aandachtsgebied, maar geen van de kernthema's van de school. Dat maakt een match lastig.
              </p>
            )}
            {!hasAnyMatch&&(
              <p style={{fontSize:13.5,color:TX,lineHeight:1.55,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
                <strong>Geen aansluiting gevonden.</strong> De geselecteerde thema's en gebieden komen niet voor in het schoolprofiel.
              </p>
            )}
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:10,marginTop:22,flexWrap:"wrap",alignItems:"center"}}>
        <Btn onClick={doCheck} disabled={!canCheck}>Controleer aansluiting →</Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
        {!canCheck&&<span style={{fontSize:13,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Selecteer eerst wat je aanbiedt</span>}
      </div>
    </div>
  );
}

// ── STEP 3: Zelfscan ──────────────────────────────────────
function Step3({matchData,onNext,onBack,onNoMatch}){
  const [scores,setScores]=useState({});
  const [toelichtingen,setToelichtingen]=useState({});
  const answered=Object.keys(scores).length;
  const total=SCAN_ITEMS.length;
  const pct=Math.round((answered/total)*100);
  const cats=[...new Set(SCAN_ITEMS.map(q=>q.cat))];

  const overallPct=answered===total
    ?Math.round(Object.values(scores).reduce((a,v)=>a+scoreToPct(v),0)/total)
    :null;

  const catPct=cat=>{
    const ids=SCAN_ITEMS.filter(q=>q.cat===cat).map(q=>q.id);
    return avgPct(ids,scores);
  };

  const matchColor=p=>p>=80?"green":p>=50?"amber":"red";
  const matchLabel=p=>p>=80?"Sterke match 🎉":p>=50?"Gedeeltelijke match 🤔":"Beperkte aansluiting 😬";
  const colMap={
    green:{bg:OL_BG,color:OL_D,border:OL},
    amber:{bg:AM_BG,color:AM,border:AM_BD},
    red:{bg:RD_BG,color:RD,border:RD_BD},
  };

  const handleNext=()=>{
    if(overallPct!==null&&overallPct<80){
      onNoMatch(`Jouw zelfscan geeft een score van ${overallPct}%. Dat is onder de grens van 80% die nodig is voor een goede match. Een aanmelding heeft nu weinig kans van slagen.`);
    } else {
      onNext(scores);
    }
  };

  return(
    <div style={{padding:"26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 3 van 4</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Zelfscan</h2>

      {/* Match context */}
      <div style={{background:OL_BG,border:`1px solid ${OL}`,borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
        <span style={{fontSize:13,fontWeight:600,color:OL_D,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Jouw aansluiting:</span>
        {matchData.matchedThemes.map(t=><Tag key={t.id} item={t}/>)}
        {matchData.matchedExtras.map(e=><Tag key={e.id} item={e}/>)}
      </div>

      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:10}}>Beoordeel eerlijk in hoeverre jouw aanbod aansluit bij wat {SCHOOL.naam} zoekt. Je hebt <strong style={{color:TX}}>minimaal 80%</strong> nodig om door te gaan naar de aanmelding.</p>

      {/* Progress */}
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:22}}>
        <div style={{flex:1,height:6,background:OL_BG,borderRadius:6,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:OL,borderRadius:6,transition:"width .3s"}}/>
        </div>
        <span style={{fontSize:12.5,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif",flexShrink:0}}>{answered}/{total}</span>
      </div>

      {cats.map(cat=>{
        const items=SCAN_ITEMS.filter(q=>q.cat===cat);
        const cp=catPct(cat);
        const answeredInCat=items.filter(q=>scores[q.id]!==undefined).length;
        return(
          <div key={cat}>
            <SecHead light>
              {CAT_LABELS[cat]}
              {cp!==null&&answeredInCat===items.length&&(
                <span style={{marginLeft:8,fontSize:12,fontWeight:500,
                  color:matchColor(cp)==="green"?OL:matchColor(cp)==="amber"?AM:RD}}>
                  — {cp}%
                </span>
              )}
            </SecHead>
            {items.map(q=>{
              const sel=scores[q.id];
              const isLow=sel!==undefined&&sel<=3;
              return(
                <div key={q.id} style={{marginBottom:14,padding:"13px 15px",
                  background:sel!==undefined?OL_BG:SAND,
                  borderRadius:10,border:`1px solid ${sel!==undefined?OL:BD}`,transition:"all .2s"}}>
                  <p style={{fontSize:14,fontWeight:500,color:TX,marginBottom:q.toelichting?4:10,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.5}}>{q.label}</p>
                  {q.toelichting&&<p style={{fontSize:12.5,color:MU,marginBottom:10,fontStyle:"italic"}}>{q.toelichting}</p>}
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:isLow?10:0}}>
                    {[
                      {v:1,l:"Nee / nauwelijks",col:RD,bg:RD_BG,bd:RD_BD},
                      {v:2,l:"Beperkt",col:AM,bg:AM_BG,bd:AM_BD},
                      {v:3,l:"Gedeeltelijk",col:AM,bg:AM_BG,bd:AM_BD},
                      {v:4,l:"Grotendeels",col:OL,bg:OL_BG,bd:OL},
                      {v:5,l:"Volledig",col:OL_D,bg:OL_LT,bd:OL_D},
                    ].map(opt=>{
                      const active=sel===opt.v;
                      return(
                        <button key={opt.v} onClick={()=>setScores(p=>({...p,[q.id]:opt.v}))}
                          style={{padding:"5px 12px",borderRadius:20,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",
                            fontWeight:active?600:400,border:`1.5px solid ${active?opt.bd:BD}`,
                            background:active?opt.bg:"#fff",color:active?opt.col:MU,
                            cursor:"pointer",transition:"all .15s"}}>
                          {opt.l}
                        </button>
                      );
                    })}
                  </div>
                  {isLow&&(
                    <textarea value={toelichtingen[q.id]||""} onChange={e=>setToelichtingen(p=>({...p,[q.id]:e.target.value}))}
                      rows={2} placeholder="Licht toe wat je (nog) niet kunt bieden… (optioneel)"
                      style={{width:"100%",padding:"7px 10px",border:`1px solid ${BD}`,borderRadius:8,
                        fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,color:TX,background:"#fff",
                        lineHeight:1.5,resize:"vertical"}}/>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Match summary */}
      {overallPct!==null&&(()=>{
        const col=matchColor(overallPct);
        const cs=colMap[col];
        return(
          <div style={{background:cs.bg,border:`2px solid ${cs.border}`,borderRadius:12,
            padding:"16px 18px",marginTop:8,marginBottom:4}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:700,color:cs.color}}>
                {matchLabel(overallPct)}
              </div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:700,color:cs.color}}>
                {overallPct}%
              </div>
            </div>
            <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
              {cats.map(cat=>{
                const cp=catPct(cat);
                if(cp===null)return null;
                const cc=matchColor(cp);
                const ccs=colMap[cc];
                return(
                  <span key={cat} style={{fontSize:12,padding:"3px 10px",borderRadius:20,
                    border:`1px solid ${ccs.border}`,background:"rgba(255,255,255,.6)",
                    color:ccs.color,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:500}}>
                    {CAT_LABELS[cat]}: {cp}%
                  </span>
                );
              })}
            </div>
            {overallPct<80&&(
              <p style={{fontSize:13.5,color:TX,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
                Je score is onder de 80%. Je kunt de zelfscan opnieuw bekijken en aanpassen, of doorgaan naar de tips.
              </p>
            )}
            {overallPct>=80&&(
              <p style={{fontSize:13.5,color:TX,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
                Jouw aanbod sluit goed aan. Ga verder en schrijf een gemotiveerde aanmelding.
              </p>
            )}
          </div>
        );
      })()}

      <div style={{display:"flex",gap:10,marginTop:20,flexWrap:"wrap",alignItems:"center"}}>
        <Btn onClick={handleNext} disabled={answered<total}>
          {overallPct!==null&&overallPct<80?"Bekijk tips →":"Verder: Aanmelding schrijven →"}
        </Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
        {answered<total&&<span style={{fontSize:13,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Beantwoord alle {total} vragen</span>}
      </div>
    </div>
  );
}

// ── STEP 4: Aanmelding ────────────────────────────────────
function Step4({onBack}){
  const [org,setOrg]=useState("");
  const [contact,setContact]=useState("");
  const [email,setEmail]=useState("");
  const [aanbod,setAanbod]=useState("");
  const [aansluiting,setAansluiting]=useState("");
  const [structuur,setStructuur]=useState("");
  const [referentie,setReferentie]=useState("");
  const [sent,setSent]=useState(false);
  const ta={width:"100%",padding:"10px 12px",border:`1px solid ${BD}`,borderRadius:10,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:14,color:TX,background:SAND,lineHeight:1.6,resize:"vertical"};
  const inp={...ta,resize:"none",height:44};

  if(sent) return(
    <div style={{padding:"26px",textAlign:"center"}}>
      <style>{GF}</style>
      <div style={{fontSize:52,marginBottom:14}}>🎉</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,color:TX,marginBottom:10}}>Aanmelding verstuurd!</h2>
      <p style={{fontSize:15,color:MU,lineHeight:1.65,maxWidth:460,margin:"0 auto 24px",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
        {SCHOOL.naam} ontvangt jouw aanmelding en neemt contact op als er een klik is.
      </p>
      <div style={{background:OL_BG,border:`1px solid ${OL}`,borderRadius:12,padding:"16px 20px",maxWidth:420,margin:"0 auto",textAlign:"left"}}>
        <p style={{fontSize:13.5,fontWeight:600,color:OL_D,marginBottom:10,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Wat nu?</p>
        {["De school beoordeelt jouw aanmelding","Bij interesse plannen ze een kennismakingsgesprek","Jullie verkennen samen de mogelijkheden voor samenwerking"].map((t,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:8}}>
            <span style={{width:20,height:20,borderRadius:"50%",background:OL,color:"#fff",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>{i+1}</span>
            <span style={{fontSize:13.5,color:TX,lineHeight:1.5,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return(
    <div style={{padding:"26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 4 van 4</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Jouw aanmelding</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>Schrijf een gemotiveerde aanmelding voor <strong style={{color:TX}}>{SCHOOL.naam}</strong>. Wees concreet — de school beoordeelt of er een echte klik is.</p>

      <SecHead>Over jouw organisatie</SecHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
        <div><FL>Naam organisatie</FL><input value={org} onChange={e=>setOrg(e.target.value)} placeholder="bijv. Stichting Leesplezier NL" style={inp}/></div>
        <div><FL>Contactpersoon</FL><input value={contact} onChange={e=>setContact(e.target.value)} placeholder="Naam" style={inp}/></div>
      </div>
      <FL>E-mailadres</FL>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="naam@organisatie.nl" style={{...inp,marginBottom:0}}/>

      <SecHead>Jouw aanbod</SecHead>
      <FL>Wat bied je aan?</FL>
      <Hint>Omschrijf je aanbod in 3–5 zinnen. Wat doe je precies, voor wie, en hoe ziet samenwerking er in de praktijk uit?</Hint>
      <textarea value={aanbod} onChange={e=>setAanbod(e.target.value)} rows={4} style={ta} placeholder="Wij bieden…"/>

      <SecHead>Aansluiting op dit schoolprofiel</SecHead>
      <FL>Hoe sluit jouw aanbod aan op de thema's van {SCHOOL.naam}?</FL>
      <Hint>Verwijs concreet naar hun thema's of aandachtsgebieden. Waarom zijn jullie een goede match?</Hint>
      <textarea value={aansluiting} onChange={e=>setAansluiting(e.target.value)} rows={4} style={ta} placeholder="Ons aanbod sluit aan bij jullie focus op…"/>

      <SecHead>Structuur & duurzaamheid</SecHead>
      <FL>Hoe ziet een langdurige samenwerking er bij jullie uit?</FL>
      <Hint>De school zoekt minimaal 4 jaar. Wat kun jij concreet bieden?</Hint>
      <textarea value={structuur} onChange={e=>setStructuur(e.target.value)} rows={3} style={ta} placeholder="Wij werken bij voorkeur met jaarplannen die…"/>

      <SecHead>Referentie</SecHead>
      <FL>Noem een school of organisatie waarmee je al samenwerkt (optioneel)</FL>
      <textarea value={referentie} onChange={e=>setReferentie(e.target.value)} rows={2} style={ta} placeholder="bijv. Basisschool X in Y, contactpersoon Z…"/>

      <div style={{background:SAND,border:`1px solid ${BD}`,borderRadius:10,padding:"12px 16px",marginTop:20,marginBottom:22}}>
        <p style={{fontSize:13,color:MU,lineHeight:1.6,fontFamily:"'Plus Jakarta Sans',sans-serif",margin:0}}>
          💬 <strong style={{color:TX}}>Tip:</strong> De school zoekt partners die meedenken en openstaan voor evaluatie. Laat zien dat je bereid bent tot co-creatie.
        </p>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <Btn onClick={()=>setSent(true)} disabled={!org||!aanbod||!aansluiting}>✉ Verstuur aanmelding</Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────
export default function App(){
  const [step,setStep]=useState(1);
  const [matchData,setMatchData]=useState(null);
  const [noMatchReason,setNoMatchReason]=useState(null);

  const handleNoMatch=(reason)=>setNoMatchReason(reason);
  const handleBackFromNoMatch=()=>setNoMatchReason(null);

  if(noMatchReason) return(
    <div style={{fontFamily:"'Plus Jakarta Sans',system-ui,sans-serif",color:TX,maxWidth:680,margin:"0 auto"}}>
      <style>{GF}</style>
      <div style={{background:OL,padding:"16px 22px",borderRadius:"14px 14px 0 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:21,color:"#fff",fontWeight:700}}>OntwikkelKompas</div>
          <div style={{fontSize:12.5,color:"rgba(255,255,255,.6)",marginTop:2,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Voor aanbieders</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:12,color:"rgba(255,255,255,.7)",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{SCHOOL.naam}</div>
        </div>
      </div>
      <div style={{border:`1px solid ${BD}`,borderTop:"none",borderRadius:"0 0 14px 14px",background:"#fff",minHeight:420}}>
        <GeenMatch reason={noMatchReason} onBack={handleBackFromNoMatch}/>
      </div>
    </div>
  );

  return(
    <div style={{fontFamily:"'Plus Jakarta Sans',system-ui,sans-serif",color:TX,maxWidth:680,margin:"0 auto"}}>
      <style>{GF}</style>
      <div style={{background:OL,padding:"16px 22px",borderRadius:"14px 14px 0 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:21,color:"#fff",fontWeight:700}}>OntwikkelKompas</div>
          <div style={{fontSize:12.5,color:"rgba(255,255,255,.6)",marginTop:2,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Voor aanbieders — bent u een match?</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:12,color:"rgba(255,255,255,.7)",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{SCHOOL.naam}</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,.45)",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{SCHOOL.plaats}</div>
        </div>
      </div>
      <StepBar step={step}/>
      <div style={{border:`1px solid ${BD}`,borderTop:"none",borderRadius:"0 0 14px 14px",background:"#fff",minHeight:420}}>
        {step===1&&<Step1 onNext={()=>setStep(2)}/>}
        {step===2&&<Step2 onNext={d=>{setMatchData(d);setStep(3);}} onBack={()=>setStep(1)} onNoMatch={handleNoMatch}/>}
        {step===3&&<Step3 matchData={matchData} onNext={()=>setStep(4)} onBack={()=>setStep(2)} onNoMatch={handleNoMatch}/>}
        {step===4&&<Step4 onBack={()=>setStep(3)}/>}
      </div>
    </div>
  );
}
