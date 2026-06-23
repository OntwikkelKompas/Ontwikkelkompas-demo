import React from "react";
import { useState, useRef } from "react";

const OL="#6B7C45",OL_D="#4a5730",OL_BG="#f4f3ee",OL_LT="#f0f2e8";
const SAND="#f9f7f2",BD="#ddd9ce",TX="#2c2b27",MU="#7a786f";
const TC=["t1","t2","t3","t4","t5","t6","t7","t8"];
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
const SAMEN_OPT=[
  {id:"s1",l:"Op structurele wijze terugkomt (minimaal 4 jaar)"},
  {id:"s2",l:"Ruimte biedt voor aanpassing aan onze schoolcontext"},
  {id:"s3",l:"Betrokkenheid van onze leerkrachten vergemakkelijkt"},
  {id:"s4",l:"Bijdraagt aan de basisvaardigheden (taal, lezen, rekenen)"},
  {id:"s5",l:"Weinig extra voorbereiding vraagt van het team"},
  {id:"s6",l:"Aantoonbaar effect heeft op leerresultaten"},
  {id:"s7",l:"Verweven kan worden in het bestaande curriculum"},
];

const GF=`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');`;

function Tag({item,onRemove,selected,onToggle}){
  const s=TAG_S[item.c]||TAG_S.t1;
  const isSel=selected===undefined?true:selected;
  const st={display:"inline-flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:24,fontSize:13.5,fontFamily:"inherit",border:`1.5px solid ${isSel?s.border:BD}`,background:isSel?s.bg:"#fff",color:isSel?s.color:MU,cursor:onRemove||onToggle?"pointer":"default",userSelect:"none",transition:"all .12s"};
  if(onToggle) return <button style={st} onClick={()=>onToggle(item.id)}>{isSel&&<span style={{fontSize:10}}>✓ </span>}{item.l}</button>;
  if(onRemove) return <span style={st}>{item.l}<span style={{opacity:.4,fontSize:16,lineHeight:1,marginLeft:2}} onClick={e=>{e.stopPropagation();onRemove(item.id)}}>×</span></span>;
  return <span style={st}>{item.l}</span>;
}

function SecHead({children}){
  return <div style={{background:OL,color:"#fff",fontWeight:600,fontSize:14.5,padding:"9px 16px",borderRadius:8,marginTop:26,marginBottom:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</div>;
}
function FL({children}){
  return <div style={{fontSize:14.5,fontWeight:600,color:TX,marginBottom:5,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{children}</div>;
}
function Hint({children}){
  return <p style={{fontSize:13,color:MU,marginBottom:8,lineHeight:1.55}}>{children}</p>;
}
function Btn({children,ghost,small,onClick,disabled}){
  const [sc,setSc]=useState(false);
  return <button onClick={onClick} disabled={disabled} onMouseDown={()=>setSc(true)} onMouseUp={()=>setSc(false)} onMouseLeave={()=>setSc(false)} style={{display:"inline-flex",alignItems:"center",gap:7,background:ghost?"transparent":OL,color:ghost?OL:"#fff",border:ghost?`1.5px solid ${BD}`:"none",borderRadius:9,padding:small?"6px 14px":"10px 22px",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:small?13.5:15,fontWeight:600,cursor:disabled?"not-allowed":"pointer",opacity:disabled?.45:1,transform:sc?"scale(.97)":"scale(1)",transition:"transform .1s"}}>{children}</button>;
}

function StepBar({step}){
  const steps=["Thema's","Schoolprofiel","Samenwerking","Aandachtsgebieden","Kompas"];
  return(
    <div style={{display:"flex",alignItems:"center",background:OL_BG,borderBottom:`1px solid ${BD}`,padding:"9px 18px"}}>
      {steps.map((s,i)=>{
        const n=i+1,done=step>n,active=step===n;
        return(
          <div key={n} style={{display:"flex",alignItems:"center",flex:i<4?1:"initial"}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:21,height:21,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10.5,fontWeight:700,background:active?OL:done?OL_BG:"#fff",border:`2px solid ${active||done?OL:BD}`,color:active?"#fff":done?OL:MU,flexShrink:0}}>{done?"✓":n}</div>
              <span style={{fontSize:11.5,color:active?OL_D:done?OL:MU,fontWeight:active?700:500,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{s}</span>
            </div>
            {i<4&&<div style={{flex:1,height:1,background:BD,margin:"0 6px"}}/>}
          </div>
        );
      })}
    </div>
  );
}

function Overlay({current,onClose,onApply}){
  const [sel,setSel]=useState(()=>{const m={};current.forEach(t=>m[t.id]=true);return m;});
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:"#fff",borderRadius:14,width:"100%",maxWidth:520,maxHeight:"80vh",overflow:"auto"}}>
        <div style={{background:OL,padding:"15px 20px",borderRadius:"14px 14px 0 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:"#fff",fontWeight:700,fontSize:16,fontFamily:"'Fraunces',serif"}}>Onderwijsthema's kiezen</span>
          <button onClick={onClose} style={{color:"rgba(255,255,255,.7)",background:"none",border:"none",fontSize:22,cursor:"pointer"}}>×</button>
        </div>
        <div style={{padding:"18px 20px"}}>
          <p style={{fontSize:13.5,color:MU,marginBottom:12,lineHeight:1.55}}>Selecteer alle thema's die passen bij jouw school.</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:18}}>
            {ALL_THEMES.map(t=><Tag key={t.id} item={t} selected={!!sel[t.id]} onToggle={id=>setSel(p=>({...p,[id]:!p[id]}))}/>)}
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",borderTop:`1px solid ${BD}`,paddingTop:14}}>
            <Btn ghost onClick={onClose}>Annuleren</Btn>
            <Btn onClick={()=>{onApply(ALL_THEMES.filter(t=>sel[t.id]));onClose();}}>Toepassen</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

const TA = (rows=3)=>({width:"100%",padding:"10px 12px",border:`1px solid ${BD}`,borderRadius:10,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:14.5,color:TX,background:SAND,lineHeight:1.6,resize:"vertical",minHeight:rows*28});
const TINPUT = {flex:1,padding:"7px 14px",border:`1px solid ${BD}`,borderRadius:24,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13.5,background:SAND,color:TX};

// STEP 1
function Step1({prefill,onNext}){
  const [themeMap,setThemeMap]=useState(()=>{const m={};ALL_THEMES.forEach(t=>m[t.id]=prefill?.themas?.some(x=>x.id===t.id)||false);return m;});
  const [customT,setCustomT]=useState(prefill?.customT||[]);
  const [nT,setNT]=useState("");
  const [file,setFile]=useState(null);
  const [drag,setDrag]=useState(false);
  const [loading,setLoading]=useState(false);
  const [loadMsg,setLoadMsg]=useState("");
  const [showPicker,setShowPicker]=useState(false);
  const fileRef=useRef();
  const cidx=useRef(0);
  const selThemes=ALL_THEMES.filter(t=>themeMap[t.id]);
  const tCount=selThemes.length+customT.length;

  const addCT=()=>{if(!nT.trim())return;cidx.current++;setCustomT(p=>[...p,{id:"ct"+cidx.current,l:nT.trim(),c:TC[cidx.current%TC.length]}]);setNT("");};

  const analyse=async()=>{
    if(!file)return;
    setLoading(true);
    const msgs=["Schoolplan lezen…","Thema's herkennen…","Visie ophalen…","Samenwerking analyseren…","Kompas samenstellen…"];
    let mi=0;setLoadMsg(msgs[0]);
    const iv=setInterval(()=>{mi=(mi+1)%msgs.length;setLoadMsg(msgs[mi]);},1300);
    try{
      const b64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(",")[1]);r.onerror=rej;r.readAsDataURL(file);});
      const isPdf=file.name.toLowerCase().endsWith(".pdf");
      const resp=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":process.env.REACT_APP_ANTHROPIC_KEY,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1400,messages:[{role:"user",content:[
        isPdf?{type:"document",source:{type:"base64",media_type:"application/pdf",data:b64}}:{type:"text",text:"(schoolplan niet-PDF)"},
        {type:"text",text:`Analyseer dit schoolplan. Geef ALLEEN geldige JSON terug, geen uitleg of backticks:\n{"naam":"","plaats":"","visie":"2-3 zinnen wij-vorm","themaIds":[],"extraIds":[],"samen":"1-2 zinnen","samenChecks":["s1"],"slot":"2-3 zinnen"}\nthemaIds kies uit: ${ALL_THEMES.map(t=>t.id+":"+t.l).join(", ")} — max 5\nextraIds kies uit: ${ALL_EXTRAS.map(e=>e.id+":"+e.l).join(", ")} — max 4\nsamenChecks kies uit: s1 t/m s7`}
      ]}]})});
      clearInterval(iv);
      const data=await resp.json();
      const raw=data.content.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
      let p;try{p=JSON.parse(raw);}catch(e){p={};}
      if(p.themaIds){const m={...themeMap};p.themaIds.forEach(id=>{if(m[id]!==undefined)m[id]=true;});setThemeMap(m);}
      onNext({themas:ALL_THEMES.filter(t=>(p.themaIds||[]).includes(t.id)),extras:ALL_EXTRAS.filter(e=>(p.extraIds||[]).includes(e.id)).map(e=>({...e,sub:""})),customT,naam:p.naam||"",plaats:p.plaats||"",visie:p.visie||"",samen:p.samen||"",samenChecks:p.samenChecks||["s1","s2","s3"],slot:p.slot||""});
    }catch(e){clearInterval(iv);goManual();}
    finally{setLoading(false);}
  };

  const goManual=()=>onNext({themas:[...selThemes,...customT],extras:[],customT:[],naam:"",plaats:"",visie:"",samen:"",samenChecks:["s1","s2","s3"],slot:""});

  if(loading) return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"4rem 0",gap:14}}>
      <div style={{width:40,height:40,borderRadius:"50%",border:`3px solid ${BD}`,borderTopColor:OL,animation:"spin .85s linear infinite"}}/>
      <p style={{fontSize:15,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{loadMsg}</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  return(
    <div style={{padding:"26px 26px"}}>
      <style>{GF}</style>
      {showPicker&&<Overlay current={[...selThemes,...customT]} onClose={()=>setShowPicker(false)} onApply={picked=>{const m={};ALL_THEMES.forEach(t=>m[t.id]=false);picked.forEach(t=>{m[t.id]=true;});setThemeMap(p=>({...p,...m}));}}/>}
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 1 van 5</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Thema's kiezen</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>Selecteer de thema's die bij jouw school passen. Upload je schoolplan en de AI vult de rest automatisch aan.</p>

      {/* Upload */}
      <div onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)}
        onDrop={e=>{e.preventDefault();setDrag(false);const f=e.dataTransfer.files[0];if(f)setFile(f);}}
        onClick={()=>fileRef.current.click()}
        style={{border:`2px dashed ${drag?OL:BD}`,borderRadius:12,padding:"22px 18px",textAlign:"center",cursor:"pointer",background:drag?OL_LT:SAND,transition:"all .2s",marginBottom:14}}>
        <input ref={fileRef} type="file" accept=".pdf,.docx" style={{display:"none"}} onChange={e=>{if(e.target.files[0])setFile(e.target.files[0]);}}/>
        <div style={{fontSize:28,marginBottom:8}}>📄</div>
        <div style={{fontSize:15,fontWeight:600,color:TX,marginBottom:3,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{file?file.name:"Sleep je schoolplan hierheen"}</div>
        <div style={{fontSize:13,color:MU}}>{file?"Klik om ander bestand te kiezen":"of klik om te kiezen · PDF of Word"}</div>
      </div>

      {/* Buttons direct under upload */}
      <div style={{display:"flex",gap:10,marginBottom:28,flexWrap:"wrap"}}>
        <Btn onClick={analyse} disabled={!file}>✨ Analyseer schoolplan</Btn>
        <Btn ghost onClick={goManual}>Zelf invullen →</Btn>
      </div>

      <SecHead>Onderwijsthema's {tCount>0&&<span style={{background:"rgba(255,255,255,.22)",borderRadius:12,padding:"1px 9px",fontSize:12.5}}>{tCount} gekozen</span>}</SecHead>
      <Hint>Selecteer 2–5 thema's die het beste bij jouw school passen.</Hint>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10,padding:"12px 14px",background:SAND,borderRadius:10,border:`1px solid ${BD}`,minHeight:48,alignItems:"center"}}>
        {tCount===0&&<span style={{fontSize:13.5,color:MU,fontStyle:"italic"}}>Nog geen thema's geselecteerd…</span>}
        {selThemes.map(t=><Tag key={t.id} item={t} onRemove={id=>setThemeMap(p=>({...p,[id]:false}))}/>)}
        {customT.map(t=><Tag key={t.id} item={t} onRemove={id=>setCustomT(p=>p.filter(x=>x.id!==id))}/>)}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:10}}><Btn small ghost onClick={()=>setShowPicker(true)}>＋ Kies uit de lijst</Btn></div>
      <div style={{display:"flex",gap:8}}>
        <input value={nT} onChange={e=>setNT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addCT()} placeholder="Of typ een eigen thema…" style={TINPUT}/>
        <Btn small ghost onClick={addCT}>+ Voeg toe</Btn>
      </div>
    </div>
  );
}

