var y="https://wa.me/5511989594217";var $="yuuki_studio_saved_orders_v1",h={enviado:{label:"Recebido pela Yuuki",step:1,cls:"bg-sky-50 text-sky-700 border-sky-200"},em_edicao:{label:"Em edi\xE7\xE3o",step:2,cls:"bg-violet-50 text-violet-800 border-violet-200"},aguardando_pagamento:{label:"Edi\xE7\xE3o pronta \u2014 Aguardando Pix",step:3,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pagamento_em_analise:{label:"Comprovante em an\xE1lise",step:3,cls:"bg-amber-50 text-amber-800 border-amber-200"},liberado:{label:"Liberado em HD",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},cancelado:{label:"Cancelado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},z={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",vendas:"Vendas / Capta\xE7\xE3o de Clientes",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira / Cobertura",institucional:"Institucional / Apresenta\xE7\xE3o",anuncio:"Criativo p/ An\xFAncio (Ads)"},S={reels:"Reels / TikTok / Shorts (9:16)",youtube:"YouTube / Horizontal (16:9)",stories:"Stories (9:16)",ads:"An\xFAncio / Tr\xE1fego Pago"},D={dinamico:"Din\xE2mico c/ legendas",cinematografico:"Cinematogr\xE1fico",direto:"Direto ao ponto",trend:"Trend / Viral"},_=["Escola / Col\xE9gio","Cursinho / Faculdade","Empresa / Neg\xF3cio","Professor / Criador","Outro"],B={id:"demo-order",isDemo:!0,trackingCode:"YUK-2026DM",organizationName:"Sua Institui\xE7\xE3o ou Empresa",contactName:"Visitante Demonstra\xE7\xE3o",segment:"Escola / Col\xE9gio",title:"Reel Institucional \u2014 Exemplo de Entrega Liberada em HD",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"Exemplo real de como seu v\xEDdeo final aparece ap\xF3s a confirma\xE7\xE3o do pagamento no Pix, j\xE1 com download em alta qualidade e condi\xE7\xE3o especial para fechar contrato mensal.",captionsRequested:!0,musicPreference:"Trilha moderna e envolvente",desiredDate:"",urgency:"normal",rawSourceType:"upload",rawFileName:"video_bruto_exemplo.mp4",rawSizeBytes:124e5,rawUploadComplete:!0,rawDurationSec:42,hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"Yuuki_Edicao_Final_HD.mp4",finalSizeBytes:108e5,hasPreviewVideo:!0,adminNotes:"Edi\xE7\xE3o conclu\xEDda com cortes din\xE2micos, tratamento de cor, \xE1udio limpo e legendas no padr\xE3o Yuuki!",status:"liberado",priceCents:18e3,paymentStatus:"pago",paymentLink:"",pixTxId:"YUK2026DM",receiptNote:"Pix confirmado.",hasReceiptFile:!1},t={tab:"new",publicConfig:{defaultPriceCents:18e3,expressPriceCents:26e3,pixEnabled:!0,sandboxInstantPayEnabled:!0},sourceMode:"upload",selectedFile:null,detectedDuration:0,submitting:!1,lookupLoading:!1,lookupError:"",activeOrder:null,activeSessionToken:"",activeAccessKey:"",savedOrders:V(),mobileMenuOpen:!1};function n(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function f(e){return(Number(e||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function E(e){let o=Number(e||0);return o?o<1024?`${o} B`:o<1024*1024?`${(o/1024).toFixed(1)} KB`:`${(o/(1024*1024)).toFixed(1)} MB`:""}function P(e){let o=Math.max(0,Math.round(Number(e||0)));if(!o)return"";let a=Math.floor(o/60),r=o%60;return a>0?`${a}m ${String(r).padStart(2,"0")}s`:`${r}s`}function U(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return"";let[o,a,r]=e.split("-");return`${r}/${a}/${o}`}function H(e){let o=String(e||"").replace(/\D/g,"").slice(0,11);return o.length<=2?o:o.length<=6?`(${o.slice(0,2)}) ${o.slice(2)}`:o.length<=10?`(${o.slice(0,2)}) ${o.slice(2,6)}-${o.slice(6)}`:`(${o.slice(0,2)}) ${o.slice(2,7)}-${o.slice(7)}`}function V(){try{let e=localStorage.getItem($),o=JSON.parse(e||"[]");return Array.isArray(o)?o.slice(0,12):[]}catch{return[]}}function T({id:e,trackingCode:o,accessKey:a,title:r,organizationName:i}){let s=[{id:e,trackingCode:o,accessKey:a||"",title:r,organizationName:i,savedAt:Date.now()},...t.savedOrders.filter(d=>d.trackingCode!==o)].slice(0,12);t.savedOrders=s;try{localStorage.setItem($,JSON.stringify(s))}catch{}}function l(e,o="success"){let a=document.getElementById("toast-root");if(!a)return;let r=document.createElement("div"),i=o==="error"?"bg-red-50 text-red-800 border-red-200":o==="info"?"bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]":"bg-[#131316] text-white border-[#27272A]";r.className=`pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium transition-all ${i}`,r.textContent=e,a.appendChild(r),setTimeout(()=>{r.style.opacity="0",r.style.transform="translateY(8px)",setTimeout(()=>r.remove(),250)},4e3)}function m(){let e=document.getElementById("modal-root");e&&(e.innerHTML=""),document.body.style.overflow=""}function L(){let e={};return t.activeSessionToken&&(e["x-studio-token"]=t.activeSessionToken),t.activeAccessKey&&(e["x-studio-key"]=t.activeAccessKey),e}async function b(e,o={}){let a=await fetch(e,{...o,headers:{"Content-Type":"application/json",...L(),...o.headers||{}}}),r=await a.json().catch(()=>({}));if(!a.ok)throw new Error(r.error||`Erro na requisi\xE7\xE3o (${a.status}).`);return r}async function O({orderId:e,kind:o,file:a,onProgress:r}){let i=Math.ceil(a.size/563200);for(let s=0;s<i;s+=1){let d=s*563200,p=Math.min(a.size,d+563200),x=await a.slice(d,p).arrayBuffer(),g=await fetch(`/api/studio/orders/${encodeURIComponent(e)}/chunk?kind=${encodeURIComponent(o)}&index=${s}&total=${i}`,{method:"POST",headers:{"Content-Type":"application/octet-stream",...L()},body:x}),F=await g.json().catch(()=>({}));if(!g.ok)throw new Error(F.error||`Erro ao enviar parte ${s+1}/${i}.`);r&&r(Math.round((s+1)/i*100),s+1,i)}return b(`/api/studio/orders/${encodeURIComponent(e)}/complete-upload`,{method:"POST",body:JSON.stringify({kind:o,fileName:a.name,mimeType:a.type||(o==="receipt"?"image/png":"video/mp4")})})}function Y(e){return new Promise(o=>{try{let a=URL.createObjectURL(e),r=document.createElement("video");r.preload="metadata",r.onloadedmetadata=()=>{let i=Number.isFinite(r.duration)?Math.round(r.duration):0;URL.revokeObjectURL(a),o(i)},r.onerror=()=>{URL.revokeObjectURL(a),o(0)},r.src=a}catch{o(0)}})}async function I(e,o){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(e);else{let a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),a.remove()}l(o)}catch{l("N\xE3o foi poss\xEDvel copiar automaticamente.","error")}}function K(){return`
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
          <a href="${`${y}?text=${encodeURIComponent("Ol\xE1 Gabriel! Vim pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki e gostaria de tirar uma d\xFAvida.")}`}" target="_blank" rel="noopener noreferrer"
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
  `}function J(){let e=f(t.publicConfig.defaultPriceCents),o=f(t.publicConfig.expressPriceCents);return`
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
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Suba direto aqui (at\xE9 25 MB) ou cole o link do Drive/WeTransfer e conte o objetivo.</p>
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
  `}function W(){let e=f(t.publicConfig.defaultPriceCents),o=f(t.publicConfig.expressPriceCents);return`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form id="form-studio-order" class="lg:col-span-8 bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-5 sm:p-8 space-y-6">
        <div class="pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">Enviar v\xEDdeo avulso para edi\xE7\xE3o</h2>
          <p class="text-xs sm:text-sm text-[#64748B] mt-1">Preencha seus dados, suba o material bruto e conte como deseja a edi\xE7\xE3o. Voc\xEA receber\xE1 na hora um c\xF3digo de acompanhamento.</p>
        </div>

        <div class="space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">1. Dados da institui\xE7\xE3o ou empresa</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label for="st-org" class="block text-xs font-bold text-[#0F172A] mb-1">Institui\xE7\xE3o / Empresa *</label>
              <input id="st-org" name="organizationName" type="text" required maxlength="120" placeholder="Ex: Col\xE9gio Horizonte / Cl\xEDnica Vida"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-contact" class="block text-xs font-bold text-[#0F172A] mb-1">Seu Nome *</label>
              <input id="st-contact" name="contactName" type="text" required maxlength="100" placeholder="Ex: Mariana Silva"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-segment" class="block text-xs font-bold text-[#0F172A] mb-1">Segmento</label>
              <select id="st-segment" name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none">
                ${_.map(a=>`<option value="${n(a)}">${n(a)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-wa" class="block text-xs font-bold text-[#0F172A] mb-1">WhatsApp com DDD *</label>
              <input id="st-wa" name="whatsapp" type="tel" required maxlength="30" placeholder="(11) 99999-9999"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div class="sm:col-span-2">
              <label for="st-email" class="block text-xs font-bold text-[#0F172A] mb-1">E-mail para acompanhamento *</label>
              <input id="st-email" name="email" type="email" required maxlength="160" placeholder="contato@suaempresa.com.br"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-3.5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">2. Envie seu v\xEDdeo bruto</p>
          <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <button type="button" data-source-mode="upload"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${t.sourceMode==="upload"?"bg-[#FF7314] text-white shadow-xs":"text-[#475569] hover:text-[#FF7314]"}">
              \u2191 Subir arquivo (at\xE9 25 MB)
            </button>
            <button type="button" data-source-mode="link"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${t.sourceMode==="link"?"bg-[#FF7314] text-white shadow-xs":"text-[#475569] hover:text-[#FF7314]"}">
              \u{1F517} Link Drive / WeTransfer (4K+)
            </button>
          </div>

          <div id="studio-upload-box" class="${t.sourceMode==="upload"?"":"hidden"}">
            <label id="studio-dropzone" class="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
              <input id="input-studio-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
              <span class="w-11 h-11 rounded-2xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-xl">\u2191</span>
              <div>
                <p class="text-sm font-bold text-[#0F172A]">Clique para selecionar seu v\xEDdeo ou arraste aqui</p>
                <p class="text-xs text-[#64748B] mt-0.5">MP4, MOV ou WEBM at\xE9 25 MB (para arquivos maiores, use a aba Link)</p>
              </div>
              <p id="studio-file-meta" class="text-xs font-extrabold text-[#FF7314] ${t.selectedFile?"":"hidden"}">
                ${t.selectedFile?`\u2713 ${n(t.selectedFile.name)} (${E(t.selectedFile.size)}${t.detectedDuration?` \u2022 ${P(t.detectedDuration)}`:""})`:""}
              </p>
            </label>
          </div>

          <div id="studio-link-box" class="${t.sourceMode==="link"?"":"hidden"}">
            <label for="st-raw-url" class="block text-xs font-bold text-[#0F172A] mb-1">Link da pasta ou arquivo bruto (Google Drive, WeTransfer, Dropbox) *</label>
            <input id="st-raw-url" name="rawExternalUrl" type="url" placeholder="https://drive.google.com/..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">3. Mini-briefing da edi\xE7\xE3o</p>
          <div>
            <label for="st-title" class="block text-xs font-bold text-[#0F172A] mb-1">T\xEDtulo do v\xEDdeo *</label>
            <input id="st-title" name="title" type="text" required maxlength="140" placeholder="Ex: Reel apresentando o novo espa\xE7o da escola"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-obj" class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
              <select id="st-obj" name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(z).map(([a,r])=>`<option value="${a}">${r}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-fmt" class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
              <select id="st-fmt" name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(S).map(([a,r])=>`<option value="${a}">${r}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-style" class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edi\xE7\xE3o</label>
              <select id="st-style" name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(D).map(([a,r])=>`<option value="${a}">${r}</option>`).join("")}
              </select>
            </div>
          </div>

          <div>
            <label for="st-notes" class="block text-xs font-bold text-[#0F172A] mb-1">Sobre o que \xE9 o v\xEDdeo e o que voc\xEA quer na edi\xE7\xE3o? *</label>
            <textarea id="st-notes" name="briefingNotes" rows="3" required maxlength="1500"
              placeholder="Ex: Quero cortes din\xE2micos tirando pausas, legenda chamativa com as cores da minha marca e chamada final convidando para o WhatsApp."
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none"></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-music" class="block text-xs font-bold text-[#0F172A] mb-1">M\xFAsica / Refer\xEAncia</label>
              <input id="st-music" name="musicPreference" type="text" maxlength="160" placeholder="Opcional"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-date" class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
              <input id="st-date" name="desiredDate" type="date"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-urg" class="block text-xs font-bold text-[#0F172A] mb-1">Prioridade</label>
              <select id="st-urg" name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                <option value="normal">Padr\xE3o (${n(e)})</option>
                <option value="alta">Alta prioridade (${n(e)})</option>
                <option value="urgente">Urgente / Expressa (${n(o)})</option>
              </select>
            </div>
          </div>

          <label class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <input name="captionsRequested" type="checkbox" checked class="w-4 h-4 accent-[#FF7314]" />
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Incluir legendas din\xE2micas na edi\xE7\xE3o</span>
          </label>
        </div>

        <div id="studio-progress-box" class="hidden p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
            <span id="studio-progress-label">Enviando seu v\xEDdeo...</span>
            <span id="studio-progress-pct">0%</span>
          </div>
          <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
            <div id="studio-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
          </div>
        </div>

        <button id="btn-submit-studio" type="submit" ${t.submitting?"disabled":""}
          class="btn-shine w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 cursor-pointer flex items-center justify-center gap-2">
          <span>Enviar V\xEDdeo para o Est\xFAdio Yuuki \u2192</span>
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
          <a href="${y}?text=${encodeURIComponent("Ol\xE1 Gabriel! Vim pelo Est\xFAdio de Edi\xE7\xF5es e gostaria de saber sobre os planos mensais da Yuuki.")}"
             target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold">
            Consultar contrato mensal no WhatsApp \u2192
          </a>
        </div>
      </aside>
    </div>
  `}function G(){return`
    <div class="space-y-6">
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">Acompanhar pedido, pagar Pix ou baixar v\xEDdeo em HD</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">Informe o c\xF3digo recebido no envio + seu e-mail ou os 4 \xFAltimos d\xEDgitos do WhatsApp.</p>
          </div>
          <button type="button" data-action="open-demo-delivery"
            class="px-3.5 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] hover:bg-[#FF7314] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0">
            Ver exemplo de entrega + contrato
          </button>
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
                   ${t.savedOrders.map(e=>`
                         <button type="button" data-open-saved="${n(e.trackingCode)}"
                           class="px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${t.activeOrder?.trackingCode===e.trackingCode?"bg-[#FF7314] text-white border-[#FF7314]":"bg-[#FFF5EE] text-[#9A3412] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white"}">
                           <span class="font-mono">${n(e.trackingCode)}</span> &bull; ${n(e.title)}
                         </button>
                       `).join("")}
                 </div>
               </div>`:""}
      </div>

      ${t.activeOrder?X(t.activeOrder):""}
    </div>
  `}function Q(e){let o=(h[e]||h.enviado).step;return`
    <div class="grid grid-cols-4 gap-2">
      ${["1. Recebido","2. Em edi\xE7\xE3o","3. Pr\xE9via & Pix","4. Liberado em HD"].map((r,i)=>{let s=o>=i+1,d=o===i+1;return`
            <div class="space-y-1.5">
              <div class="h-2 rounded-full ${s?i===3?"bg-emerald-500":"bg-[#FF7314]":"bg-[#E2E8F0]"}"></div>
              <p class="text-[10px] sm:text-xs font-bold leading-tight ${d?"text-[#0F172A]":s?"text-[#64748B]":"text-[#94A3B8]"}">${r}</p>
            </div>
          `}).join("")}
    </div>
  `}function Z(e){let o=`${y}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de receber a edi\xE7\xE3o do v\xEDdeo "${e.title}" (${e.trackingCode}) pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki, curti muito o resultado e quero conhecer os planos de contrato mensal para ${e.organizationName}!`)}`;return`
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
  `}function X(e){let o=h[e.status]||h.enviado,a=e.status==="liberado"&&(e.paymentStatus==="pago"||e.paymentStatus==="isento"),r=f(e.priceCents),i=t.activeAccessKey?`${window.location.origin}/estudio?codigo=${encodeURIComponent(e.trackingCode)}&chave=${encodeURIComponent(t.activeAccessKey)}`:`${window.location.origin}/estudio?codigo=${encodeURIComponent(e.trackingCode)}`;return`
    <div class="space-y-6">
      ${e.isDemo?`<div class="p-4 rounded-2xl bg-[#131316] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
               <div class="flex items-center gap-2">
                 <span class="w-2 h-2 rounded-full bg-[#FF7314] shrink-0"></span>
                 <span><strong>Modo Demonstra\xE7\xE3o:</strong> veja abaixo exatamente como seu cliente recebe o v\xEDdeo final em HD + o CTA para fechar contrato mensal.</span>
               </div>
               <button type="button" data-studio-tab="new" class="px-3.5 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-bold cursor-pointer shrink-0">
                 Enviar um v\xEDdeo real \u2192
               </button>
             </div>`:""}

      <article class="bg-white rounded-3xl border ${a?"border-emerald-300":"border-[#FFD7BA]"} shadow-sm p-5 sm:p-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-2 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-mono font-extrabold">${n(e.trackingCode)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold border ${o.cls}">${o.label}</span>
              <span class="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#475569]">${n(S[e.format]||e.format)}</span>
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug break-words">${n(e.title)}</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">
              <strong>${n(e.organizationName)}</strong> &bull; Respons\xE1vel: ${n(e.contactName)}
              ${e.desiredDate?` &bull; Prazo: <strong>${n(U(e.desiredDate))}</strong>`:""}
            </p>
          </div>

          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div class="p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-right">
              <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Investimento</p>
              <p class="font-display text-xl font-extrabold text-[#FF7314]">${n(r)}</p>
            </div>
            ${e.isDemo?"":`<div class="flex items-center gap-1.5">
                     <button type="button" id="btn-refresh-order" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">\u21BB Atualizar</button>
                     <button type="button" id="btn-copy-order-link" data-link="${n(i)}" class="px-3 py-1.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#C2410C] hover:bg-[#FF7314] hover:text-white cursor-pointer">Copiar link</button>
                   </div>`}
          </div>
        </div>

        ${Q(e.status)}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-6 space-y-3">
            <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing enviado</p>
              <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${n(e.briefingNotes)}</p>
              <p class="text-[11px] text-[#64748B] pt-1">
                Estilo: <strong>${n(D[e.editStyle]||e.editStyle)}</strong>
                ${e.captionsRequested?" \u2022 Com legendas":""}
                ${e.musicPreference?` \u2022 M\xFAsica/Ref: ${n(e.musicPreference)}`:""}
              </p>
            </div>

            ${e.adminNotes?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                     <span class="font-extrabold text-[#C2410C]">Mensagem da Yuuki:</span> ${n(e.adminNotes)}
                   </div>`:""}
          </div>

          <div class="lg:col-span-6">
            ${a?`<div class="h-full p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-4">
                     <div class="space-y-1.5">
                       <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">\u2713 Pagamento Confirmado \u2014 Liberado em HD</span>
                       <h3 class="font-display text-lg font-extrabold text-emerald-950">Seu v\xEDdeo final editado est\xE1 pronto!</h3>
                       <p class="text-xs sm:text-sm text-emerald-900">Assista abaixo ou baixe o arquivo final em alta qualidade sem marca d'\xE1gua.</p>
                       ${e.finalFileName?`<p class="text-xs font-bold text-emerald-950 pt-1 break-all">${n(e.finalFileName)}${e.finalSizeBytes?` \u2022 ${E(e.finalSizeBytes)}`:""}</p>`:""}
                     </div>
                     <div class="space-y-2">
                       ${e.isDemo?'<div class="p-3 rounded-xl bg-white border border-emerald-200 text-xs font-semibold text-emerald-800">No pedido real, os bot\xF5es abaixo reproduzem e baixam o arquivo final em HD liberado pelo servidor.</div>':`${e.hasFinalVideo&&e.finalSourceType==="upload"?'<button type="button" data-studio-play="final" class="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir V\xEDdeo Final em HD</button>':""}
                              ${e.hasFinalVideo?'<button type="button" data-studio-download="final" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md cursor-pointer">\u2193 Baixar V\xEDdeo Final em HD</button>':'<p class="text-xs font-semibold text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento confirmado! A equipe Yuuki est\xE1 subindo o arquivo final.</p>'}`}
                     </div>
                   </div>`:e.status==="pagamento_em_analise"?`<div class="h-full p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-4">
                       <div class="space-y-1.5">
                         <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">\u23F3 Comprovante recebido</span>
                         <h3 class="font-display text-lg font-extrabold text-amber-950">Confirmando seu pagamento...</h3>
                         <p class="text-xs sm:text-sm text-amber-900">Assim que o Gabriel confirmar o Pix de <strong>${n(r)}</strong>, esta tela libera automaticamente o download em HD.</p>
                         ${e.receiptNote?`<p class="text-xs bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${n(e.receiptNote)}</p>`:""}
                       </div>
                       <div class="space-y-2">
                         ${e.hasPreviewVideo?`<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-amber-300 text-xs sm:text-sm font-bold text-[#0F172A] cursor-pointer">\u25B6 Assistir pr\xE9via com marca d'\xE1gua</button>`:""}
                         <a href="${y}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de enviar o comprovante do pedido ${e.trackingCode} (${e.title}) no Est\xFAdio de Edi\xE7\xF5es.`)}" target="_blank" rel="noopener noreferrer"
                           class="block w-full text-center py-2.5 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold hover:bg-emerald-50">
                           Avisar no WhatsApp da Yuuki \u2192
                         </a>
                       </div>
                     </div>`:e.status==="aguardando_pagamento"?`<div class="h-full p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold uppercase tracking-wider">\u{1F512} Edi\xE7\xE3o Pronta \u2014 Pague para Liberar</span>
                           <h3 class="font-display text-lg font-extrabold text-[#0F172A]">Seu v\xEDdeo editado est\xE1 pronto!</h3>
                           <p class="text-xs sm:text-sm text-[#475569]">Confira a pr\xE9via e realize o pagamento de <strong class="text-[#FF7314]">${n(r)}</strong> via Pix para liberar o download em HD sem marca d'\xE1gua.</p>
                         </div>
                         <div class="space-y-2">
                           ${e.hasPreviewVideo?`<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-[#FFD7BA] hover:border-[#FF7314] text-[#0F172A] hover:text-[#FF7314] text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir Pr\xE9via (com marca d'\xE1gua)</button>`:""}
                           <button type="button" id="btn-open-checkout" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-extrabold shadow-md shadow-[#FF7314]/25 cursor-pointer">
                             Pagar ${n(r)} no Pix e Liberar HD
                           </button>
                         </div>
                       </div>`:`<div class="h-full p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-[10px] font-extrabold uppercase tracking-wider">
                             ${e.status==="em_edicao"?"\u{1F3AC} Em edi\xE7\xE3o pela Yuuki":"\u{1F4E5} Pedido recebido"}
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

      ${a?Z(e):""}
    </div>
  `}async function ee(e){let o=t.activeOrder;if(!(!o||o.isDemo))try{let a=await b(`/api/studio/orders/${encodeURIComponent(o.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!1})});if(a.sourceType==="link"&&a.externalUrl){window.open(a.externalUrl,"_blank","noopener,noreferrer");return}let r=document.getElementById("modal-root");if(!r)return;document.body.style.overflow="hidden";let i=e==="preview";if(r.innerHTML=`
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
            <video id="studio-player" src="${n(a.url)}" controls ${i?'controlsList="nodownload noplaybackrate" disablePictureInPicture':""} playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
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
    `,r.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&m()}),i){let s=r.querySelector("#studio-player");s?.addEventListener("timeupdate",()=>{s.duration>18&&s.currentTime>15&&(s.pause(),s.currentTime=0,l("Pr\xE9via limitada a 15s. Pague via Pix para liberar o v\xEDdeo completo em HD!","info"))}),r.querySelector("#btn-player-pay")?.addEventListener("click",()=>{m(),M()})}else r.querySelector("#btn-player-dl")?.addEventListener("click",()=>j(e))}catch(a){l(a?.message||"Erro ao abrir player.","error")}}async function j(e){let o=t.activeOrder;if(!(!o||o.isDemo))try{let a=await b(`/api/studio/orders/${encodeURIComponent(o.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!0})});if(a.sourceType==="link"&&a.externalUrl){window.open(a.externalUrl,"_blank","noopener,noreferrer");return}let r=document.createElement("a");r.href=a.url,r.download=a.fileName||"video-yuuki-hd.mp4",document.body.appendChild(r),r.click(),r.remove(),l("Download em HD iniciado!")}catch(a){l(a?.message||"N\xE3o foi poss\xEDvel baixar agora.","error")}}async function M(){let e=t.activeOrder;if(!e||e.isDemo)return;let o=document.getElementById("modal-root");if(o){document.body.style.overflow="hidden",o.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#FFD7BA] p-8 text-center space-y-3 max-w-sm w-full">
        <div class="w-8 h-8 mx-auto rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></div>
        <p class="text-sm font-bold text-[#0F172A]">Gerando QR Code Pix...</p>
      </div>
    </div>
  `;try{let a=await b(`/api/studio/orders/${encodeURIComponent(e.id)}/payment-info`,{method:"GET"}),r=null;o.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Pagamento Pix \u2014 Libera\xE7\xE3o em HD</span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${n(e.title)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${n(f(a.priceCents))}</strong> &bull; Pedido <span class="font-mono">${n(e.trackingCode)}</span></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
          </div>

          ${a.pixPayload?`<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Escaneie o QR Code ou copie o c\xF3digo Pix</p>
                   ${a.pixQrSvg?`<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${a.pixQrSvg}</div>`:""}
                   <p class="text-[11px] text-[#475569]">Favorecido: <strong>${n(a.merchantName)}</strong> &bull; Chave: <strong>${n(a.pixKey)}</strong></p>
                   <button type="button" id="btn-copy-pix" class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                     Copiar c\xF3digo Pix (Copia e Cola)
                   </button>
                 </div>`:""}

          ${a.paymentLink?`<a href="${n(a.paymentLink)}" target="_blank" rel="noopener noreferrer"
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

          ${a.sandboxInstantPayEnabled?`<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                   <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                   <button type="button" id="btn-studio-sandbox-pay" class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
                     \u26A1 Simular pagamento aprovado agora (Teste instant\xE2neo)
                   </button>
                 </div>`:""}
        </div>
      </div>
    `,o.querySelector("[data-modal-backdrop]")?.addEventListener("click",i=>{(i.target===i.currentTarget||i.target.closest("[data-close-modal]"))&&m()}),o.querySelector("#btn-copy-pix")?.addEventListener("click",()=>I(a.pixPayload,"C\xF3digo Pix copiado!")),o.querySelector("#input-studio-receipt")?.addEventListener("change",i=>{let s=i.target.files?.[0];if(s){if(s.size>5242880){l("Comprovante deve ter at\xE9 5 MB.","error");return}r=s,o.querySelector("#studio-receipt-label").textContent=`\u2713 ${s.name} (${E(s.size)})`}}),o.querySelector("#form-studio-proof")?.addEventListener("submit",async i=>{i.preventDefault();let s=new FormData(i.currentTarget),d=o.querySelector("#btn-submit-proof");d.disabled=!0,d.textContent="Enviando comprovante...";try{r&&await O({orderId:e.id,kind:"receipt",file:r});let p=await b(`/api/studio/orders/${encodeURIComponent(e.id)}/submit-payment-proof`,{method:"POST",body:JSON.stringify({receiptNote:String(s.get("receiptNote")||"").trim()})});t.activeOrder=p.order,l("Comprovante enviado! Assim que o Gabriel confirmar, seu v\xEDdeo libera em HD."),m(),c()}catch(p){l(p?.message||"Erro ao enviar comprovante.","error"),d.disabled=!1,d.textContent="\u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o"}}),o.querySelector("#btn-studio-sandbox-pay")?.addEventListener("click",async()=>{try{let i=await b(`/api/studio/orders/${encodeURIComponent(e.id)}/sandbox-pay`,{method:"POST",body:JSON.stringify({})});t.activeOrder=i.order,l("Pagamento de teste confirmado! V\xEDdeo final em HD liberado agora!"),m(),c()}catch(i){l(i?.message||"Erro no pagamento de teste.","error")}})}catch(a){l(a?.message||"Erro ao abrir pagamento.","error"),m()}}}function c(){let e=document.getElementById("studio-root");e&&(e.innerHTML=`
    ${K()}
    ${J()}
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

      ${t.tab==="new"?W():G()}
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
  `,oe())}async function w({trackingCode:e,accessKey:o="",contactVerify:a=""}){t.lookupLoading=!0,t.lookupError="",c();try{let r=await b("/api/studio/lookup",{method:"POST",body:JSON.stringify({trackingCode:e,accessKey:o,contactVerify:a})});t.activeOrder=r.order,t.activeSessionToken=r.sessionToken||"",o&&(t.activeAccessKey=o),t.tab="track",T({id:r.order.id,trackingCode:r.order.trackingCode,accessKey:o||t.activeAccessKey,title:r.order.title,organizationName:r.order.organizationName})}catch(r){t.lookupError=r?.message||"Pedido n\xE3o encontrado."}finally{t.lookupLoading=!1,c()}}async function te(){if(!(!t.activeOrder||t.activeOrder.isDemo))try{let e=await b(`/api/studio/orders/${encodeURIComponent(t.activeOrder.id)}`,{method:"GET"});t.activeOrder=e.order,l("Status atualizado!"),c()}catch(e){l(e?.message||"N\xE3o foi poss\xEDvel atualizar agora.","error")}}function oe(){document.getElementById("btn-mobile-menu")?.addEventListener("click",()=>{t.mobileMenuOpen=!t.mobileMenuOpen,c()}),document.querySelectorAll("[data-studio-tab]").forEach(s=>{s.addEventListener("click",()=>{t.tab=s.dataset.studioTab,t.lookupError="",c()})}),document.querySelectorAll('[data-action="open-demo-delivery"]').forEach(s=>{s.addEventListener("click",()=>{t.activeOrder=B,t.tab="track",t.lookupError="",c(),document.getElementById("studio-contract-cta")?.scrollIntoView({behavior:"smooth",block:"center"})})}),document.querySelectorAll("[data-source-mode]").forEach(s=>{s.addEventListener("click",()=>{t.sourceMode=s.dataset.sourceMode,c()})}),document.getElementById("st-wa")?.addEventListener("input",s=>{s.target.value=H(s.target.value)});let o=document.getElementById("input-studio-file"),a=document.getElementById("studio-file-meta"),r=async s=>{if(s){if(s.size>26214400){l('Esse arquivo passa de 25 MB. Troque para a aba "Link Drive / WeTransfer (4K+)"!',"error");return}t.selectedFile=s,t.detectedDuration=await Y(s),a&&(a.textContent=`\u2713 ${s.name} (${E(s.size)}${t.detectedDuration?` \u2022 ${P(t.detectedDuration)}`:""})`,a.classList.remove("hidden"))}};o?.addEventListener("change",s=>r(s.target.files?.[0]));let i=document.getElementById("studio-dropzone");i?.addEventListener("dragover",s=>{s.preventDefault(),i.classList.add("border-[#FF7314]")}),i?.addEventListener("dragleave",()=>i.classList.remove("border-[#FF7314]")),i?.addEventListener("drop",s=>{s.preventDefault(),i.classList.remove("border-[#FF7314]"),r(s.dataTransfer?.files?.[0])}),document.getElementById("form-studio-order")?.addEventListener("submit",async s=>{s.preventDefault();let d=new FormData(s.currentTarget);if(t.sourceMode==="upload"&&!t.selectedFile){l("Selecione um arquivo de v\xEDdeo para enviar (ou escolha a aba de Link).","error");return}let p=document.getElementById("btn-submit-studio"),x=document.getElementById("studio-progress-box"),g=document.getElementById("studio-progress-label"),F=document.getElementById("studio-progress-pct"),k=document.getElementById("studio-progress-bar");t.submitting=!0,p&&(p.disabled=!0,p.textContent="Enviando pedido...");try{let u=await b("/api/studio/orders",{method:"POST",body:JSON.stringify({organizationName:String(d.get("organizationName")||"").trim(),contactName:String(d.get("contactName")||"").trim(),segment:String(d.get("segment")||"Escola / Col\xE9gio"),whatsapp:String(d.get("whatsapp")||"").trim(),email:String(d.get("email")||"").trim(),title:String(d.get("title")||"").trim(),objective:String(d.get("objective")||"autoridade"),format:String(d.get("format")||"reels"),editStyle:String(d.get("editStyle")||"dinamico"),briefingNotes:String(d.get("briefingNotes")||"").trim(),musicPreference:String(d.get("musicPreference")||"").trim(),desiredDate:String(d.get("desiredDate")||"").trim(),urgency:String(d.get("urgency")||"normal"),captionsRequested:d.get("captionsRequested")==="on",rawSourceType:t.sourceMode,rawExternalUrl:t.sourceMode==="link"?String(d.get("rawExternalUrl")||"").trim():"",rawFileName:t.selectedFile?t.selectedFile.name:"",rawMimeType:t.selectedFile?t.selectedFile.type||"video/mp4":"",rawSizeBytes:t.selectedFile?t.selectedFile.size:0,rawDurationSec:t.detectedDuration})});t.activeSessionToken=u.sessionToken||"",t.activeAccessKey=u.accessKey||"";let v=u.order;if(t.sourceMode==="upload"&&t.selectedFile){x?.classList.remove("hidden");let A=await O({orderId:u.id,kind:"raw",file:t.selectedFile,onProgress:(C,q,R)=>{g&&(g.textContent=`Subindo v\xEDdeo bruto (${q}/${R})...`),F&&(F.textContent=`${C}%`),k&&(k.style.width=`${C}%`)}});A.order&&(v=A.order)}t.activeOrder=v,t.selectedFile=null,t.detectedDuration=0,t.tab="track",T({id:u.id,trackingCode:u.trackingCode,accessKey:u.accessKey,title:v.title,organizationName:v.organizationName});let N=`/estudio?codigo=${encodeURIComponent(u.trackingCode)}&chave=${encodeURIComponent(u.accessKey)}`;window.history.replaceState({},"",N),l(`V\xEDdeo enviado! C\xF3digo do pedido: ${u.trackingCode}`)}catch(u){l(u?.message||"Erro ao enviar v\xEDdeo.","error")}finally{t.submitting=!1,c()}}),document.getElementById("form-studio-lookup")?.addEventListener("submit",async s=>{s.preventDefault();let d=new FormData(s.currentTarget);await w({trackingCode:String(d.get("trackingCode")||"").trim(),contactVerify:String(d.get("contactVerify")||"").trim()})}),document.querySelectorAll("[data-open-saved]").forEach(s=>{s.addEventListener("click",async()=>{let d=s.dataset.openSaved,p=t.savedOrders.find(x=>x.trackingCode===d);if(p?.accessKey)await w({trackingCode:p.trackingCode,accessKey:p.accessKey});else{let x=document.getElementById("lk-code");x&&(x.value=d,x.focus())}})}),document.getElementById("btn-refresh-order")?.addEventListener("click",te),document.getElementById("btn-copy-order-link")?.addEventListener("click",s=>{I(s.currentTarget.dataset.link||window.location.href,"Link de acompanhamento copiado!")}),document.getElementById("btn-open-checkout")?.addEventListener("click",M),document.querySelectorAll("[data-studio-play]").forEach(s=>{s.addEventListener("click",()=>ee(s.dataset.studioPlay))}),document.querySelectorAll("[data-studio-download]").forEach(s=>{s.addEventListener("click",()=>j(s.dataset.studioDownload))})}async function ae(){c();try{let r=await fetch("/api/studio/public-config").then(i=>i.json());r&&r.ok&&(t.publicConfig=r,c())}catch{}let e=new URLSearchParams(window.location.search),o=e.get("codigo")||e.get("pedido")||"",a=e.get("chave")||"";if(e.get("demo")==="1"){t.activeOrder=B,t.tab="track",c();return}if(o&&a)await w({trackingCode:o,accessKey:a});else if(o){t.tab="track",c();let r=document.getElementById("lk-code");r&&(r.value=o)}}ae();
