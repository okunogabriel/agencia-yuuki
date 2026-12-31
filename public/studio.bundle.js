var $="https://wa.me/5511989594217";var M="yuuki_studio_saved_orders_v1",D={enviado:{label:"Recebido pela Yuuki",step:1,cls:"bg-sky-50 text-sky-700 border-sky-200"},em_edicao:{label:"Em edi\xE7\xE3o",step:2,cls:"bg-violet-50 text-violet-800 border-violet-200"},aguardando_pagamento:{label:"Edi\xE7\xE3o pronta \u2014 Aguardando Pix",step:3,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pagamento_em_analise:{label:"Comprovante em an\xE1lise",step:3,cls:"bg-amber-50 text-amber-800 border-amber-200"},liberado:{label:"Liberado em HD",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},cancelado:{label:"Cancelado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},J={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",vendas:"Vendas / Capta\xE7\xE3o de Clientes",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira / Cobertura",institucional:"Institucional / Apresenta\xE7\xE3o",anuncio:"Criativo p/ An\xFAncio (Ads)"},I={reels:"Reels / TikTok / Shorts (9:16)",youtube:"YouTube / Horizontal (16:9)",stories:"Stories (9:16)",ads:"An\xFAncio / Tr\xE1fego Pago"},O={dinamico:"Din\xE2mico c/ legendas",cinematografico:"Cinematogr\xE1fico",direto:"Direto ao ponto",trend:"Trend / Viral"},Q=["Escola / Col\xE9gio","Cursinho / Faculdade","Empresa / Neg\xF3cio","Professor / Criador","Outro"];function j(){return{organizationName:"",contactName:"",segment:"Escola / Col\xE9gio",whatsapp:"",email:"",rawExternalUrl:"",title:"",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"",musicPreference:"",desiredDate:"",urgency:"normal",captionsRequested:!0}}function z(){let e=Date.now();return{id:"demo-order",isDemo:!0,trackingCode:"YUK-2026DM",organizationName:"Sua Institui\xE7\xE3o ou Empresa",contactName:"Visitante Demonstra\xE7\xE3o",segment:"Escola / Col\xE9gio",title:"Reel Institucional \u2014 Exemplo de Entrega Liberada em HD",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"Exemplo real de como seu v\xEDdeo final aparece ap\xF3s a confirma\xE7\xE3o do pagamento no Pix, j\xE1 com download em alta qualidade, confirma\xE7\xE3o de recebimento e condi\xE7\xE3o especial para fechar contrato mensal.",captionsRequested:!0,musicPreference:"Trilha moderna e envolvente",desiredDate:"",urgency:"normal",rawSourceType:"upload",rawFileName:"video_bruto_exemplo.mp4",rawSizeBytes:124e5,rawUploadComplete:!0,rawDurationSec:42,hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"Yuuki_Edicao_Final_HD.mp4",finalSizeBytes:108e5,hasPreviewVideo:!0,adminNotes:"Edi\xE7\xE3o conclu\xEDda com cortes din\xE2micos, tratamento de cor, \xE1udio limpo e legendas no padr\xE3o Yuuki!",status:"liberado",priceCents:18e3,paymentStatus:"pago",paymentLink:"",pixTxId:"YUK2026DM",receiptNote:"Pix confirmado.",hasReceiptFile:!1,createdAtMs:e-3600*1e3*6,finalUploadedAtMs:e-3600*1e3,releasedAtMs:e-600*1e3,deliveryConfirmedAtMs:null,deliveryFeedback:""}}var t={tab:"new",publicConfig:{defaultPriceCents:18e3,expressPriceCents:26e3,maxDirectUploadMb:50,pixEnabled:!0,sandboxInstantPayEnabled:!0},sourceMode:"upload",draft:j(),selectedFile:null,detectedDuration:0,fileError:"",formError:"",invalidField:"",submitting:!1,lookupLoading:!1,lookupError:"",showLookupForm:!1,justSubmitted:!1,confirmingDelivery:!1,activeOrder:null,activeSessionToken:"",activeAccessKey:"",savedOrders:te(),mobileMenuOpen:!1};function n(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(e){return(Number(e||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function v(e){let o=Number(e||0);return o?o<1024?`${o} B`:o<1024*1024?`${(o/1024).toFixed(1)} KB`:`${(o/(1024*1024)).toFixed(1)} MB`:""}function R(e){let o=Math.max(0,Math.round(Number(e||0)));if(!o)return"";let s=Math.floor(o/60),a=o%60;return s>0?`${s}m ${String(a).padStart(2,"0")}s`:`${a}s`}function Z(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return"";let[o,s,a]=e.split("-");return`${a}/${s}/${o}`}function C(e){if(!e||!Number.isFinite(Number(e)))return"";try{return new Date(Number(e)).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}}function q(e){let o=String(e||"").trim();return o?(!/^https?:\/\//i.test(o)&&/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(o)&&(o=`https://${o}`),o):""}function X(e){let o=q(e);if(!o)return!1;try{let s=new URL(o);return s.protocol==="https:"||s.protocol==="http:"}catch{return!1}}function ee(e){let o=String(e||"").replace(/\D/g,"").slice(0,11);return o.length<=2?o:o.length<=6?`(${o.slice(0,2)}) ${o.slice(2)}`:o.length<=10?`(${o.slice(0,2)}) ${o.slice(2,6)}-${o.slice(6)}`:`(${o.slice(0,2)}) ${o.slice(2,7)}-${o.slice(7)}`}function te(){try{let e=localStorage.getItem(M),o=JSON.parse(e||"[]");return Array.isArray(o)?o.slice(0,12):[]}catch{return[]}}function U({id:e,trackingCode:o,accessKey:s,title:a,organizationName:i}){let r=[{id:e,trackingCode:o,accessKey:s||"",title:a,organizationName:i,savedAt:Date.now()},...t.savedOrders.filter(d=>d.trackingCode!==o)].slice(0,12);t.savedOrders=r;try{localStorage.setItem(M,JSON.stringify(r))}catch{}}function p(e,o="success"){let s=document.getElementById("toast-root");if(!s)return;let a=document.createElement("div"),i=o==="error"?"bg-red-50 text-red-800 border-red-200":o==="info"?"bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]":"bg-[#131316] text-white border-[#27272A]";a.className=`pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium transition-all ${i}`,a.textContent=e,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",setTimeout(()=>a.remove(),250)},4500)}function E(){let e=document.getElementById("modal-root");e&&(e.innerHTML=""),document.body.style.overflow=""}function _(){let e={};return t.activeSessionToken&&(e["x-studio-token"]=t.activeSessionToken),t.activeAccessKey&&(e["x-studio-key"]=t.activeAccessKey),e}async function f(e,o={}){let s=await fetch(e,{...o,headers:{"Content-Type":"application/json",..._(),...o.headers||{}}}),a=await s.json().catch(()=>({}));if(!s.ok)throw new Error(a.error||`Erro na requisi\xE7\xE3o (${s.status}).`);return a}async function T({orderId:e,kind:o,file:s,index:a,totalChunks:i}){let r=a*563200,d=Math.min(s.size,r+563200),l=await s.slice(r,d).arrayBuffer(),u=await fetch(`/api/studio/orders/${encodeURIComponent(e)}/chunk?kind=${encodeURIComponent(o)}&index=${a}&total=${i}`,{method:"POST",headers:{"Content-Type":"application/octet-stream",..._()},body:l}),b=await u.json().catch(()=>({}));if(!u.ok)throw new Error(b.error||`Erro ao enviar parte ${a+1}/${i}.`);return b}async function H({orderId:e,kind:o,file:s,onProgress:a}){let i=Math.max(1,Math.ceil(s.size/563200)),r=0,d=()=>{r+=1,a&&a(Math.round(r/i*100),r,i)};if(await T({orderId:e,kind:o,file:s,index:0,totalChunks:i}),d(),i>1){let l=1,u=Math.min(3,i-1),b=async()=>{for(;l<i;){let A=l;l+=1,await T({orderId:e,kind:o,file:s,index:A,totalChunks:i}),d()}};await Promise.all(Array.from({length:u},()=>b()))}return f(`/api/studio/orders/${encodeURIComponent(e)}/complete-upload`,{method:"POST",body:JSON.stringify({kind:o,fileName:s.name,mimeType:s.type||(o==="receipt"?"image/png":"video/mp4")})})}function oe(e){return new Promise(o=>{let s=!1,a="",i=d=>{if(!s){if(s=!0,a)try{URL.revokeObjectURL(a)}catch{}o(d)}},r=setTimeout(()=>i(0),2500);try{a=URL.createObjectURL(e);let d=document.createElement("video");d.preload="metadata",d.onloadedmetadata=()=>{clearTimeout(r);let l=Number.isFinite(d.duration)?Math.round(d.duration):0;i(l)},d.onerror=()=>{clearTimeout(r),i(0)},d.src=a}catch{clearTimeout(r),i(0)}})}async function S(e,o){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(e);else{let s=document.createElement("textarea");s.value=e,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}p(o)}catch{p("N\xE3o foi poss\xEDvel copiar automaticamente.","error")}}function re(){return`
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a href="/" class="flex items-center gap-2.5 shrink-0" aria-label="Yuuki \u2014 P\xE1gina inicial">
          <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-10 sm:h-11 w-auto object-contain" />
        </a>

        <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#475569]">
          <a href="/#servicos" class="hover:text-[#FF7314] transition-colors">Servi\xE7os</a>
          <a href="/#vitrine-reels" class="hover:text-[#FF7314] transition-colors">Vitrine de Reels</a>
          <a href="/#simulador" class="hover:text-[#FF7314] transition-colors">Simulador</a>
          <a href="/estudio" class="text-[#FF7314] font-extrabold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-[#FF7314] after:rounded-full">
            Est\xFAdio de Edi\xE7\xF5es
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <a href="/login"
             class="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors">
            \xC1rea do Cliente
          </a>
          <a href="${`${$}?text=${encodeURIComponent("Ol\xE1 Gabriel! Vim pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki e gostaria de tirar uma d\xFAvida.")}`}" target="_blank" rel="noopener noreferrer"
             class="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25">
            <span>WhatsApp</span>
          </a>
          <button type="button" id="btn-mobile-menu" aria-label="Menu"
            class="lg:hidden p-2 rounded-xl text-[#475569] hover:bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            \u2630
          </button>
        </div>
      </div>

      ${t.mobileMenuOpen?`<div class="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-2 text-sm font-semibold">
               <a href="/" class="block py-2 text-[#475569] hover:text-[#FF7314]">Site Principal</a>
               <a href="/#vitrine-reels" class="block py-2 text-[#475569] hover:text-[#FF7314]">Vitrine de Reels</a>
               <a href="/#simulador" class="block py-2 text-[#475569] hover:text-[#FF7314]">Simulador de Payback</a>
               <a href="/estudio" class="block py-2 text-[#FF7314] font-extrabold">Est\xFAdio de Edi\xE7\xF5es</a>
               <a href="/login" class="block py-2 text-[#0F172A] border-t border-[#E2E8F0] pt-3">\xC1rea do Cliente (Contratos Mensais) \u2192</a>
             </div>`:""}
    </header>
  `}function ae(){let e=k(t.publicConfig.defaultPriceCents),o=k(t.publicConfig.expressPriceCents);return`
    <section class="relative overflow-hidden bg-white border-b border-[#FFD7BA]/70">
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-56 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
      <img src="/logo-yuuki.png" alt="" aria-hidden="true"
           class="hidden md:block pointer-events-none select-none absolute -right-10 -bottom-10 w-64 opacity-[0.05] rotate-12" />

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div class="max-w-3xl space-y-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
              Est\xFAdio de Edi\xE7\xF5es Avulsas
            </span>
            <span class="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-semibold">
              Sem fidelidade &bull; Para escolas, institui\xE7\xF5es e empresas
            </span>
          </div>

          <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
            Suba seu v\xEDdeo bruto. N\xF3s editamos no padr\xE3o <span class="text-[#FF7314]">Yuuki</span> e voc\xEA paga s\xF3 na libera\xE7\xE3o.
          </h1>
          <p class="text-sm sm:text-base text-[#475569] leading-relaxed">
            Precisa de uma <strong>edi\xE7\xE3o avulsa (freelance)</strong> r\xE1pida e profissional para Reels, campanha ou v\xEDdeo institucional? Envie o arquivo com um mini-briefing, assista \xE0 pr\xE9via editada e libere o download final em HD via Pix.
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm">
            <span class="px-3.5 py-2 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#9A3412] font-bold">
              Edi\xE7\xE3o Padr\xE3o: <strong class="text-[#FF7314]">${n(e)}</strong>
            </span>
            <span class="px-3.5 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] font-bold">
              Urgente / Expressa: <strong class="text-[#0F172A]">${n(o)}</strong>
            </span>
            <span class="text-xs text-[#64748B]">J\xE1 \xE9 cliente mensal? <a href="/login" class="font-bold text-[#FF7314] hover:underline">Acesse a \xC1rea do Cliente \u2192</a></span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display font-extrabold flex items-center justify-center shrink-0">1</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Envie o v\xEDdeo + mini-briefing</h2>
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Suba direto aqui (at\xE9 ${n(String(t.publicConfig.maxDirectUploadMb||50))} MB) ou cole o link do Drive/WeTransfer e conte o objetivo.</p>
            </div>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display font-extrabold flex items-center justify-center shrink-0">2</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Editamos &amp; mandamos pr\xE9via</h2>
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Cortes din\xE2micos, tratamento, trilha e legendas no padr\xE3o de ag\xEAncia.</p>
            </div>
          </div>
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-white border border-emerald-200 text-emerald-700 font-display font-extrabold flex items-center justify-center shrink-0">3</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Pague no Pix e baixe em HD</h2>
              <p class="text-xs text-[#475569] mt-0.5 leading-relaxed">Confirmado o Pix, o arquivo final sem marca d'\xE1gua libera na hora para download.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function F(e){return t.invalidField===e?"border-red-500 ring-2 ring-red-200 bg-red-50/30":"border-[#E2E8F0] bg-[#F8FAFC]"}function se(){let e=k(t.publicConfig.defaultPriceCents),o=k(t.publicConfig.expressPriceCents),s=Number(t.publicConfig.maxDirectUploadMb||50),a=t.draft;return`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form id="form-studio-order" novalidate class="lg:col-span-8 bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-5 sm:p-8 space-y-6">
        <div class="pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">Enviar v\xEDdeo avulso para edi\xE7\xE3o</h2>
          <p class="text-xs sm:text-sm text-[#64748B] mt-1">Preencha seus dados, suba o material bruto e conte como deseja a edi\xE7\xE3o. Voc\xEA receber\xE1 na hora a confirma\xE7\xE3o de recebimento e seu c\xF3digo de acompanhamento.</p>
        </div>

        <div class="space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">1. Dados da institui\xE7\xE3o ou empresa</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label for="st-org" class="block text-xs font-bold text-[#0F172A] mb-1">Institui\xE7\xE3o / Empresa *</label>
              <input id="st-org" name="organizationName" type="text" maxlength="120" value="${n(a.organizationName)}" placeholder="Ex: Col\xE9gio Horizonte / Cl\xEDnica Vida"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("organizationName")}" />
            </div>
            <div>
              <label for="st-contact" class="block text-xs font-bold text-[#0F172A] mb-1">Seu Nome *</label>
              <input id="st-contact" name="contactName" type="text" maxlength="100" value="${n(a.contactName)}" placeholder="Ex: Mariana Silva"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("contactName")}" />
            </div>
            <div>
              <label for="st-segment" class="block text-xs font-bold text-[#0F172A] mb-1">Segmento</label>
              <select id="st-segment" name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none">
                ${Q.map(i=>`<option value="${n(i)}" ${a.segment===i?"selected":""}>${n(i)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-wa" class="block text-xs font-bold text-[#0F172A] mb-1">WhatsApp com DDD *</label>
              <input id="st-wa" name="whatsapp" type="tel" maxlength="30" value="${n(a.whatsapp)}" placeholder="(11) 99999-9999"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("whatsapp")}" />
            </div>
            <div class="sm:col-span-2">
              <label for="st-email" class="block text-xs font-bold text-[#0F172A] mb-1">E-mail para acompanhamento *</label>
              <input id="st-email" name="email" type="email" maxlength="160" value="${n(a.email)}" placeholder="contato@suaempresa.com.br"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("email")}" />
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-3.5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">2. Envie seu v\xEDdeo bruto</p>
          <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <button type="button" data-source-mode="upload"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${t.sourceMode==="upload"?"bg-[#FF7314] text-white shadow-xs":"text-[#475569] hover:text-[#FF7314]"}">
              \u2191 Subir arquivo (at\xE9 ${s} MB)
            </button>
            <button type="button" data-source-mode="link"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${t.sourceMode==="link"?"bg-[#FF7314] text-white shadow-xs":"text-[#475569] hover:text-[#FF7314]"}">
              \u{1F517} Link Drive / WeTransfer (4K+)
            </button>
          </div>

          <div id="studio-upload-box" class="${t.sourceMode==="upload"?"space-y-3":"hidden"}">
            <label id="studio-dropzone" class="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed ${t.invalidField==="video"||t.fileError?"border-red-400 bg-red-50/40":t.selectedFile?"border-emerald-400 bg-emerald-50/50":"border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE]"} transition-colors cursor-pointer text-center">
              <input id="input-studio-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
              <span class="w-11 h-11 rounded-2xl bg-white border ${t.selectedFile?"border-emerald-300 text-emerald-600":"border-[#FFD7BA] text-[#FF7314]"} flex items-center justify-center font-extrabold text-xl">${t.selectedFile?"\u2713":"\u2191"}</span>
              <div>
                <p class="text-sm font-bold text-[#0F172A]">
                  ${t.selectedFile?"Arquivo pronto para envio! Clique para trocar":"Clique para selecionar seu v\xEDdeo ou arraste aqui"}
                </p>
                <p class="text-xs text-[#64748B] mt-0.5">MP4, MOV ou WEBM at\xE9 ${s} MB (para v\xEDdeos maiores em 4K, use a aba Link)</p>
              </div>
              <p id="studio-file-meta" class="text-xs font-extrabold text-emerald-700 bg-white px-3 py-1.5 rounded-xl border border-emerald-200 ${t.selectedFile?"":"hidden"}">
                ${t.selectedFile?`\u2713 ${n(t.selectedFile.name)} (${v(t.selectedFile.size)}${t.detectedDuration?` \u2022 ${R(t.detectedDuration)}`:""})`:""}
              </p>
            </label>

            ${t.fileError?`<div role="alert" class="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm space-y-2.5">
                     <p class="font-bold">\u26A0\uFE0F ${n(t.fileError)}</p>
                     <button type="button" data-source-mode="link"
                       class="px-3.5 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer">
                       Trocar para Link Drive / WeTransfer (mantendo meus dados) \u2192
                     </button>
                   </div>`:""}
          </div>

          <div id="studio-link-box" class="${t.sourceMode==="link"?"space-y-1.5":"hidden"}">
            <label for="st-raw-url" class="block text-xs font-bold text-[#0F172A] mb-1">Link da pasta ou arquivo bruto (Google Drive, WeTransfer, Dropbox) *</label>
            <input id="st-raw-url" name="rawExternalUrl" type="text" value="${n(a.rawExternalUrl)}" placeholder="https://drive.google.com/..."
              class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("rawExternalUrl")}" />
            <p class="text-[11px] text-[#64748B]">Dica: no Google Drive, deixe o link como "Qualquer pessoa com o link pode visualizar".</p>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">3. Mini-briefing da edi\xE7\xE3o</p>
          <div>
            <label for="st-title" class="block text-xs font-bold text-[#0F172A] mb-1">T\xEDtulo do v\xEDdeo *</label>
            <input id="st-title" name="title" type="text" maxlength="140" value="${n(a.title)}" placeholder="Ex: Reel apresentando o novo espa\xE7o da escola"
              class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("title")}" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-obj" class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
              <select id="st-obj" name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(J).map(([i,r])=>`<option value="${i}" ${a.objective===i?"selected":""}>${r}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-fmt" class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
              <select id="st-fmt" name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(I).map(([i,r])=>`<option value="${i}" ${a.format===i?"selected":""}>${r}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-style" class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edi\xE7\xE3o</label>
              <select id="st-style" name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(O).map(([i,r])=>`<option value="${i}" ${a.editStyle===i?"selected":""}>${r}</option>`).join("")}
              </select>
            </div>
          </div>

          <div>
            <label for="st-notes" class="block text-xs font-bold text-[#0F172A] mb-1">Sobre o que \xE9 o v\xEDdeo e o que voc\xEA quer na edi\xE7\xE3o? *</label>
            <textarea id="st-notes" name="briefingNotes" rows="3" maxlength="1500"
              placeholder="Ex: Quero cortes din\xE2micos tirando pausas, legenda chamativa com as cores da minha marca e chamada final convidando para o WhatsApp."
              class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("briefingNotes")}">${n(a.briefingNotes)}</textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-music" class="block text-xs font-bold text-[#0F172A] mb-1">M\xFAsica / Refer\xEAncia</label>
              <input id="st-music" name="musicPreference" type="text" maxlength="160" value="${n(a.musicPreference)}" placeholder="Opcional"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-date" class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
              <input id="st-date" name="desiredDate" type="date" value="${n(a.desiredDate)}"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-urg" class="block text-xs font-bold text-[#0F172A] mb-1">Prioridade</label>
              <select id="st-urg" name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                <option value="normal" ${a.urgency==="normal"?"selected":""}>Padr\xE3o (${n(e)})</option>
                <option value="alta" ${a.urgency==="alta"?"selected":""}>Alta prioridade (${n(e)})</option>
                <option value="urgente" ${a.urgency==="urgente"?"selected":""}>Urgente / Expressa (${n(o)})</option>
              </select>
            </div>
          </div>

          <label class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <input name="captionsRequested" type="checkbox" ${a.captionsRequested?"checked":""} class="w-4 h-4 accent-[#FF7314]" />
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Incluir legendas din\xE2micas na edi\xE7\xE3o</span>
          </label>
        </div>

        ${t.formError?`<div id="studio-form-error" role="alert" class="p-4 rounded-2xl bg-red-50 border-2 border-red-300 text-red-800 text-xs sm:text-sm font-bold flex items-start gap-2.5">
                 <span class="text-base leading-none shrink-0">\u26A0\uFE0F</span>
                 <span>${n(t.formError)}</span>
               </div>`:""}

        <div id="studio-progress-box" class="hidden p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
            <span id="studio-progress-label">Enviando seu v\xEDdeo...</span>
            <span id="studio-progress-pct">0%</span>
          </div>
          <div class="h-2.5 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
            <div id="studio-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
          </div>
        </div>

        <button id="btn-submit-studio" type="submit" ${t.submitting?"disabled":""}
          class="btn-shine w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 cursor-pointer flex items-center justify-center gap-2">
          <span>${t.submitting?"Enviando seu v\xEDdeo...":"Enviar V\xEDdeo para o Est\xFAdio Yuuki \u2192"}</span>
        </button>
      </form>

      <aside class="lg:col-span-4 space-y-5">
        <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
          <h3 class="font-display text-base font-extrabold text-[#0F172A]">O que est\xE1 incluso na edi\xE7\xE3o avulsa</h3>
          <ul class="space-y-2.5 text-xs sm:text-sm text-[#475569]">
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">\u2713</span><span>Cortes din\xE2micos e ritmo pensado para reten\xE7\xE3o</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">\u2713</span><span>Legendas din\xE2micas e corre\xE7\xE3o de cor e \xE1udio</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">\u2713</span><span>Trilha sonora + elementos visuais alinhados \xE0 sua marca</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">\u2713</span><span>Pr\xE9via para voc\xEA conferir antes de liberar o download final</span></li>
          </ul>
          <div class="pt-3 border-t border-[#E2E8F0]">
            <button type="button" data-action="open-demo-delivery"
              class="w-full py-2.5 px-3.5 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-bold transition-colors cursor-pointer">
              Ver exemplo de tela de entrega liberada \u2192
            </button>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF5EE] via-white to-[#FFF5EE] border border-[#FFD7BA] p-5 sm:p-6 space-y-3">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
            Precisa de v\xEDdeos todo m\xEAs?
          </span>
          <h3 class="font-display text-lg font-extrabold text-[#0F172A] leading-snug">
            Temos planos mensais com valor reduzido por v\xEDdeo
          </h3>
          <p class="text-xs text-[#475569] leading-relaxed">
            Escolas e empresas com contrato mensal t\xEAm pacote fechado de Reels, calend\xE1rio editorial, Portal Exclusivo e prioridade na entrega.
          </p>
          <a href="${$}?text=${encodeURIComponent("Ol\xE1 Gabriel! Vim pelo Est\xFAdio de Edi\xE7\xF5es e gostaria de saber sobre os planos mensais da Yuuki.")}"
             target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold">
            Consultar contrato mensal no WhatsApp \u2192
          </a>
        </div>
      </aside>
    </div>
  `}function N(e=!1){return`
    <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="font-display ${e?"text-base sm:text-lg":"text-lg sm:text-xl"} font-extrabold text-[#0F172A]">
            ${e?"Consultar outro pedido pelo c\xF3digo":"Acompanhar pedido, pagar Pix ou baixar v\xEDdeo em HD"}
          </h2>
          <p class="text-xs sm:text-sm text-[#64748B]">Informe o c\xF3digo recebido no envio + seu e-mail ou os 4 \xFAltimos d\xEDgitos do WhatsApp.</p>
        </div>
        ${e?'<button type="button" id="btn-toggle-lookup" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] cursor-pointer shrink-0">Fechar</button>':`<button type="button" data-action="open-demo-delivery"
                 class="px-3.5 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] hover:bg-[#FF7314] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0">
                 Ver exemplo de entrega + contrato
               </button>`}
      </div>

      ${t.lookupError?`<div role="alert" class="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">${n(t.lookupError)}</div>`:""}

      <form id="form-studio-lookup" class="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div class="sm:col-span-4">
          <label for="lk-code" class="block text-[11px] font-bold text-[#0F172A] mb-1">C\xF3digo do Pedido *</label>
          <input id="lk-code" name="trackingCode" type="text" required placeholder="Ex: YUK-4821AB"
            class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm uppercase font-mono focus:bg-white focus:border-[#FF7314] focus:outline-none" />
        </div>
        <div class="sm:col-span-5">
          <label for="lk-verify" class="block text-[11px] font-bold text-[#0F172A] mb-1">E-mail ou 4 \xFAltimos d\xEDgitos do WhatsApp *</label>
          <input id="lk-verify" name="contactVerify" type="text" required placeholder="Ex: 4217 ou contato@escola.com.br"
            class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
        </div>
        <div class="sm:col-span-3 flex items-end">
          <button type="submit" ${t.lookupLoading?"disabled":""}
            class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-bold shadow-sm cursor-pointer">
            ${t.lookupLoading?"Buscando...":"Abrir Pedido"}
          </button>
        </div>
      </form>

      ${t.savedOrders.length>0?`<div class="pt-3 border-t border-[#E2E8F0] space-y-2">
               <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Seus pedidos recentes neste navegador</p>
               <div class="flex flex-wrap gap-2">
                 ${t.savedOrders.map(o=>`
                       <button type="button" data-open-saved="${n(o.trackingCode)}"
                         class="px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${t.activeOrder?.trackingCode===o.trackingCode?"bg-[#FF7314] text-white border-[#FF7314]":"bg-[#FFF5EE] text-[#9A3412] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white"}">
                         <span class="font-mono">${n(o.trackingCode)}</span> &bull; ${n(o.title)}
                       </button>
                     `).join("")}
               </div>
             </div>`:""}
    </div>
  `}function ie(){return t.activeOrder?`
    <div class="space-y-6">
      ${ce(t.activeOrder)}

      ${t.showLookupForm?N(!0):`<div class="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
               <div class="flex flex-wrap items-center gap-2">
                 <span class="text-xs font-semibold text-[#64748B]">Quer consultar outro pedido ou enviar um novo v\xEDdeo?</span>
                 ${t.savedOrders.length>1?t.savedOrders.filter(e=>e.trackingCode!==t.activeOrder?.trackingCode).slice(0,3).map(e=>`
                             <button type="button" data-open-saved="${n(e.trackingCode)}"
                               class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] text-[11px] font-bold hover:bg-[#FF7314] hover:text-white cursor-pointer">
                               <span class="font-mono">${n(e.trackingCode)}</span>
                             </button>
                           `).join(""):""}
               </div>
               <div class="flex items-center gap-2">
                 <button type="button" id="btn-toggle-lookup" class="px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] text-xs font-bold text-[#0F172A] hover:text-[#FF7314] cursor-pointer">
                   Buscar outro c\xF3digo
                 </button>
                 <button type="button" data-studio-tab="new" class="px-3.5 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#C2410C] hover:bg-[#FF7314] hover:text-white cursor-pointer">
                   + Enviar outro v\xEDdeo
                 </button>
               </div>
             </div>`}
    </div>
  `:`<div class="space-y-6">${N(!1)}</div>`}function ne(e){let o=(D[e]||D.enviado).step;return`
    <div class="grid grid-cols-4 gap-2">
      ${["1. Recebido","2. Em edi\xE7\xE3o","3. Pr\xE9via & Pix","4. Liberado em HD"].map((a,i)=>{let r=o>=i+1,d=o===i+1;return`
            <div class="space-y-1.5">
              <div class="h-2 rounded-full ${r?i===3?"bg-emerald-500":"bg-[#FF7314]":"bg-[#E2E8F0]"}"></div>
              <p class="text-[10px] sm:text-xs font-bold leading-tight ${d?"text-[#0F172A]":r?"text-[#64748B]":"text-[#94A3B8]"}">${a}</p>
            </div>
          `}).join("")}
    </div>
  `}function de(e){let o=`${$}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de receber a edi\xE7\xE3o do v\xEDdeo "${e.title}" (${e.trackingCode}) pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki, curti muito o resultado e quero conhecer os planos de contrato mensal para ${e.organizationName}!`)}`;return`
    <section id="studio-contract-cta" class="relative overflow-hidden rounded-3xl bg-white border-2 border-[#FF7314] shadow-xl shadow-orange-950/10 p-6 sm:p-8 space-y-6">
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-[#FFF5EE] blur-2xl opacity-90 pointer-events-none"></div>
      <img src="/logo-yuuki.png" alt="" aria-hidden="true"
           class="hidden md:block pointer-events-none select-none absolute right-6 top-6 w-32 opacity-[0.07] rotate-6" />

      <div class="relative z-10 max-w-3xl space-y-2.5">
        <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold uppercase tracking-wider">
          <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
          Condi\xE7\xE3o Especial P\xF3s-Entrega
        </span>
        <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
          Curtiu o resultado deste v\xEDdeo? Feche um <span class="text-[#FF7314]">contrato mensal</span> e pague menos por edi\xE7\xE3o!
        </h3>
        <p class="text-sm sm:text-base text-[#475569] leading-relaxed">
          Em vez de contratar edi\xE7\xF5es avulsas toda vez que precisar postar, <strong>${n(e.organizationName)}</strong> pode ter um plano mensal com a Yuuki \u2014 com produ\xE7\xE3o recorrente de Reels, calend\xE1rio editorial organizado e seu pr\xF3prio acesso \xE0 <strong>\xC1rea do Cliente</strong>.
        </p>
      </div>

      <div class="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">Edi\xE7\xE3o Avulsa (Freelance)</p>
          <ul class="space-y-1.5 text-xs sm:text-sm text-[#64748B]">
            <li>\u2022 Pagamento individual por cada v\xEDdeo editado</li>
            <li>\u2022 Sem planejamento mensal de pautas e calend\xE1rio</li>
            <li>\u2022 Fila padr\xE3o por ordem de envio</li>
          </ul>
        </div>
        <div class="p-4 sm:p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">Contrato Mensal Yuuki</p>
            <span class="px-2 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold">Mais vantajoso</span>
          </div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-[#0F172A] font-medium">
            <li><strong class="text-[#FF7314]">\u2713</strong> Custo muito menor por v\xEDdeo editado no pacote mensal</li>
            <li><strong class="text-[#FF7314]">\u2713</strong> Acesso ao Portal Exclusivo (Calend\xE1rio + Briefings + Ideias)</li>
            <li><strong class="text-[#FF7314]">\u2713</strong> Prioridade na edi\xE7\xE3o, estrat\xE9gia cont\xEDnua e capta\xE7\xE3o 4K (SP/GRU)</li>
          </ul>
        </div>
      </div>

      <div class="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a href="${o}" target="_blank" rel="noopener noreferrer"
           class="btn-shine inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] text-white font-display font-extrabold text-sm sm:text-base shadow-lg shadow-[#FF7314]/30 transition-all">
          <span>Quero fechar um contrato mensal com a Yuuki \u2192</span>
        </a>
        <a href="/#simulador"
           class="inline-flex items-center justify-center px-5 py-4 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-[#0F172A] hover:text-[#FF7314] font-bold text-sm transition-colors">
          Simular retorno do plano mensal
        </a>
      </div>
    </section>
  `}function le(e,o){let s=C(e.createdAtMs||Date.now()),a=e.rawSourceType==="link"?"Link externo (Drive / WeTransfer) recebido":`${e.rawFileName||"video-bruto.mp4"}${e.rawSizeBytes?` (${v(e.rawSizeBytes)})`:""}`,i=`${$}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de enviar o v\xEDdeo "${e.title}" pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki. C\xF3digo do pedido: ${e.trackingCode}.`)}`;return`
    <section id="studio-upload-confirmed" role="status" class="relative overflow-hidden rounded-3xl bg-emerald-600 text-white shadow-xl shadow-emerald-900/15 p-6 sm:p-8 space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-2xl bg-white text-emerald-600 flex items-center justify-center text-2xl font-extrabold shrink-0 shadow-sm">\u2713</div>
          <div class="space-y-1">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold uppercase tracking-wider">
              Confirma\xE7\xE3o de Recebimento
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              V\xEDdeo entregue com sucesso ao Est\xFAdio Yuuki!
            </h2>
            <p class="text-xs sm:text-sm text-emerald-50">
              Recebido em <strong>${n(s)}</strong> \u2014 seu pedido j\xE1 aparece em tempo real no painel da equipe Yuuki para iniciarmos a edi\xE7\xE3o.
            </p>
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-white/15 border border-white/25 text-center md:text-right shrink-0">
          <p class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-100">Protocolo do Pedido</p>
          <p class="font-mono text-2xl font-extrabold tracking-wider">${n(e.trackingCode)}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/10 border border-white/20 rounded-2xl p-4 text-xs sm:text-sm">
        <div>
          <p class="text-emerald-100 text-[11px] font-bold uppercase tracking-wider">Material recebido</p>
          <p class="font-bold break-all mt-0.5">\u2713 ${n(a)}</p>
        </div>
        <div>
          <p class="text-emerald-100 text-[11px] font-bold uppercase tracking-wider">Institui\xE7\xE3o / T\xEDtulo</p>
          <p class="font-bold mt-0.5">${n(e.organizationName)} \u2014 ${n(e.title)}</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <button type="button" data-copy-code="${n(e.trackingCode)}"
          class="px-4 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs sm:text-sm font-extrabold cursor-pointer shadow-sm">
          \u{1F4CB} Copiar c\xF3digo (${n(e.trackingCode)})
        </button>
        <button type="button" id="btn-copy-confirm-link" data-link="${n(o)}"
          class="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 border border-white/25 text-white text-xs sm:text-sm font-bold cursor-pointer">
          \u{1F517} Copiar link de acompanhamento
        </button>
        <a href="${i}" target="_blank" rel="noopener noreferrer"
          class="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
          Avisar o Gabriel no WhatsApp \u2192
        </a>
      </div>
    </section>
  `}function ce(e){let o=D[e.status]||D.enviado,s=e.status==="liberado"&&(e.paymentStatus==="pago"||e.paymentStatus==="isento"),a=k(e.priceCents),i=t.activeAccessKey?`${window.location.origin}/estudio?codigo=${encodeURIComponent(e.trackingCode)}&chave=${encodeURIComponent(t.activeAccessKey)}`:`${window.location.origin}/estudio?codigo=${encodeURIComponent(e.trackingCode)}`,r=C(e.createdAtMs),d=C(e.releasedAtMs),l=C(e.deliveryConfirmedAtMs);return`
    <div class="space-y-6">
      ${t.justSubmitted&&!e.isDemo?le(e,i):""}

      ${e.isDemo?`<div class="p-4 rounded-2xl bg-[#131316] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
               <div class="flex items-center gap-2">
                 <span class="w-2 h-2 rounded-full bg-[#FF7314] shrink-0"></span>
                 <span><strong>Modo Demonstra\xE7\xE3o:</strong> veja abaixo a confirma\xE7\xE3o de entrega em HD, o bot\xE3o de confirmar recebimento e o CTA de contrato mensal.</span>
               </div>
               <button type="button" data-studio-tab="new" class="px-3.5 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-bold cursor-pointer shrink-0">
                 Enviar um v\xEDdeo real \u2192
               </button>
             </div>`:""}

      <article class="bg-white rounded-3xl border ${s?"border-emerald-300":"border-[#FFD7BA]"} shadow-sm p-5 sm:p-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-2 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-mono font-extrabold">${n(e.trackingCode)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold border ${o.cls}">${o.label}</span>
              <span class="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#475569]">${n(I[e.format]||e.format)}</span>
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug break-words">${n(e.title)}</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">
              <strong>${n(e.organizationName)}</strong> &bull; Respons\xE1vel: ${n(e.contactName)}
              ${r?` &bull; Enviado em <strong>${n(r)}</strong>`:""}
              ${e.desiredDate?` &bull; Prazo: <strong>${n(Z(e.desiredDate))}</strong>`:""}
            </p>
          </div>

          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div class="p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-right">
              <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Investimento</p>
              <p class="font-display text-xl font-extrabold text-[#FF7314]">${n(a)}</p>
            </div>
            ${e.isDemo?"":`<div class="flex items-center gap-1.5">
                     <button type="button" id="btn-refresh-order" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">\u21BB Atualizar</button>
                     <button type="button" id="btn-copy-order-link" data-link="${n(i)}" class="px-3 py-1.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#C2410C] hover:bg-[#FF7314] hover:text-white cursor-pointer">Copiar link</button>
                   </div>`}
          </div>
        </div>

        ${ne(e.status)}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-6 space-y-3">
            <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">\u2713 Material bruto entregue \xE0 Yuuki</p>
                <p class="text-xs font-bold text-emerald-950 mt-0.5 break-all">
                  ${e.rawSourceType==="link"?"Link externo recebido e vinculado ao pedido":`${n(e.rawFileName||"video-bruto.mp4")}${e.rawSizeBytes?` \u2022 ${v(e.rawSizeBytes)}`:""}`}
                </p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shrink-0">Recebido</span>
            </div>

            <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing enviado</p>
              <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${n(e.briefingNotes)}</p>
              <p class="text-[11px] text-[#64748B] pt-1">
                Estilo: <strong>${n(O[e.editStyle]||e.editStyle)}</strong>
                ${e.captionsRequested?" \u2022 Com legendas":""}
                ${e.musicPreference?` \u2022 M\xFAsica/Ref: ${n(e.musicPreference)}`:""}
              </p>
            </div>

            ${e.adminNotes?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                     <span class="font-extrabold text-[#C2410C]">Mensagem da Yuuki:</span> ${n(e.adminNotes)}
                   </div>`:""}
          </div>

          <div class="lg:col-span-6">
            ${s?`<div class="h-full p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-4">
                     <div class="space-y-1.5">
                       <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">\u2713 V\xEDdeo Entregue \u2014 Liberado em HD</span>
                       <h3 class="font-display text-lg font-extrabold text-emerald-950">Seu v\xEDdeo final editado est\xE1 pronto!</h3>
                       <p class="text-xs sm:text-sm text-emerald-900">
                         Assista abaixo ou baixe o arquivo final em alta qualidade sem marca d'\xE1gua.${d?` Liberado em <strong>${n(d)}</strong>.`:""}
                       </p>
                       ${e.finalFileName?`<p class="text-xs font-bold text-emerald-950 pt-1 break-all">${n(e.finalFileName)}${e.finalSizeBytes?` \u2022 ${v(e.finalSizeBytes)}`:""}</p>`:""}
                     </div>

                     <div class="space-y-2">
                       ${e.isDemo?'<div class="p-3 rounded-xl bg-white border border-emerald-200 text-xs font-semibold text-emerald-800">No pedido real, os bot\xF5es abaixo reproduzem e baixam o arquivo final em HD liberado pelo servidor.</div>':`${e.hasFinalVideo&&e.finalSourceType==="upload"?'<button type="button" data-studio-play="final" class="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir V\xEDdeo Final em HD</button>':""}
                              ${e.hasFinalVideo?'<button type="button" data-studio-download="final" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md cursor-pointer">\u2193 Baixar V\xEDdeo Final em HD</button>':'<p class="text-xs font-semibold text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento confirmado! A equipe Yuuki est\xE1 subindo o arquivo final.</p>'}`}
                     </div>

                     <div id="studio-delivery-confirmation-box" class="pt-3 border-t border-emerald-200">
                       ${e.deliveryConfirmedAtMs?`<div class="p-3.5 rounded-xl bg-white border-2 border-emerald-400 space-y-1">
                                <p class="text-xs font-extrabold text-emerald-700">\u2705 Recebimento da entrega confirmado!</p>
                                <p class="text-[11px] text-emerald-900">Confirmado em <strong>${n(l||"agora")}</strong> \u2014 aviso enviado para a equipe Yuuki.</p>
                                ${e.deliveryFeedback?`<p class="text-xs text-[#0F172A] italic pt-1">"${n(e.deliveryFeedback)}"</p>`:""}
                              </div>`:`<form id="form-confirm-delivery" class="p-3.5 rounded-xl bg-white border border-emerald-200 space-y-2.5">
                                <p class="text-xs font-extrabold text-emerald-950">Recebeu e conferiu o v\xEDdeo final?</p>
                                <input name="deliveryFeedback" type="text" maxlength="600" placeholder="Opcional: deixe um coment\xE1rio r\xE1pido sobre a edi\xE7\xE3o"
                                  class="w-full px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:bg-white focus:border-emerald-500 focus:outline-none" />
                                <button type="submit" ${t.confirmingDelivery?"disabled":""}
                                  class="w-full py-2.5 px-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer">
                                  ${t.confirmingDelivery?"Confirmando entrega...":"\u2713 Confirmar recebimento do v\xEDdeo entregue"}
                                </button>
                              </form>`}
                     </div>
                   </div>`:e.status==="pagamento_em_analise"?`<div class="h-full p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-4">
                       <div class="space-y-1.5">
                         <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">\u23F3 Comprovante recebido</span>
                         <h3 class="font-display text-lg font-extrabold text-amber-950">Confirmando seu pagamento...</h3>
                         <p class="text-xs sm:text-sm text-amber-900">Assim que o Gabriel confirmar o Pix de <strong>${n(a)}</strong>, esta tela libera automaticamente o download em HD.</p>
                         ${e.receiptNote?`<p class="text-xs bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${n(e.receiptNote)}</p>`:""}
                       </div>
                       <div class="space-y-2">
                         ${e.hasPreviewVideo?`<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-amber-300 text-xs sm:text-sm font-bold text-[#0F172A] cursor-pointer">\u25B6 Assistir pr\xE9via com marca d'\xE1gua</button>`:""}
                         <a href="${$}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de enviar o comprovante do pedido ${e.trackingCode} (${e.title}) no Est\xFAdio de Edi\xE7\xF5es.`)}" target="_blank" rel="noopener noreferrer"
                           class="block w-full text-center py-2.5 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold hover:bg-emerald-50">
                           Avisar no WhatsApp da Yuuki \u2192
                         </a>
                       </div>
                     </div>`:e.status==="aguardando_pagamento"?`<div class="h-full p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold uppercase tracking-wider">\u{1F512} Edi\xE7\xE3o Pronta \u2014 Pague para Liberar</span>
                           <h3 class="font-display text-lg font-extrabold text-[#0F172A]">Seu v\xEDdeo editado est\xE1 pronto!</h3>
                           <p class="text-xs sm:text-sm text-[#475569]">Confira a pr\xE9via e realize o pagamento de <strong class="text-[#FF7314]">${n(a)}</strong> via Pix para liberar o download em HD sem marca d'\xE1gua.</p>
                         </div>
                         <div class="space-y-2">
                           ${e.hasPreviewVideo?`<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-[#FFD7BA] hover:border-[#FF7314] text-[#0F172A] hover:text-[#FF7314] text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir Pr\xE9via (com marca d'\xE1gua)</button>`:""}
                           <button type="button" id="btn-open-checkout" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-extrabold shadow-md shadow-[#FF7314]/25 cursor-pointer">
                             Pagar ${n(a)} no Pix e Liberar HD
                           </button>
                         </div>
                       </div>`:`<div class="h-full p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-[10px] font-extrabold uppercase tracking-wider">
                             ${e.status==="em_edicao"?"\u{1F3AC} Em edi\xE7\xE3o pela Yuuki":"\u{1F4E5} Pedido confirmado e recebido"}
                           </span>
                           <h3 class="font-display text-lg font-extrabold text-[#0F172A]">
                             ${e.status==="em_edicao"?"Estamos editando seu v\xEDdeo!":"Recebemos seu v\xEDdeo bruto!"}
                           </h3>
                           <p class="text-xs sm:text-sm text-[#64748B]">Guarde seu c\xF3digo <strong class="font-mono text-[#0F172A]">${n(e.trackingCode)}</strong>. Assim que a edi\xE7\xE3o finalizar, avisaremos no seu WhatsApp e a pr\xE9via + Pix aparecer\xE3o aqui.</p>
                         </div>
                         <div class="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-between text-xs">
                           <span class="text-[#64748B]">Arquivo final HD</span>
                           <span class="font-bold text-[#94A3B8]">\u{1F512} Liberado ap\xF3s edi\xE7\xE3o e Pix</span>
                         </div>
                       </div>`}
          </div>
        </div>
      </article>

      ${s?de(e):""}
    </div>
  `}async function pe(e){let o=t.activeOrder;if(!(!o||o.isDemo))try{let s=await f(`/api/studio/orders/${encodeURIComponent(o.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!1})});if(s.sourceType==="link"&&s.externalUrl){window.open(s.externalUrl,"_blank","noopener,noreferrer");return}let a=document.getElementById("modal-root");if(!a)return;document.body.style.overflow="hidden";let i=e==="preview";if(a.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-3xl p-4 sm:p-6 my-auto space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${i?"bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314]":"bg-emerald-50 border border-emerald-200 text-emerald-700"}">${i?"\u{1F512} Pr\xE9via Protegida":"\u2713 V\xEDdeo Final em HD"}</span>
              <h3 class="mt-1 font-display text-lg font-extrabold text-[#0F172A]">${n(o.title)}</h3>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>
          <div class="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center select-none" oncontextmenu="return false">
            <video id="studio-player" src="${n(s.url)}" controls ${i?'controlsList="nodownload noplaybackrate" disablePictureInPicture':""} playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
            ${i?`<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                     <div class="rotate-[-22deg] text-center space-y-3 opacity-50">
                       <p class="font-display text-xl sm:text-3xl font-extrabold tracking-widest text-white">PR\xC9VIA YUUKI</p>
                       <p class="text-xs font-bold uppercase tracking-wider text-[#FF7314] bg-black/55 px-4 py-1 rounded-full">Liberado em HD ap\xF3s pagamento</p>
                     </div>
                   </div>`:""}
          </div>
          ${i?`<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                   <p class="text-xs text-[#0F172A]">Pr\xE9via com marca d'\xE1gua (at\xE9 15s). Pague via Pix para liberar o v\xEDdeo completo em HD.</p>
                   <button type="button" id="btn-player-pay" class="px-4 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer shrink-0">Pagar e Liberar HD \u2192</button>
                 </div>`:`<div class="flex justify-end">
                   <button type="button" id="btn-player-dl" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold cursor-pointer">\u2193 Baixar V\xEDdeo em HD</button>
                 </div>`}
        </div>
      </div>
    `,a.querySelector("[data-modal-backdrop]")?.addEventListener("click",r=>{(r.target===r.currentTarget||r.target.closest("[data-close-modal]"))&&E()}),i){let r=a.querySelector("#studio-player");r?.addEventListener("timeupdate",()=>{r.duration>18&&r.currentTime>15&&(r.pause(),r.currentTime=0,p("Pr\xE9via limitada a 15s. Pague via Pix para liberar o v\xEDdeo completo em HD!","info"))}),a.querySelector("#btn-player-pay")?.addEventListener("click",()=>{E(),Y()})}else a.querySelector("#btn-player-dl")?.addEventListener("click",()=>V(e))}catch(s){p(s?.message||"Erro ao abrir player.","error")}}async function V(e){let o=t.activeOrder;if(!(!o||o.isDemo))try{let s=await f(`/api/studio/orders/${encodeURIComponent(o.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!0})});if(s.sourceType==="link"&&s.externalUrl){window.open(s.externalUrl,"_blank","noopener,noreferrer");return}let a=document.createElement("a");a.href=s.url,a.download=s.fileName||"video-yuuki-hd.mp4",document.body.appendChild(a),a.click(),a.remove(),p("Download em HD iniciado!")}catch(s){p(s?.message||"N\xE3o foi poss\xEDvel baixar agora.","error")}}async function Y(){let e=t.activeOrder;if(!e||e.isDemo)return;let o=document.getElementById("modal-root");if(o){document.body.style.overflow="hidden",o.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#FFD7BA] p-8 text-center space-y-3 max-w-sm w-full">
        <div class="w-8 h-8 mx-auto rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></div>
        <p class="text-sm font-bold text-[#0F172A]">Gerando QR Code Pix...</p>
      </div>
    </div>
  `;try{let s=await f(`/api/studio/orders/${encodeURIComponent(e.id)}/payment-info`,{method:"GET"}),a=null;o.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Pagamento Pix \u2014 Libera\xE7\xE3o em HD</span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${n(e.title)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${n(k(s.priceCents))}</strong> &bull; Pedido <span class="font-mono">${n(e.trackingCode)}</span></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
          </div>

          ${s.pixPayload?`<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Escaneie o QR Code ou copie o c\xF3digo Pix</p>
                   ${s.pixQrSvg?`<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${s.pixQrSvg}</div>`:""}
                   <p class="text-[11px] text-[#475569]">Favorecido: <strong>${n(s.merchantName)}</strong> &bull; Chave: <strong>${n(s.pixKey)}</strong></p>
                   <button type="button" id="btn-copy-pix" class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                     Copiar c\xF3digo Pix (Copia e Cola)
                   </button>
                 </div>`:""}

          ${s.paymentLink?`<a href="${n(s.paymentLink)}" target="_blank" rel="noopener noreferrer"
                   class="block w-full text-center py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
                   Pagar com Cart\xE3o / Link Externo \u2197
                 </a>`:""}

          <form id="form-studio-proof" class="pt-3 border-t border-[#E2E8F0] space-y-3">
            <p class="text-xs font-extrabold text-[#0F172A]">J\xE1 realizou o pagamento? Envie o comprovante:</p>
            <label class="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#FF7314] cursor-pointer text-xs">
              <input id="input-studio-receipt" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" class="hidden" />
              <span id="studio-receipt-label" class="font-semibold text-[#475569] truncate">\u{1F4CE} Anexar print ou PDF do comprovante (opcional)</span>
              <span class="px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] font-bold shrink-0">Escolher</span>
            </label>
            <input name="receiptNote" type="text" maxlength="500" placeholder="Observa\xE7\xE3o opcional (ex: Pix feito \xE0s 14h20)"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            <button id="btn-submit-proof" type="submit" class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
              \u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o
            </button>
          </form>

          ${s.sandboxInstantPayEnabled?`<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                   <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                   <button type="button" id="btn-studio-sandbox-pay" class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
                     \u26A1 Simular pagamento aprovado agora (Teste instant\xE2neo)
                   </button>
                 </div>`:""}
        </div>
      </div>
    `,o.querySelector("[data-modal-backdrop]")?.addEventListener("click",i=>{(i.target===i.currentTarget||i.target.closest("[data-close-modal]"))&&E()}),o.querySelector("#btn-copy-pix")?.addEventListener("click",()=>S(s.pixPayload,"C\xF3digo Pix copiado!")),o.querySelector("#input-studio-receipt")?.addEventListener("change",i=>{let r=i.target.files?.[0];if(r){if(r.size>5242880){p("Comprovante deve ter at\xE9 5 MB.","error");return}a=r,o.querySelector("#studio-receipt-label").textContent=`\u2713 ${r.name} (${v(r.size)})`}}),o.querySelector("#form-studio-proof")?.addEventListener("submit",async i=>{i.preventDefault();let r=new FormData(i.currentTarget),d=o.querySelector("#btn-submit-proof");d.disabled=!0,d.textContent="Enviando comprovante...";try{a&&await H({orderId:e.id,kind:"receipt",file:a});let l=await f(`/api/studio/orders/${encodeURIComponent(e.id)}/submit-payment-proof`,{method:"POST",body:JSON.stringify({receiptNote:String(r.get("receiptNote")||"").trim()})});t.activeOrder=l.order,p("Comprovante enviado! Assim que o Gabriel confirmar, seu v\xEDdeo libera em HD."),E(),c()}catch(l){p(l?.message||"Erro ao enviar comprovante.","error"),d.disabled=!1,d.textContent="\u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o"}}),o.querySelector("#btn-studio-sandbox-pay")?.addEventListener("click",async()=>{try{let i=await f(`/api/studio/orders/${encodeURIComponent(e.id)}/sandbox-pay`,{method:"POST",body:JSON.stringify({})});t.activeOrder=i.order,p("Pagamento de teste confirmado! V\xEDdeo final em HD liberado agora!"),E(),c()}catch(i){p(i?.message||"Erro no pagamento de teste.","error")}})}catch(s){p(s?.message||"Erro ao abrir pagamento.","error"),E()}}}function c(){let e=document.getElementById("studio-root");e&&(e.innerHTML=`
    ${re()}
    ${ae()}
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        <button type="button" data-studio-tab="new"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${t.tab==="new"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
          \u2191 Enviar V\xEDdeo Avulso
        </button>
        <button type="button" data-studio-tab="track"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${t.tab==="track"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
          <span>Acompanhar Pedido / Pagar / Baixar</span>
          ${t.savedOrders.length>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${t.tab==="track"?"bg-white text-[#FF7314]":"bg-[#FFF5EE] text-[#FF7314]"}">${t.savedOrders.length}</span>`:""}
        </button>
      </div>

      ${t.tab==="new"?se():ie()}
    </main>

    <footer class="border-t border-[#E2E8F0] bg-white mt-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <p>&copy; ${new Date().getFullYear()} Yuuki | Marketing Educacional &bull; Est\xFAdio de Edi\xE7\xF5es &bull; CNPJ: 65.564.010/0001-03</p>
        <div class="flex items-center gap-4 font-semibold">
          <a href="/" class="hover:text-[#FF7314]">Site Principal</a>
          <a href="/login" class="text-[#FF7314] hover:text-[#E55F06]">\xC1rea do Cliente (Contratos Mensais)</a>
        </div>
      </div>
    </footer>
  `,be())}async function B({trackingCode:e,accessKey:o="",contactVerify:s=""}){t.lookupLoading=!0,t.lookupError="",c();try{let a=await f("/api/studio/lookup",{method:"POST",body:JSON.stringify({trackingCode:e,accessKey:o,contactVerify:s})});t.activeOrder=a.order,t.activeSessionToken=a.sessionToken||"",o&&(t.activeAccessKey=o),t.tab="track",t.justSubmitted=!1,t.showLookupForm=!1,U({id:a.order.id,trackingCode:a.order.trackingCode,accessKey:o||t.activeAccessKey,title:a.order.title,organizationName:a.order.organizationName})}catch(a){t.lookupError=a?.message||"Pedido n\xE3o encontrado."}finally{t.lookupLoading=!1,c()}}async function ue(){if(!(!t.activeOrder||t.activeOrder.isDemo))try{let e=await f(`/api/studio/orders/${encodeURIComponent(t.activeOrder.id)}`,{method:"GET"});t.activeOrder=e.order,p("Status atualizado!"),c()}catch(e){p(e?.message||"N\xE3o foi poss\xEDvel atualizar agora.","error")}}function g(){let e=document.getElementById("form-studio-order");if(!e)return;let o=new FormData(e);t.draft={organizationName:String(o.get("organizationName")||""),contactName:String(o.get("contactName")||""),segment:String(o.get("segment")||"Escola / Col\xE9gio"),whatsapp:String(o.get("whatsapp")||""),email:String(o.get("email")||""),rawExternalUrl:String(o.get("rawExternalUrl")||""),title:String(o.get("title")||""),objective:String(o.get("objective")||"matriculas"),format:String(o.get("format")||"reels"),editStyle:String(o.get("editStyle")||"dinamico"),briefingNotes:String(o.get("briefingNotes")||""),musicPreference:String(o.get("musicPreference")||""),desiredDate:String(o.get("desiredDate")||""),urgency:String(o.get("urgency")||"normal"),captionsRequested:e.querySelector('input[name="captionsRequested"]')?.checked!==!1}}function me(e){let o={organizationName:"st-org",contactName:"st-contact",whatsapp:"st-wa",email:"st-email",video:"studio-dropzone",rawExternalUrl:"st-raw-url",title:"st-title",briefingNotes:"st-notes"},s=document.getElementById(o[e]||"studio-form-error");s&&(s.scrollIntoView({behavior:"smooth",block:"center"}),typeof s.focus=="function"&&s.tagName!=="LABEL"&&s.focus({preventScroll:!0}))}function be(){document.getElementById("btn-mobile-menu")?.addEventListener("click",()=>{g(),t.mobileMenuOpen=!t.mobileMenuOpen,c()}),document.querySelectorAll("[data-studio-tab]").forEach(r=>{r.addEventListener("click",()=>{g(),t.tab=r.dataset.studioTab,t.lookupError="",t.tab==="new"&&(t.justSubmitted=!1),c()})}),document.querySelectorAll('[data-action="open-demo-delivery"]').forEach(r=>{r.addEventListener("click",()=>{g(),t.activeOrder=z(),t.tab="track",t.justSubmitted=!1,t.showLookupForm=!1,t.lookupError="",c(),document.getElementById("studio-delivery-confirmation-box")?.scrollIntoView({behavior:"smooth",block:"center"})})}),document.querySelectorAll("[data-source-mode]").forEach(r=>{r.addEventListener("click",()=>{g(),t.sourceMode=r.dataset.sourceMode,t.fileError="",(t.invalidField==="video"||t.invalidField==="rawExternalUrl")&&(t.invalidField="",t.formError=""),c(),t.sourceMode==="link"&&document.getElementById("st-raw-url")?.focus()})});let e=document.getElementById("form-studio-order");e?.addEventListener("input",r=>{r.target&&r.target.id==="st-wa"&&(r.target.value=ee(r.target.value)),g(),t.invalidField&&r.target?.name===t.invalidField&&(t.invalidField="",t.formError="",r.target.classList.remove("border-red-500","ring-2","ring-red-200","bg-red-50/30"),r.target.classList.add("border-[#E2E8F0]","bg-[#F8FAFC]"),document.getElementById("studio-form-error")?.classList.add("hidden"))}),e?.addEventListener("change",()=>g());let o=document.getElementById("input-studio-file"),s=Number(t.publicConfig.maxDirectUploadMb||50)*1024*1024,a=async r=>{if(!r)return;if(g(),r.size>s){let l=Math.round(s/1048576);t.selectedFile=null,t.detectedDuration=0,t.fileError=`O arquivo "${r.name}" tem ${v(r.size)}, acima do limite de ${l} MB para envio direto. Suba no Google Drive ou WeTransfer e cole o link abaixo!`,t.formError=t.fileError,t.invalidField="video",p(`Arquivo de ${v(r.size)} passa de ${l} MB \u2014 use a aba Link Drive / WeTransfer!`,"error"),c();return}t.selectedFile=r,t.fileError="",t.invalidField==="video"&&(t.invalidField="",t.formError=""),t.detectedDuration=0,c();let d=await oe(r);if(t.selectedFile===r&&d>0){t.detectedDuration=d;let l=document.getElementById("studio-file-meta");l&&(l.textContent=`\u2713 ${r.name} (${v(r.size)} \u2022 ${R(d)})`,l.classList.remove("hidden"))}};o?.addEventListener("change",r=>a(r.target.files?.[0]));let i=document.getElementById("studio-dropzone");i?.addEventListener("dragover",r=>{r.preventDefault(),i.classList.add("border-[#FF7314]")}),i?.addEventListener("dragleave",()=>i.classList.remove("border-[#FF7314]")),i?.addEventListener("drop",r=>{r.preventDefault(),i.classList.remove("border-[#FF7314]"),a(r.dataTransfer?.files?.[0])}),e?.addEventListener("submit",async r=>{r.preventDefault(),g();let d=t.draft,l=(m,x)=>{t.invalidField=m,t.formError=x,p(x,"error"),c(),me(m)};if(!d.organizationName.trim())return l("organizationName","Preencha o nome da escola, institui\xE7\xE3o ou empresa.");if(!d.contactName.trim())return l("contactName","Preencha o seu nome (respons\xE1vel pelo pedido).");if(d.whatsapp.replace(/\D/g,"").length<10)return l("whatsapp","Informe um WhatsApp v\xE1lido com DDD (ex: (11) 99999-9999).");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()))return l("email","Informe um e-mail v\xE1lido para acompanhamento do pedido.");let u="";if(t.sourceMode==="upload"){if(!t.selectedFile)return l("video",'Selecione um arquivo de v\xEDdeo bruto para enviar (ou troque para a aba "Link Drive / WeTransfer").');if(t.selectedFile.size>s){let m=Math.round(s/1048576);return l("video",`Esse arquivo passa de ${m} MB. Clique em "Link Drive / WeTransfer" para enviar v\xEDdeos maiores.`)}}else{if(u=q(d.rawExternalUrl),!X(u))return l("rawExternalUrl","Cole um link v\xE1lido do Google Drive, WeTransfer ou Dropbox.");t.draft.rawExternalUrl=u}if(!d.title.trim())return l("title","Informe um t\xEDtulo para o v\xEDdeo.");if(!d.briefingNotes.trim())return l("briefingNotes","Escreva um breve mini-briefing explicando o que voc\xEA deseja na edi\xE7\xE3o.");t.formError="",t.invalidField="",t.submitting=!0;let b=document.getElementById("btn-submit-studio"),A=document.getElementById("studio-progress-box"),h=document.getElementById("studio-progress-label"),y=document.getElementById("studio-progress-pct"),w=document.getElementById("studio-progress-bar");b&&(b.disabled=!0,b.textContent="Criando pedido..."),A&&(A.classList.remove("hidden"),h&&(h.textContent="Registrando seu pedido no Est\xFAdio Yuuki..."),y&&(y.textContent="5%"),w&&(w.style.width="5%"));try{let m=await f("/api/studio/orders",{method:"POST",body:JSON.stringify({organizationName:d.organizationName.trim(),contactName:d.contactName.trim(),segment:d.segment||"Escola / Col\xE9gio",whatsapp:d.whatsapp.trim(),email:d.email.trim(),title:d.title.trim(),objective:d.objective||"autoridade",format:d.format||"reels",editStyle:d.editStyle||"dinamico",briefingNotes:d.briefingNotes.trim(),musicPreference:d.musicPreference.trim(),desiredDate:d.desiredDate.trim(),urgency:d.urgency||"normal",captionsRequested:!!d.captionsRequested,rawSourceType:t.sourceMode,rawExternalUrl:t.sourceMode==="link"?u:"",rawFileName:t.selectedFile?t.selectedFile.name:"",rawMimeType:t.selectedFile?t.selectedFile.type||"video/mp4":"",rawSizeBytes:t.selectedFile?t.selectedFile.size:0,rawDurationSec:t.detectedDuration})});t.activeSessionToken=m.sessionToken||"",t.activeAccessKey=m.accessKey||"";let x=m.order;if(t.sourceMode==="upload"&&t.selectedFile){b&&(b.textContent="Enviando v\xEDdeo bruto...");let P=await H({orderId:m.id,kind:"raw",file:t.selectedFile,onProgress:(L,W,G)=>{h&&(h.textContent=`Subindo v\xEDdeo bruto (${W}/${G} partes)...`),y&&(y.textContent=`${L}%`),w&&(w.style.width=`${L}%`)}});P.order&&(x=P.order)}else w&&y&&h&&(h.textContent="Pedido confirmado!",y.textContent="100%",w.style.width="100%");t.activeOrder=x,t.selectedFile=null,t.detectedDuration=0,t.fileError="",t.formError="",t.invalidField="",t.draft=j(),t.tab="track",t.justSubmitted=!0,t.showLookupForm=!1,U({id:m.id,trackingCode:m.trackingCode,accessKey:m.accessKey,title:x.title,organizationName:x.organizationName});let K=`/estudio?codigo=${encodeURIComponent(m.trackingCode)}&chave=${encodeURIComponent(m.accessKey)}`;window.history.replaceState({},"",K),p(`V\xEDdeo entregue com sucesso! Protocolo: ${m.trackingCode}`),t.submitting=!1,c(),window.scrollTo({top:0,behavior:"smooth"});return}catch(m){let x=m?.message||"Erro ao enviar v\xEDdeo. Verifique sua conex\xE3o e tente novamente.";t.formError=x,p(x,"error"),t.submitting=!1,c(),document.getElementById("studio-form-error")?.scrollIntoView({behavior:"smooth",block:"center"})}}),document.getElementById("form-studio-lookup")?.addEventListener("submit",async r=>{r.preventDefault();let d=new FormData(r.currentTarget);await B({trackingCode:String(d.get("trackingCode")||"").trim(),contactVerify:String(d.get("contactVerify")||"").trim()})}),document.getElementById("btn-toggle-lookup")?.addEventListener("click",()=>{t.showLookupForm=!t.showLookupForm,t.lookupError="",c()}),document.querySelectorAll("[data-open-saved]").forEach(r=>{r.addEventListener("click",async()=>{let d=r.dataset.openSaved,l=t.savedOrders.find(u=>u.trackingCode===d);if(l?.accessKey)await B({trackingCode:l.trackingCode,accessKey:l.accessKey});else{t.showLookupForm=!0,c();let u=document.getElementById("lk-code");u&&(u.value=d,u.focus())}})}),document.querySelectorAll("[data-copy-code]").forEach(r=>{r.addEventListener("click",()=>{S(r.dataset.copyCode,`C\xF3digo ${r.dataset.copyCode} copiado!`)})}),document.getElementById("btn-copy-confirm-link")?.addEventListener("click",r=>{S(r.currentTarget.dataset.link||window.location.href,"Link de acompanhamento copiado!")}),document.getElementById("btn-refresh-order")?.addEventListener("click",ue),document.getElementById("btn-copy-order-link")?.addEventListener("click",r=>{S(r.currentTarget.dataset.link||window.location.href,"Link de acompanhamento copiado!")}),document.getElementById("btn-open-checkout")?.addEventListener("click",Y),document.querySelectorAll("[data-studio-play]").forEach(r=>{r.addEventListener("click",()=>pe(r.dataset.studioPlay))}),document.querySelectorAll("[data-studio-download]").forEach(r=>{r.addEventListener("click",()=>V(r.dataset.studioDownload))}),document.getElementById("form-confirm-delivery")?.addEventListener("submit",async r=>{r.preventDefault();let d=t.activeOrder;if(!d)return;let l=new FormData(r.currentTarget),u=String(l.get("deliveryFeedback")||"").trim();if(d.isDemo){t.activeOrder={...d,deliveryConfirmedAtMs:Date.now(),deliveryFeedback:u||"Recebimento confirmado! Edi\xE7\xE3o ficou excelente."},p("Entrega confirmada! (Exemplo interativo)"),c();return}t.confirmingDelivery=!0,c();try{let b=await f(`/api/studio/orders/${encodeURIComponent(d.id)}/confirm-delivery`,{method:"POST",body:JSON.stringify({feedback:u})});t.activeOrder=b.order,p("Recebimento da entrega confirmado com sucesso!")}catch(b){p(b?.message||"Erro ao confirmar entrega.","error")}finally{t.confirmingDelivery=!1,c()}})}async function xe(){c();try{let a=await fetch("/api/studio/public-config").then(i=>i.json());a&&a.ok&&(g(),t.publicConfig={...t.publicConfig,...a},c())}catch{}let e=new URLSearchParams(window.location.search),o=e.get("codigo")||e.get("pedido")||"",s=e.get("chave")||"";if(e.get("demo")==="1"){t.activeOrder=z(),t.tab="track",t.showLookupForm=!1,c();return}if(o&&s)await B({trackingCode:o,accessKey:s});else if(o){t.tab="track",t.showLookupForm=!0,c();let a=document.getElementById("lk-code");a&&(a.value=o)}}xe();