// STEP 2
function Step2({data,onNext,onBack}){
  const [naam,setNaam]=useState(data.naam||"");
  const [plaats,setPlaats]=useState(data.plaats||"");
  const [visie,setVisie]=useState(data.visie||"");
  const [themas,setThemas]=useState(data.themas||[]);
  const [showPicker,setShowPicker]=useState(false);
  const [nT,setNT]=useState("");
  const cidx=useRef(30);
  const addT=()=>{if(!nT.trim())return;cidx.current++;setThemas(p=>[...p,{id:"c"+cidx.current,l:nT.trim(),c:TC[cidx.current%TC.length]}]);setNT("");};
  return(
    <div style={{padding:"26px 26px"}}>
      <style>{GF}</style>
      {showPicker&&<Overlay current={themas} onClose={()=>setShowPicker(false)} onApply={picked=>{const custom=themas.filter(t=>!ALL_THEMES.find(x=>x.id===t.id));setThemas([...picked,...custom]);}}/>}
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 2 van 5</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Schoolprofiel</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>Vertel wie jullie zijn en waar jullie voor staan.</p>
      <SecHead>Over de school</SecHead>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:16}}>
        <div><FL>Naam van de school</FL><input value={naam} onChange={e=>setNaam(e.target.value)} placeholder="bijv. Basisschool De Harp" style={{...TA(1),resize:"none",height:44}}/></div>
        <div><FL>Plaats</FL><input value={plaats} onChange={e=>setPlaats(e.target.value)} placeholder="bijv. Rotterdam" style={{...TA(1),resize:"none",height:44}}/></div>
      </div>
      <FL>Schoolvisie</FL>
      <Hint>2–3 zinnen in wij-vorm. Waar geloof je in?</Hint>
      <textarea value={visie} onChange={e=>setVisie(e.target.value)} rows={4} style={TA(4)} placeholder="Wij geloven in… / Wij werken samen met…"/>
      <SecHead>Onderwijsthema's</SecHead>
      <Hint>Pas je selectie hier nog aan als dat nodig is.</Hint>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10,padding:"12px 14px",background:SAND,borderRadius:10,border:`1px solid ${BD}`,minHeight:48,alignItems:"center"}}>
        {themas.length===0&&<span style={{fontSize:13.5,color:MU,fontStyle:"italic"}}>Nog leeg…</span>}
        {themas.map(t=><Tag key={t.id} item={t} onRemove={id=>setThemas(p=>p.filter(x=>x.id!==id))}/>)}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:10}}><Btn small ghost onClick={()=>setShowPicker(true)}>＋ Kies uit de lijst</Btn></div>
      <div style={{display:"flex",gap:8}}>
        <input value={nT} onChange={e=>setNT(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addT()} placeholder="Eigen thema toevoegen…" style={TINPUT}/>
        <Btn small ghost onClick={addT}>+ Voeg toe</Btn>
      </div>
      <div style={{display:"flex",gap:10,marginTop:26,flexWrap:"wrap"}}>
        <Btn onClick={()=>onNext({naam,plaats,visie,themas})}>Verder: Samenwerking →</Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
      </div>
    </div>
  );
}

