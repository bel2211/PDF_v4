System.register(["jimu-core"],(function(e,t){var o={};return{setters:[function(e){o.React=e.React,o.SessionManager=e.SessionManager,o.css=e.css,o.jsx=e.jsx}],execute:function(){e((()=>{var e={244:e=>{"use strict";e.exports=o}},t={};function a(o){var r=t[o];if(void 0!==r)return r.exports;var n=t[o]={exports:{}};return e[o](n,n.exports,a),n.exports}a.d=(e,t)=>{for(var o in t)a.o(t,o)&&!a.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},a.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),a.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},a.p="";var r={};return a.p=window.jimuConfig.baseUrl,(()=>{"use strict";a.r(r),a.d(r,{__set_webpack_public_path__:()=>E,default:()=>A});var e=a(244),t=function(e,t,o,a){return new(o||(o=Promise))((function(r,n){function i(e){try{l(a.next(e))}catch(e){n(e)}}function s(e){try{l(a.throw(e))}catch(e){n(e)}}function l(e){var t;e.done?r(e.value):(t=e.value,t instanceof o?t:new o((function(e){e(t)}))).then(i,s)}l((a=a.apply(e,t||[])).next())}))};const o="https://portalgis.gna.gob.ar/server/rest/services/carga_datos_dpto_proyecto/FeatureServer",n=0,i=new Set(["LAO","LEX","ART","DAF","LACTANCIA","GRAVIDEZ","AGREGADO_OTRA_UNIDAD","AGREGADO_A_LA_UNIDAD","REALIZO_SOLICITUD_POR_CAMBIO_DE_DESTINO","POSEE_TRAMITE_DE_RETIRO","CAUSAS_JUDICIALES","CASO_DE_GENERO","RESTRICCION_DE_ARMAMENTO","CASADO_CON_PERSONAL_DE_LA_PROPIA_FUERZA","EL CONYUGE_POSEE_LA_APTITUD_ESPECIALIDAD_EN_INTELIGENCIA","POSEE_OTRA_APTITUD_ESPECIAL","CASADO_CON_PERSONAL_DE_OTRA _FUERZA","FAMILIAR_CON_SITUACION_ESPECIAL","CURSO_DE_INTELIGENCIA"]),s=[{title:"Identificaci\xf3n Personal",fields:["GRADO","APELLIDO","NOMBRES","DNI","CE","GENERO","FECHA_DE_NACIMIENTO","LUGAR_DE NACIMIENTO","ESTADO_CIVIL","ESCALAFON"]},{title:"Situaci\xf3n Militar",fields:["CARGO","UNIDAD_DE_REVISTA","SITUACION_DE_REVISTA","ESPECIALIDAD","APTITUD","FECHA_DE_INCORPORACION_A_LA ESPECIALIDAD","DESTINOS","COMISION_AL_EXTERIOR"]},{title:"Capacitaci\xf3n",fields:["CURSO_DE_INTELIGENCIA","CURSOS_REALIZADOS"]},{title:"Contacto",fields:["DIRECCION_DE_RESIDENCIA","NRO_DE_POC","NRO_DE_CELULAR PARTICULAR","NRO_DE_CELULAR_ ALTERNATIVO_EMERGENCIA","CORREO_ELECTRONICO_INSTITUCIONAL","CORREO_ELECTRONICO_PARTICULAR"]},{title:"Situaci\xf3n Administrative",fields:["LAO","LEX","LICENCIA_ESPECIALES","POSEE_TRAMITE_DE_RETIRO","ART","DAF","LACTANCIA","GRAVIDEZ","AGREGADO_OTRA_UNIDAD","AGREGADO_A_LA_UNIDAD","REALIZO_SOLICITUD_POR_CAMBIO_DE_DESTINO"]},{title:"Informaci\xf3n Disciplinaria / Legal",fields:["CAUSAS_JUDICIALES","CASO_DE_GENERO","RESTRICCION_DE_ARMAMENTO","SANCIONES","INFORMACION_MILITAR_SANITARIA","INFORMACION_ADMINISTRATIVA","INFORMACION_DISCIPLINARIA"]},{title:"C\xf3nyuge e Hijos",fields:["CASADO_CON_PERSONAL_DE_LA_PROPIA_FUERZA","GRADO_DEL_CONYUGE","APELLIDO_Y_NOMBRE_DEL_CONYUGE","DNI_DEL_CONYUGE","UNIDAD_DE_REVISTA_DEL_CONYUGE","EL CONYUGE_POSEE_LA_APTITUD_ESPECIALIDAD_EN_INTELIGENCIA","POSEE_OTRA_APTITUD_ESPECIAL","CASADO_CON_PERSONAL_DE_OTRA _FUERZA","HIJOS","FAMILIAR_CON_SITUACION_ESPECIAL","FAMILIARES_A_CARGO","FAMILIARES QUE CONVIVEN"]}];function l(){const t=e.SessionManager.getInstance().getMainSession();return t?t.token:""}function d(e){return["si","s\xed","yes","1","true","s"].includes(String(null!=e?e:"").toLowerCase().trim())}function c(e){return null==e||""===String(e).trim()}function p(e){return t(this,void 0,void 0,(function*(){var a;const r=function(e){const t=e.FOTO_URL||e["FOTO URL"]||e.foto_url||"";if(t&&String(t).startsWith("http")){const e=l();return e?`${String(t)}?token=${e}`:String(t)}return null}(e);if(r)return r;const i=null!==(a=e.OBJECTID)&&void 0!==a?a:e.objectid;if(!i)return null;const s=(yield function(e){return t(this,void 0,void 0,(function*(){try{const t=l(),a=new URLSearchParams({f:"json"});t&&a.append("token",t);const r=`${o}/${n}/${e}/attachments?${a.toString()}`,i=yield fetch(r);return(yield i.json()).attachmentInfos||[]}catch(e){return[]}}))}(Number(i))).find((e=>{var t;return/\.(jpg|jpeg|png|gif|webp)/i.test(null!==(t=e.name)&&void 0!==t?t:"")}));return s?function(e,t){const a=l(),r=new URLSearchParams;a&&r.append("token",a);const i=r.toString();return`${o}/${n}/${e}/attachments/${t}${i?"?"+i:""}`}(Number(i),s.id):null}))}function x(e){return t(this,void 0,void 0,(function*(){var o,a,r,n;window.jspdf||(yield new Promise(((e,t)=>{const o=document.createElement("script");o.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",o.onload=()=>e(),o.onerror=t,document.head.appendChild(o)})));const{jsPDF:i}=window.jspdf,l=new i({orientation:"portrait",unit:"mm",format:"a4"}),d=210,c=297,x=15,f={bg:[255,255,255],headerBg:[243,245,240],olive:[60,82,53],oliveLight:[162,181,155],textDark:[30,35,45],textMuted:[100,110,120],border:[210,215,220],greenYes:[27,100,58],redNo:[165,42,42]},u=(...e)=>l.setFillColor(...e),v=(...e)=>l.setDrawColor(...e),h=(...e)=>l.setTextColor(...e);u(...f.bg),l.rect(0,0,d,c,"F"),u(...f.headerBg),l.rect(0,0,d,48,"F"),v(...f.olive),l.setLineWidth(.8),l.line(0,48,d,48),l.setLineWidth(.15),u(...f.olive),l.circle(27,24,10,"F"),h(...f.bg),l.setFont("helvetica","bold"),l.setFontSize(8),l.text("GNA",27,25.5,{align:"center"}),h(...f.olive),l.setFont("helvetica","bold"),l.setFontSize(15),l.text("REGISTRO DE PERSONAL",43,18),h(...f.textMuted),l.setFont("helvetica","bold"),l.setFontSize(7.5),l.text("SISTEMA DE GESTI\xd3N \u2013 DEPARTAMENTO PROYECTO",43,24);const A=167,E=yield p(e);if(E)try{const e=yield function(e){return t(this,void 0,void 0,(function*(){return new Promise(((t,o)=>{const a=new Image;a.crossOrigin="anonymous",a.onload=()=>{const e=document.createElement("canvas");e.width=a.naturalWidth,e.height=a.naturalHeight,e.getContext("2d").drawImage(a,0,0);try{t(e.toDataURL("image/jpeg",.85))}catch(e){o(e)}},a.onerror=o,a.src=e}))}))}(E);l.addImage(e,"JPEG",A,7,28,34),v(...f.olive),l.setLineWidth(.4),l.rect(A,7,28,34,"S")}catch(e){g(l,A,7,28,34,f)}else g(l,A,7,28,34,f);const b=String(null!==(o=e.GRADO)&&void 0!==o?o:""),I=[e.APELLIDO,e.NOMBRES].filter(Boolean).map((e=>String(e).toUpperCase())).join(", "),N=[e.CARGO,e.UNIDAD_DE_REVISTA].filter(Boolean).join(" \xb7 ");u(...f.olive),l.rect(43,28,Math.max(2.2*b.length+8,20),5,"F"),h(...f.bg),l.setFont("helvetica","bold"),l.setFontSize(7),l.text(b.toUpperCase(),47,31.5),h(...f.textDark),l.setFont("helvetica","bold"),l.setFontSize(13),l.text(I,43,39),h(...f.textMuted),l.setFont("helvetica","normal"),l.setFontSize(8),l.text(N,43,44);const O=new Date;h(...f.textMuted),l.setFontSize(6.5),l.text(`Emitido: ${O.toLocaleDateString("es-AR")} ${O.toLocaleTimeString("es-AR")}`,195,291,{align:"right"});let S=55;for(const t of s){S>275&&(l.addPage(),u(...f.bg),l.rect(0,0,d,c,"F"),S=x,h(...f.textMuted),l.setFontSize(6.5),l.text("GENDARMER\xcdA NACIONAL ARGENTINA \u2013 USO INTERNO",105,291,{align:"center"})),u(...f.headerBg),l.rect(x,S,180,6,"F"),v(...f.olive),l.setLineWidth(.4),l.line(x,S,x,S+6),l.line(x,S+6,195,S+6),l.setLineWidth(.15),h(...f.olive),l.setFont("helvetica","bold"),l.setFontSize(7.5),l.text(t.title.toUpperCase(),18,S+4.2),S+=8;const o=t.fields.filter(((e,t)=>t%2==0)),a=t.fields.filter(((e,t)=>t%2!=0)),r=Math.max(o.length,a.length);for(let t=0;t<r;t++){S>279&&(l.addPage(),u(...f.bg),l.rect(0,0,d,c,"F"),S=x);const r=8.5;t<o.length&&m(l,o[t],e[o[t]],15,S,88,r,f),t<a.length&&m(l,a[t],e[a[t]],107,S,88,r,f),S+=r+1}S+=3}v(...f.oliveLight),l.setLineWidth(.3),l.line(x,287,195,287),h(...f.textMuted),l.setFontSize(6.5),l.text("GENDARMER\xcdA NACIONAL ARGENTINA \u2013 USO INTERNO",105,291,{align:"center"});const _=String(null!==(a=e.APELLIDO)&&void 0!==a?a:"personal").replace(/\s+/g,"_"),R=null!==(n=null!==(r=e.DNI)&&void 0!==r?r:e.OBJECTID)&&void 0!==n?n:"GNA";l.save(`legajo_${_}_${R}.pdf`)}))}function g(e,t,o,a,r,n){e.setFillColor(...n.headerBg),e.rect(t,o,a,r,"F"),e.setDrawColor(...n.oliveLight),e.setLineWidth(.4),e.rect(t,o,a,r,"S"),e.setTextColor(...n.textMuted),e.setFontSize(12),e.text("SIN FOTO",t+a/2,o+r/2+2,{align:"center"})}function m(e,t,o,a,r,n,s,l){e.setFillColor(...l.bg),e.rect(a,r,n,s,"F"),e.setDrawColor(...l.border),e.rect(a,r,n,s,"S");const p=t.replace(/_/g," ").substring(0,34);let x;if(e.setTextColor(...l.textMuted),e.setFont("helvetica","normal"),e.setFontSize(5.5),e.text(p.toUpperCase(),a+2.5,r+3.2),i.has(t)){const t=d(o);e.setTextColor(...t?l.greenYes:l.textMuted),e.setFont("helvetica","bold"),x=t?"S\xcd":"NO"}else{const t=c(o);e.setTextColor(...t?l.textMuted:l.textDark),e.setFont("helvetica",t?"italic":"bold"),x=t?"\u2014":String(o).substring(0,52)}e.setFontSize(7.5),e.text(x,a+2.5,r+s-2)}const f=e.css`
  @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

  --bg-primary:    #0d1117;
  --bg-secondary:  #131b24;
  --bg-card:       #1a2332;
  --bg-hover:      #1f2d40;
  --border:        #243447;
  --border-accent: #2e4160;
  --gold:          #c8a96e;
  --gold-light:    #dfc08a;
  --gold-dark:     #9a7a48;
  --text-primary:  #e8edf2;
  --text-secondary:#8fa3b8;
  --text-muted:    #4a6070;

  * { box-sizing: border-box; margin: 0; padding: 0; }

  font-family: 'Rajdhani', sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg-primary); }
  ::-webkit-scrollbar-thumb { background: var(--border-accent); border-radius: 2px; }

  .hdr {
    background: linear-gradient(135deg, #0a0f16, #131b24);
    border-bottom: 2px solid var(--gold-dark);
    padding: 11px 16px;
    display: flex; align-items: center; gap: 12px;
    flex-shrink: 0;
    position: relative;
  }
  .hdr::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }
  .emblem {
    width: 38px; height: 38px; flex-shrink: 0;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    clip-path: polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Oswald', sans-serif; font-size: 9px; font-weight: 700;
    color: #0a0f16; letter-spacing: 0.5px;
  }
  .hdr-titles { flex: 1; min-width: 0; }
  .hdr-main {
    font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 600;
    letter-spacing: 2.5px; color: var(--gold); text-transform: uppercase;
  }
  .hdr-sub {
    font-size: 9px; color: var(--text-muted); letter-spacing: 1.5px;
    text-transform: uppercase; font-family: 'Share Tech Mono', monospace;
  }
  .hdr-count { text-align: right; font-family: 'Share Tech Mono', monospace; }
  .count-num { font-size: 20px; color: var(--gold); font-weight: 700; line-height: 1; }
  .count-lbl { font-size: 8px; color: var(--text-muted); letter-spacing: 1px; text-transform: uppercase; }

  .search-wrap {
    padding: 9px 14px;
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
  }
  .search-inner { position: relative; }
  .search-icon {
    position: absolute; left: 9px; top: 50%; transform: translateY(-50%);
    color: var(--text-muted); font-size: 14px; pointer-events: none;
  }
  .search-input {
    width: 100%;
    background: var(--bg-card);
    border: 1px solid var(--border-accent);
    color: var(--text-primary);
    padding: 7px 10px 7px 32px;
    font-family: 'Rajdhani', sans-serif; font-size: 13px;
    outline: none; transition: border-color .18s; letter-spacing: .4px;
  }
  .search-input:focus { border-color: var(--gold-dark); }
  .search-input::placeholder { color: var(--text-muted); }

  .list { flex: 1; overflow-y: auto; padding: 7px; }

  .spinner-wrap {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    height: 180px; gap: 10px; color: var(--text-muted);
    font-family: 'Share Tech Mono', monospace; font-size: 11px; letter-spacing: 1px;
  }
  .spinner {
    width: 28px; height: 28px;
    border: 2px solid var(--border); border-top-color: var(--gold);
    border-radius: 50%; animation: spin .8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .list-item {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-left: 3px solid var(--gold-dark);
    margin-bottom: 5px; padding: 9px 13px;
    cursor: pointer; transition: all .15s ease;
    position: relative;
  }
  .list-item:hover {
    background: var(--bg-hover);
    border-left-color: var(--gold);
    transform: translateX(2px);
  }
  .item-top { display: flex; align-items: center; gap: 9px; margin-bottom: 3px; }
  .item-grade {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    color: #0a0f16; font-family: 'Oswald', sans-serif;
    font-size: 9px; font-weight: 700;
    padding: 2px 7px; letter-spacing: 1px; text-transform: uppercase;
    white-space: nowrap; flex-shrink: 0;
  }
  .item-name {
    font-family: 'Oswald', sans-serif; font-size: 14px; font-weight: 500;
    color: var(--text-primary); letter-spacing: .4px; text-transform: uppercase;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .item-meta-row { display: flex; gap: 14px; flex-wrap: wrap; }
  .item-meta {
    font-family: 'Share Tech Mono', monospace; font-size: 9px;
    color: var(--text-muted); letter-spacing: .4px;
  }
  .item-meta span { color: var(--text-secondary); }

  .empty-state {
    text-align: center; padding: 36px 20px;
    color: var(--text-muted); font-family: 'Share Tech Mono', monospace;
    font-size: 11px; letter-spacing: 1px;
  }
  .empty-icon { font-size: 28px; margin-bottom: 8px; opacity: .3; }

  .overlay {
    position: fixed; inset: 0;
    background: rgba(5,10,18,.88);
    backdrop-filter: blur(5px);
    z-index: 9999;
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
    animation: fadeIn .18s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .modal {
    background: var(--bg-secondary);
    border: 1px solid var(--border-accent);
    border-top: 3px solid var(--gold);
    width: 100%; max-width: 840px; max-height: 88vh;
    display: flex; flex-direction: column;
    box-shadow: 0 24px 64px rgba(0,0,0,.75);
    position: relative;
    animation: slideUp .2s ease;
  }
  @keyframes slideUp { from { transform: translateY(12px); opacity: 0; } }

  .corner { position: absolute; width: 11px; height: 11px; }
  .corner-tl { top: 0; left: 0; border-top: 2px solid var(--gold); border-left: 2px solid var(--gold); }
  .corner-br { bottom: 0; right: 0; border-bottom: 2px solid var(--gold); border-right: 2px solid var(--gold); }

  .modal-hdr {
    background: linear-gradient(135deg, #0a0f16, #131b24);
    border-bottom: 1px solid var(--border-accent);
    padding: 14px 18px;
    display: flex; align-items: center; gap: 14px; flex-shrink: 0;
  }
  .photo-wrap {
    width: 68px; height: 68px; flex-shrink: 0;
    border: 2px solid var(--gold-dark);
    overflow: hidden; background: var(--bg-card);
    display: flex; align-items: center; justify-content: center;
  }
  .photo-img { width: 100%; height: 100%; object-fit: cover; }
  .photo-placeholder { font-size: 26px; color: var(--text-muted); }
  .modal-hdr-info { flex: 1; min-width: 0; }
  .modal-grade {
    display: inline-block;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    color: #0a0f16; font-family: 'Oswald', sans-serif;
    font-size: 10px; font-weight: 700;
    padding: 2px 9px; letter-spacing: 1.5px; text-transform: uppercase;
    margin-bottom: 3px;
  }
  .modal-name {
    font-family: 'Oswald', sans-serif; font-size: 20px; font-weight: 600;
    color: var(--text-primary); text-transform: uppercase; letter-spacing: .8px;
    line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .modal-unit {
    font-size: 11px; color: var(--text-muted);
    font-family: 'Share Tech Mono', monospace; letter-spacing: .8px; margin-top: 2px;
  }
  .modal-btns { display: flex; gap: 8px; flex-shrink: 0; flex-wrap: wrap; }

  .btn {
    font-family: 'Oswald', sans-serif; font-size: 11px; font-weight: 500;
    letter-spacing: 1.2px; text-transform: uppercase;
    padding: 7px 14px; border: none; cursor: pointer; transition: all .16s;
    white-space: nowrap;
  }
  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    color: #0a0f16;
  }
  .btn-gold:hover { opacity: .82; transform: translateY(-1px); }
  .btn-ghost {
    background: transparent; border: 1px solid var(--border-accent);
    color: var(--text-secondary);
  }
  .btn-ghost:hover { border-color: var(--gold-dark); color: var(--gold); }

  .modal-body { overflow-y: auto; flex: 1; padding: 14px 18px; }

  .section-title {
    font-family: 'Oswald', sans-serif; font-size: 10px; font-weight: 600;
    letter-spacing: 2.5px; text-transform: uppercase; color: var(--gold-dark);
    border-bottom: 1px solid var(--border);
    padding-bottom: 4px; margin: 14px 0 9px;
  }
  .section-title:first-child { margin-top: 0; }

  .fields-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 7px;
  }
  .field-item {
    background: var(--bg-card); border: 1px solid var(--border);
    padding: 6px 9px;
  }
  .field-label {
    font-family: 'Share Tech Mono', monospace; font-size: 8px;
    color: var(--text-muted); letter-spacing: .8px; text-transform: uppercase;
    margin-bottom: 2px;
  }
  .field-value { font-size: 12px; color: var(--text-primary); font-weight: 500; word-break: break-word; }
  .field-empty { font-size: 11px; color: var(--text-muted); font-style: italic; }
  .badge-yes {
    display: inline-block; background: #1a5e3a; color: #4ddd8a;
    font-size: 9px; padding: 1px 7px;
    font-family: 'Share Tech Mono', monospace; border: 1px solid #1a5e3a;
  }
  .badge-no {
    display: inline-block; background: #111a23; color: var(--text-muted);
    font-size: 9px; padding: 1px 7px;
    font-family: 'Share Tech Mono', monospace; border: 1px solid var(--border);
  }
`,u=({fieldKey:t,value:o})=>{const a=t.replace(/_/g," ");let r;return r=i.has(t)?d(o)?(0,e.jsx)("span",{className:"badge-yes"},"S\xcd"):(0,e.jsx)("span",{className:"badge-no"},"NO"):c(o)?(0,e.jsx)("span",{className:"field-empty"},"Sin datos"):(0,e.jsx)("span",{className:"field-value"},String(o)),(0,e.jsx)("div",{className:"field-item"},(0,e.jsx)("div",{className:"field-label"},a),r)},v=({photoUrl:t})=>{const[o,a]=e.React.useState(!1);return!t||o?(0,e.jsx)("div",{className:"photo-placeholder"},"\u{1f464}"):(0,e.jsx)("img",{className:"photo-img",src:t,alt:"Foto del personal",onError:()=>a(!0)})},h=({feature:o,onClose:a})=>{var r;const[n,i]=e.React.useState(null),[l,d]=e.React.useState(!1);e.React.useEffect((()=>{p(o).then(i)}),[o]);const c=String(null!==(r=o.GRADO)&&void 0!==r?r:"\u2014"),g=[o.APELLIDO,o.NOMBRES].filter(Boolean).map((e=>String(e).toUpperCase())).join(", ")||"\u2014",m=[o.CARGO,o.UNIDAD_DE_REVISTA].filter(Boolean).join(" \xb7 ")||"\u2014";return(0,e.jsx)("div",{className:"overlay",onClick:e=>{e.target.classList.contains("overlay")&&a()}},(0,e.jsx)("div",{className:"modal"},(0,e.jsx)("div",{className:"corner corner-tl"}),(0,e.jsx)("div",{className:"corner corner-br"}),(0,e.jsx)("div",{className:"modal-hdr"},(0,e.jsx)("div",{className:"photo-wrap"},(0,e.jsx)(v,{photoUrl:n})),(0,e.jsx)("div",{className:"modal-hdr-info"},(0,e.jsx)("div",{className:"modal-grade"},c),(0,e.jsx)("div",{className:"modal-name"},g),(0,e.jsx)("div",{className:"modal-unit"},m)),(0,e.jsx)("div",{className:"modal-btns"},(0,e.jsx)("button",{className:"btn btn-gold",onClick:()=>t(void 0,void 0,void 0,(function*(){d(!0);try{yield x(o)}finally{d(!1)}})),disabled:l},l?"\u231b Generando\u2026":"\u2b07 Descargar PDF"),(0,e.jsx)("button",{className:"btn btn-ghost",onClick:a},"\u2715 Cerrar"))),(0,e.jsx)("div",{className:"modal-body"},s.map((t=>(0,e.jsx)(e.React.Fragment,{key:t.title},(0,e.jsx)("div",{className:"section-title"},t.title),(0,e.jsx)("div",{className:"fields-grid"},t.fields.map((t=>(0,e.jsx)(u,{key:t,fieldKey:t,value:o[t]}))))))))))},A=a=>{const[r,i]=e.React.useState([]),[s,d]=e.React.useState([]),[c,p]=e.React.useState(!0),[x,g]=e.React.useState(null),[m,u]=e.React.useState(null),[v,A]=e.React.useState("");return e.React.useEffect((()=>{t(void 0,void 0,void 0,(function*(){var e,t;try{const t=l(),a=new URLSearchParams({where:"1=1",outFields:"*",f:"json"});t&&a.append("token",t);const r=`${o}/${n}/query?${a.toString()}`,s=yield fetch(r),c=yield s.json();if(c.error)throw new Error(c.error.message||"Error en la respuesta del servidor.");const p=(null!==(e=c.features)&&void 0!==e?e:[]).map((e=>{var t;return null!==(t=e.attributes)&&void 0!==t?t:{}}));i(p),d(p)}catch(e){g(null!==(t=e.message)&&void 0!==t?t:"Error desconocido")}finally{p(!1)}}))}),[]),e.React.useEffect((()=>{const e=v.toLowerCase().trim();d(e?r.filter((t=>["GRADO","APELLIDO","NOMBRES","DNI","CARGO","UNIDAD_DE_REVISTA","ESCALAFON","ESPECIALIDAD"].some((o=>{var a;return String(null!==(a=t[o])&&void 0!==a?a:"").toLowerCase().includes(e)})))):r)}),[v,r]),(0,e.jsx)("div",{css:f},(0,e.jsx)("div",{className:"hdr"},(0,e.jsx)("div",{className:"emblem"},"GNA"),(0,e.jsx)("div",{className:"hdr-titles"},(0,e.jsx)("div",{className:"hdr-main"},"Registro de Personal"),(0,e.jsx)("div",{className:"hdr-sub"},"Sistema de Gesti\xf3n \u2013 Dpto. Proyecto")),(0,e.jsx)("div",{className:"hdr-count"},(0,e.jsx)("div",{className:"count-num"},c?"\u2014":r.length),(0,e.jsx)("div",{className:"count-lbl"},"efectivos"))),(0,e.jsx)("div",{className:"search-wrap"},(0,e.jsx)("div",{className:"search-inner"},(0,e.jsx)("span",{className:"search-icon"},"\u2315"),(0,e.jsx)("input",{className:"search-input",type:"text",placeholder:"Buscar por apellido, nombre, grado, DNI, unidad\u2026",value:v,onChange:e=>A(e.target.value)}))),(0,e.jsx)("div",{className:"list"},c&&(0,e.jsx)("div",{className:"spinner-wrap"},(0,e.jsx)("div",{className:"spinner"}),(0,e.jsx)("div",null,"CARGANDO EFECTIVOS\u2026")),!c&&x&&(0,e.jsx)("div",{className:"empty-state"},(0,e.jsx)("div",{className:"empty-icon"},"\u26a0"),(0,e.jsx)("div",null,x)),!c&&!x&&0===s.length&&(0,e.jsx)("div",{className:"empty-state"},(0,e.jsx)("div",{className:"empty-icon"},"\u25c8"),(0,e.jsx)("div",null,"Sin resultados")),!c&&!x&&s.map(((t,o)=>{var a,r,n,i,s,l;const d=String(null!==(a=t.GRADO)&&void 0!==a?a:"\u2014"),c=String(null!==(r=t.APELLIDO)&&void 0!==r?r:"\u2014"),p=String(null!==(n=t.NOMBRES)&&void 0!==n?n:""),x=String(null!==(i=t.DNI)&&void 0!==i?i:""),g=String(null!==(s=t.CARGO)&&void 0!==s?s:""),m=String(null!==(l=t.UNIDAD_DE_REVISTA)&&void 0!==l?l:"");return(0,e.jsx)("div",{key:o,className:"list-item",onClick:()=>u(t)},(0,e.jsx)("div",{className:"item-top"},(0,e.jsx)("span",{className:"item-grade"},d),(0,e.jsx)("span",{className:"item-name"},c,p?`, ${p}`:"")),(0,e.jsx)("div",{className:"item-meta-row"},x&&(0,e.jsx)("span",{className:"item-meta"},"DNI: ",(0,e.jsx)("span",null,x)),g&&(0,e.jsx)("span",{className:"item-meta"},"CARGO: ",(0,e.jsx)("span",null,g)),m&&(0,e.jsx)("span",{className:"item-meta"},"UNIDAD_DE_REVISTA: ",(0,e.jsx)("span",null,m))))}))),m&&(0,e.jsx)(h,{feature:m,onClose:()=>u(null)}))};function E(e){a.p=e}})(),r})())}}}));