// STEP 3
function Step3({allData,onNext,onBack}){
  const init=()=>{const m={s1:true,s2:true,s3:true,s4:false,s5:false,s6:false,s7:true};(allData.samenChecks||[]).forEach(id=>{m[id]=true;});return m;};
  const [samen,setSamen]=useState(init);
  const [samenExtra,setSamenExtra]=useState(allData.samen||"");
  return(
    <div style={{padding:"26px 26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 3 van 5</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Samenwerking</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>Wat verwacht je van aanbieders? Dit helpt hen beoordelen of zij een goede match zijn.</p>
      <SecHead>Wij zoeken samenwerking die…</SecHead>
      <div style={{display:"flex",flexDirection:"column",gap:13,marginBottom:18}}>
        {SAMEN_OPT.map(o=>(
          <label key={o.id} style={{display:"flex",alignItems:"center",gap:11,cursor:"pointer",fontSize:14.5,color:TX,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
            <input type="checkbox" checked={samen[o.id]||false} onChange={e=>setSamen(p=>({...p,[o.id]:e.target.checked}))} style={{accentColor:OL,width:17,height:17,flexShrink:0,cursor:"pointer"}}/>
            {o.l}
          </label>
        ))}
      </div>
      <FL>Eigen aanvulling</FL>
      <Hint>Is er iets wat hierboven niet staat maar voor jullie school belangrijk is?</Hint>
      <textarea value={samenExtra} onChange={e=>setSamenExtra(e.target.value)} rows={3} style={TA(3)} placeholder="bijv. Aansluit bij onze pedagogische aanpak…"/>
      <div style={{display:"flex",gap:10,marginTop:26,flexWrap:"wrap"}}>
        <Btn onClick={()=>onNext({samen,samenExtra})}>Verder: Aandachtsgebieden →</Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
      </div>
    </div>
  );
}

// STEP 4
function Step4({allData,onNext,onBack}){
  const [extraMap,setExtraMap]=useState(()=>{const m={};ALL_EXTRAS.forEach(e=>m[e.id]=false);(allData.extras||[]).forEach(e=>{if(m[e.id]!==undefined)m[e.id]=true;});return m;});
  const [extras,setExtras]=useState(allData.extras||[]);
  const [slot,setSlot]=useState(allData.slot||"");
  const [nE,setNE]=useState("");
  const cidx=useRef(40);

  const toggleExtra=id=>{
    const next=!extraMap[id];
    setExtraMap(p=>({...p,[id]:next}));
    if(next){const found=ALL_EXTRAS.find(e=>e.id===id);if(found&&!extras.find(e=>e.id===id))setExtras(p=>[...p,{...found,sub:""}]);}
    else setExtras(p=>p.filter(e=>e.id!==id));
  };
  const addE=()=>{if(!nE.trim())return;cidx.current++;const item={id:"cx"+cidx.current,l:nE.trim(),c:TC[cidx.current%TC.length],sub:""};setExtras(p=>[...p,item]);setNE("");};

  return(
    <div style={{padding:"26px 26px"}}>
      <style>{GF}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 4 van 5</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:8,color:TX,lineHeight:1.2}}>Aandachtsgebieden</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:22}}>Welke bredere gebieden verdienen de komende vier jaar extra aandacht naast de kerndoelen?</p>

      <SecHead>Aandachtsgebieden komende 4 jaar</SecHead>
      <Hint>Selecteer wat past. Voeg daarna optioneel een toelichting toe.</Hint>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
        {ALL_EXTRAS.map(t=><Tag key={t.id} item={t} selected={extraMap[t.id]} onToggle={toggleExtra}/>)}
      </div>
      {extras.length>0&&(
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:12,padding:"12px 14px",background:SAND,borderRadius:10,border:`1px solid ${BD}`}}>
          {extras.map((e,i)=>(
            <div key={e.id} style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <Tag item={e} onRemove={id=>{setExtras(p=>p.filter(x=>x.id!==id));setExtraMap(p=>({...p,[id]:false}));}}/>
              <input value={e.sub||""} onChange={ev=>{const s=[...extras];s[i]={...s[i],sub:ev.target.value};setExtras(s);}} placeholder="Korte toelichting… (optioneel)"
                style={{flex:1,minWidth:150,padding:"6px 13px",border:`1px solid ${BD}`,borderRadius:24,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,background:"#fff",color:TX}}/>
            </div>
          ))}
        </div>
      )}
      <div style={{display:"flex",gap:8,marginBottom:4}}>
        <input value={nE} onChange={e=>setNE(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addE()} placeholder="Eigen aandachtsgebied toevoegen…" style={TINPUT}/>
        <Btn small ghost onClick={addE}>+ Voeg toe</Btn>
      </div>

      <SecHead>Tot slot vinden wij het belangrijk dat…</SecHead>
      <Hint>Wat wil je een aanbieder meegeven over samenwerken met jullie school?</Hint>
      <textarea value={slot} onChange={e=>setSlot(e.target.value)} rows={4} style={TA(4)} placeholder="…een aanbieder onze leerlingen serieus neemt als mede-eigenaar van hun leerproces…"/>

      <div style={{display:"flex",gap:10,marginTop:26,flexWrap:"wrap"}}>
        <Btn onClick={()=>onNext({extras,slot})}>🧭 Maak mijn Kompas</Btn>
        <Btn ghost onClick={onBack}>← Terug</Btn>
      </div>
    </div>
  );
}

// STEP 5
function Step5({profile,samen,gebieden,onBack}){
  const {naam,plaats,visie,themas}=profile;
  const {samen:samenMap,samenExtra}=samen;
  const {extras,slot}=gebieden;
  const slug=(naam||"onzeschool").toLowerCase().replace(/[^a-z0-9]/g,"");
  const url=`www.${slug}.nl/ok`;
  const checks=SAMEN_OPT.filter(o=>samenMap[o.id]).map(o=>o.l);
  if(samenExtra)checks.push(samenExtra);
  return(
    <div style={{padding:"26px 26px"}}>
      <style>{GF}{`@media print{body *{visibility:hidden}#kk,#kk *{visibility:visible}#kk{position:absolute;left:0;top:0;width:100%;border:none!important;border-radius:0!important}}`}</style>
      <div style={{fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:MU,marginBottom:6,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Stap 5 van 5</div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:25,fontWeight:700,marginBottom:4,color:TX}}>{naam||"Jouw school"}{plaats?` — ${plaats}`:""}</h2>
      <p style={{fontSize:14.5,color:MU,lineHeight:1.65,marginBottom:20}}>Je OntwikkelKompas is klaar. Deel het via je schoolwebsite of sla het op als PDF.</p>

      <div id="kk" style={{background:SAND,border:`1px solid ${BD}`,borderRadius:14,overflow:"hidden",marginBottom:20}}>
        <div style={{background:OL,padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:17,color:"#fff",fontWeight:700}}>OntwikkelKompas</div>
            <div style={{fontSize:11.5,color:"rgba(255,255,255,.55)",marginTop:2}}>{url}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:13.5,color:"#fff",fontWeight:600,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{naam||"Onze school"}</div>
            {plaats&&<div style={{fontSize:11.5,color:"rgba(255,255,255,.55)"}}>{plaats}</div>}
          </div>
        </div>
        <div style={{padding:"20px 22px 14px"}}>
          {visie&&<p style={{fontSize:14,lineHeight:1.75,marginBottom:14,color:TX,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{visie}</p>}
          {themas.length>0&&<>
            <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:4,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Belangrijke onderwijsthema's voor ons</p>
            <p style={{fontSize:12,color:MU,marginBottom:8}}>De thema's die wij belangrijk vinden zijn</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>{themas.map(t=><Tag key={t.id} item={t}/>)}</div>
          </>}
          {checks.length>0&&<>
            <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:4,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Wij zoeken naar duurzame invulling</p>
            <p style={{fontSize:12,color:MU,marginBottom:8}}>We zoeken partners waarvan het aanbod:</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
              {checks.map((txt,i)=>(
                <span key={i} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 13px",borderRadius:24,fontSize:12.5,border:`1px solid ${BD}`,background:"#fff",color:TX,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                  <span style={{width:15,height:15,borderRadius:"50%",background:OL,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:9,color:"#fff"}}>✓</span>
                  {txt}
                </span>
              ))}
            </div>
          </>}
          {extras.length>0&&<>
            <p style={{fontSize:12.5,fontWeight:700,color:TX,marginBottom:8,marginTop:12,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Extra aandacht komende 4 jaar</p>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:14}}>
              {extras.map(e=>(
                <div key={e.id} style={{display:"flex",alignItems:"flex-start",gap:12}}>
                  <Tag item={e}/>
                  {e.sub&&<span style={{fontSize:12.5,color:MU,paddingTop:6,lineHeight:1.45,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{e.sub}</span>}
                </div>
              ))}
            </div>
          </>}
          {slot&&(
            <div style={{borderTop:`1px solid ${BD}`,paddingTop:14,marginTop:10,fontSize:13.5,fontStyle:"italic",lineHeight:1.75,color:MU,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
              <strong style={{fontStyle:"normal",fontSize:12.5,fontWeight:700,color:TX,display:"block",marginBottom:4}}>Tot slot vinden wij het belangrijk dat…</strong>
              {slot}
            </div>
          )}
          <button style={{display:"block",textAlign:"right",width:"100%",padding:"10px 0 2px",fontSize:12.5,color:MU,cursor:"pointer",background:"none",border:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",textDecoration:"underline",marginTop:8}}>
            Bekijk of je een match bent als aanbieder →
          </button>
        </div>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <Btn onClick={()=>window.print()}>⬇ Opslaan als PDF</Btn>
        <Btn ghost onClick={onBack}>← Aanpassen</Btn>
      </div>
    </div>
  );
}

export default function App(){
  const [step,setStep]=useState(1);
  const [s1,setS1]=useState(null);
  const [s2,setS2]=useState(null);
  const [s3,setS3]=useState(null);
  const [s4,setS4]=useState(null);
  return(
    <div style={{fontFamily:"'Plus Jakarta Sans',system-ui,sans-serif",color:TX,maxWidth:680,margin:"0 auto"}}>
      <style>{GF}</style>
      <div style={{background:OL,padding:"16px 22px",borderRadius:"14px 14px 0 0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:21,color:"#fff",fontWeight:700,letterSpacing:".01em"}}>OntwikkelKompas</div>
          <div style={{fontSize:12.5,color:"rgba(255,255,255,.6)",marginTop:2,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>Schoolprofiel voor aanbieders</div>
        </div>
        <span style={{fontSize:28,opacity:.4}}>🧭</span>
      </div>
      <StepBar step={step}/>
      <div style={{border:`1px solid ${BD}`,borderTop:"none",borderRadius:"0 0 14px 14px",background:"#fff",minHeight:420}}>
        {step===1&&<Step1 prefill={s1} onNext={d=>{setS1(d);setStep(2);}}/>}
        {step===2&&<Step2 data={{...s1,...(s2||{})}} onBack={()=>setStep(1)} onNext={d=>{setS2(d);setStep(3);}}/>}
        {step===3&&<Step3 allData={{...s1,...(s2||{})}} onBack={()=>setStep(2)} onNext={d=>{setS3(d);setStep(4);}}/>}
        {step===4&&<Step4 allData={{...s1,...(s2||{}),...(s3||{})}} onBack={()=>setStep(3)} onNext={d=>{setS4(d);setStep(5);}}/>}
        {step===5&&s2&&s3&&s4&&<Step5 profile={{...s1,...s2}} samen={s3} gebieden={s4} onBack={()=>setStep(4)}/>}
      </div>
    </div>
  );
}
