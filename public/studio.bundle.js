var W="https://agencia-yuuki-166693765891.us-east1.run.app",v=typeof window<"u"&&window.location.hostname.endsWith("github.io"),T=v?W:"",m=v?"./":"/",A=v?"./estudio.html":"/estudio",k=v?"./login.html":"/login",C=v?"https://okunogabriel.github.io/agencia-yuuki/logo-yuuki.png":"./logo-yuuki.png";function y(e){let t=String(e||"");return t?/^https?:\/\//i.test(t)?t:`${T}${t.startsWith("/")?t:`/${t}`}`:T}function J(){if(typeof window>"u")return"https://okunogabriel.github.io/agencia-yuuki";if(v){let e=window.location.pathname.replace(/\/[^/]*$/,"");return`${window.location.origin}${e}`}return window.location.origin}function L(e=""){return`${J()}${v?"/estudio.html":"/estudio"}${e?e.startsWith("?")?e:`?${e}`:""}`}var $="https://wa.me/5511989594217",N=550*1024,ye=50*1024*1024,Q=5*1024*1024,R="yuuki_studio_saved_orders_v1",B={enviado:{label:"Recebido pela Yuuki",step:1,cls:"bg-sky-50 text-sky-700 border-sky-200"},em_edicao:{label:"Em edi\xE7\xE3o",step:2,cls:"bg-violet-50 text-violet-800 border-violet-200"},aguardando_pagamento:{label:"Edi\xE7\xE3o pronta \u2014 Aguardando Pix",step:3,cls:"bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]"},pagamento_em_analise:{label:"Comprovante em an\xE1lise",step:3,cls:"bg-amber-50 text-amber-800 border-amber-200"},liberado:{label:"Liberado em HD",step:4,cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},cancelado:{label:"Cancelado",step:0,cls:"bg-slate-100 text-slate-600 border-slate-200"}},Z={matriculas:"Capta\xE7\xE3o de Matr\xEDculas",vendas:"Vendas / Capta\xE7\xE3o de Clientes",autoridade:"Autoridade & Posicionamento",evento:"Evento / Feira / Cobertura",institucional:"Institucional / Apresenta\xE7\xE3o",anuncio:"Criativo p/ An\xFAncio (Ads)"},U={reels:"Reels / TikTok / Shorts (9:16)",youtube:"YouTube / Horizontal (16:9)",stories:"Stories (9:16)",ads:"An\xFAncio / Tr\xE1fego Pago"},z={dinamico:"Din\xE2mico c/ legendas",cinematografico:"Cinematogr\xE1fico",direto:"Direto ao ponto",trend:"Trend / Viral"},X=["Escola / Col\xE9gio","Cursinho / Faculdade","Empresa / Neg\xF3cio","Professor / Criador","Outro"];function M(){return{organizationName:"",contactName:"",segment:"Escola / Col\xE9gio",whatsapp:"",email:"",rawExternalUrl:"",title:"",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"",musicPreference:"",desiredDate:"",urgency:"normal",captionsRequested:!0}}function q(){let e=Date.now();return{id:"demo-order",isDemo:!0,trackingCode:"YUK-2026DM",organizationName:"Sua Institui\xE7\xE3o ou Empresa",contactName:"Visitante Demonstra\xE7\xE3o",segment:"Escola / Col\xE9gio",title:"Reel Institucional \u2014 Exemplo de Entrega Liberada em HD",objective:"matriculas",format:"reels",editStyle:"dinamico",briefingNotes:"Exemplo real de como seu v\xEDdeo final aparece ap\xF3s a confirma\xE7\xE3o do pagamento no Pix, j\xE1 com download em alta qualidade, confirma\xE7\xE3o de recebimento e condi\xE7\xE3o especial para fechar contrato mensal.",captionsRequested:!0,musicPreference:"Trilha moderna e envolvente",desiredDate:"",urgency:"normal",rawSourceType:"upload",rawFileName:"video_bruto_exemplo.mp4",rawSizeBytes:124e5,rawUploadComplete:!0,rawDurationSec:42,hasFinalVideo:!0,finalSourceType:"upload",finalFileName:"Yuuki_Edicao_Final_HD.mp4",finalSizeBytes:108e5,hasPreviewVideo:!0,adminNotes:"Edi\xE7\xE3o conclu\xEDda com cortes din\xE2micos, tratamento de cor, \xE1udio limpo e legendas no padr\xE3o Yuuki!",status:"liberado",priceCents:12e3,paymentStatus:"pago",paymentLink:"",pixTxId:"YUK2026DM",receiptNote:"Pix confirmado.",hasReceiptFile:!1,createdAtMs:e-3600*1e3*6,finalUploadedAtMs:e-3600*1e3,releasedAtMs:e-600*1e3,deliveryConfirmedAtMs:null,deliveryFeedback:""}}var r={tab:"new",publicConfig:{defaultPriceCents:12e3,expressPriceCents:18e3,maxDirectUploadMb:50,pixEnabled:!0,sandboxInstantPayEnabled:!1,emailNotificationsEnabled:!1},sourceMode:"upload",draft:M(),selectedFile:null,detectedDuration:0,fileError:"",formError:"",invalidField:"",submitting:!1,lookupLoading:!1,lookupError:"",showLookupForm:!1,justSubmitted:!1,lastEmailSent:!1,confirmingDelivery:!1,activeOrder:null,activeSessionToken:"",activeAccessKey:"",savedOrders:re(),mobileMenuOpen:!1};function i(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function E(e){return(Number(e||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function P(e){let t=Number(e||0);return t?t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`:""}function ee(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return"";let[t,o,a]=e.split("-");return`${a}/${o}/${t}`}function S(e){if(!e||!Number.isFinite(Number(e)))return"";try{return new Date(Number(e)).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}}function _(e){let t=String(e||"").trim();return t?(!/^https?:\/\//i.test(t)&&/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(t)&&(t=`https://${t}`),t):""}function te(e){let t=_(e);if(!t)return!1;try{let o=new URL(t);return o.protocol==="https:"||o.protocol==="http:"}catch{return!1}}function oe(e){let t=String(e||"").replace(/\D/g,"").slice(0,11);return t.length<=2?t:t.length<=6?`(${t.slice(0,2)}) ${t.slice(2)}`:t.length<=10?`(${t.slice(0,2)}) ${t.slice(2,6)}-${t.slice(6)}`:`(${t.slice(0,2)}) ${t.slice(2,7)}-${t.slice(7)}`}function re(){try{let e=localStorage.getItem(R),t=JSON.parse(e||"[]");return Array.isArray(t)?t.slice(0,12):[]}catch{return[]}}function H({id:e,trackingCode:t,accessKey:o,title:a,organizationName:s}){let n=[{id:e,trackingCode:t,accessKey:o||"",title:a,organizationName:s,savedAt:Date.now()},...r.savedOrders.filter(c=>c.trackingCode!==t)].slice(0,12);r.savedOrders=n;try{localStorage.setItem(R,JSON.stringify(n))}catch{}}function l(e,t="success"){let o=document.getElementById("toast-root");if(!o)return;let a=document.createElement("div"),s=t==="error"?"bg-red-50 text-red-800 border-red-200":t==="info"?"bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]":"bg-[#131316] text-white border-[#27272A]";a.className=`pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium transition-all ${s}`,a.textContent=e,o.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",setTimeout(()=>a.remove(),250)},4500)}function w(){let e=document.getElementById("modal-root");e&&(e.innerHTML=""),document.body.style.overflow=""}function V(){let e={};return r.activeSessionToken&&(e["x-studio-token"]=r.activeSessionToken),r.activeAccessKey&&(e["x-studio-key"]=r.activeAccessKey),e}async function x(e,t={}){let o=await fetch(y(e),{...t,headers:{"Content-Type":"application/json",...V(),...t.headers||{}}}),a=await o.json().catch(()=>({}));if(!o.ok)throw new Error(a.error||`Erro na requisi\xE7\xE3o (${o.status}).`);return a}async function I({orderId:e,kind:t,file:o,index:a,totalChunks:s}){let n=a*N,c=Math.min(o.size,n+N),u=await o.slice(n,c).arrayBuffer(),b=await fetch(y(`/api/studio/orders/${encodeURIComponent(e)}/chunk?kind=${encodeURIComponent(t)}&index=${a}&total=${s}`),{method:"POST",headers:{"Content-Type":"application/octet-stream",...V()},body:u}),f=await b.json().catch(()=>({}));if(!b.ok)throw new Error(f.error||`Erro ao enviar parte ${a+1}/${s}.`);return f}async function ae({orderId:e,kind:t,file:o,onProgress:a}){let s=Math.max(1,Math.ceil(o.size/N)),n=0,c=()=>{n+=1,a&&a(Math.round(n/s*100),n,s)};if(await I({orderId:e,kind:t,file:o,index:0,totalChunks:s}),c(),s>1){let u=1,b=Math.min(3,s-1),f=async()=>{for(;u<s;){let p=u;u+=1,await I({orderId:e,kind:t,file:o,index:p,totalChunks:s}),c()}};await Promise.all(Array.from({length:b},()=>f()))}return x(`/api/studio/orders/${encodeURIComponent(e)}/complete-upload`,{method:"POST",body:JSON.stringify({kind:t,fileName:o.name,mimeType:o.type||(t==="receipt"?"image/png":"video/mp4")})})}async function D(e,t){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(e);else{let o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),o.remove()}l(t)}catch{l("N\xE3o foi poss\xEDvel copiar automaticamente.","error")}}function se(){let e=`${$}?text=${encodeURIComponent("Ol\xE1 Gabriel! Vim pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki e gostaria de tirar uma d\xFAvida.")}`;return`
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a href="${m}" class="flex items-center gap-2.5 shrink-0" aria-label="Yuuki \u2014 P\xE1gina inicial">
          <img src="${C}" alt="Logo Yuuki" class="h-10 sm:h-11 w-auto object-contain" />
        </a>

        <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#475569]">
          <a href="${m}#servicos" class="hover:text-[#FF7314] transition-colors">Servi\xE7os</a>
          <a href="${m}#vitrine-reels" class="hover:text-[#FF7314] transition-colors">Vitrine de Reels</a>
          <a href="${m}#simulador" class="hover:text-[#FF7314] transition-colors">Simulador</a>
          <a href="${A}" class="text-[#FF7314] font-extrabold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-[#FF7314] after:rounded-full">
            Est\xFAdio de Edi\xE7\xF5es
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <a href="${k}"
             class="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors">
            Login
          </a>
          <a href="${e}" target="_blank" rel="noopener noreferrer"
             class="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25">
            <span>WhatsApp</span>
          </a>
          <button type="button" id="btn-mobile-menu" aria-label="Menu"
            class="lg:hidden p-2 rounded-xl text-[#475569] hover:bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            \u2630
          </button>
        </div>
      </div>

      ${r.mobileMenuOpen?`<div class="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-2 text-sm font-semibold">
               <a href="${m}" class="block py-2 text-[#475569] hover:text-[#FF7314]">Site Principal</a>
               <a href="${m}#vitrine-reels" class="block py-2 text-[#475569] hover:text-[#FF7314]">Vitrine de Reels</a>
               <a href="${m}#simulador" class="block py-2 text-[#475569] hover:text-[#FF7314]">Simulador de Payback</a>
               <a href="${A}" class="block py-2 text-[#FF7314] font-extrabold">Est\xFAdio de Edi\xE7\xF5es</a>
               <a href="${k}" class="block py-2 text-[#0F172A] border-t border-[#E2E8F0] pt-3">\xC1rea do Cliente (Contratos Mensais) \u2192</a>
             </div>`:""}
    </header>
  `}function ie(){let e=E(r.publicConfig.defaultPriceCents),t=E(r.publicConfig.expressPriceCents);return`
    <section class="relative overflow-hidden bg-white border-b border-[#FFD7BA]/70">
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-56 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
      <img src="${C}" alt="" aria-hidden="true"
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
            Envie o link do seu v\xEDdeo bruto. N\xF3s editamos no padr\xE3o <span class="text-[#FF7314]">Yuuki</span> e voc\xEA paga s\xF3 na libera\xE7\xE3o.
          </h1>
          <p class="text-sm sm:text-base text-[#475569] leading-relaxed">
            Precisa de uma <strong>edi\xE7\xE3o avulsa (freelance)</strong> r\xE1pida e profissional para Reels, campanha ou v\xEDdeo institucional? Envie o link do material bruto (qualidade original, sem compress\xE3o) com um mini-briefing, assista \xE0 pr\xE9via editada e libere o download final em HD via Pix.
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm">
            <span class="px-3.5 py-2 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#9A3412] font-bold">
              Edi\xE7\xE3o Padr\xE3o: <strong class="text-[#FF7314]">${i(e)}</strong>
            </span>
            <span class="px-3.5 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] font-bold">
              Urgente / Expressa: <strong class="text-[#0F172A]">${i(t)}</strong>
            </span>
            <span class="text-xs text-[#64748B]">J\xE1 \xE9 cliente mensal? <a href="${k}" class="font-bold text-[#FF7314] hover:underline">Acesse a \xC1rea do Cliente \u2192</a></span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display font-extrabold flex items-center justify-center shrink-0">1</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Envie o link + mini-briefing</h2>
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Cole o link do Google Drive, WeTransfer ou Dropbox para manter 100% da qualidade original.</p>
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
  `}function F(e){return r.invalidField===e?"border-red-500 ring-2 ring-red-200 bg-red-50/30":"border-[#E2E8F0] bg-[#F8FAFC]"}function ne(){let e=E(r.publicConfig.defaultPriceCents),t=E(r.publicConfig.expressPriceCents),o=r.draft;return`
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form id="form-studio-order" novalidate class="lg:col-span-8 bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-5 sm:p-8 space-y-6">
        <div class="pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">Enviar v\xEDdeo avulso para edi\xE7\xE3o</h2>
          <p class="text-xs sm:text-sm text-[#64748B] mt-1">Preencha seus dados, cole o link do material bruto (qualidade original) e conte como deseja a edi\xE7\xE3o. Voc\xEA receber\xE1 na hora a confirma\xE7\xE3o e seu protocolo.</p>
        </div>

        <div class="space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">1. Dados da institui\xE7\xE3o ou empresa</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label for="st-org" class="block text-xs font-bold text-[#0F172A] mb-1">Institui\xE7\xE3o / Empresa *</label>
              <input id="st-org" name="organizationName" type="text" maxlength="120" value="${i(o.organizationName)}" placeholder="Ex: Col\xE9gio Canad\xE1 / Cl\xEDnica Vida"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("organizationName")}" />
            </div>
            <div>
              <label for="st-contact" class="block text-xs font-bold text-[#0F172A] mb-1">Seu Nome *</label>
              <input id="st-contact" name="contactName" type="text" maxlength="100" value="${i(o.contactName)}" placeholder="Ex: Mariana Silva"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("contactName")}" />
            </div>
            <div>
              <label for="st-segment" class="block text-xs font-bold text-[#0F172A] mb-1">Segmento</label>
              <select id="st-segment" name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none">
                ${X.map(a=>`<option value="${i(a)}" ${o.segment===a?"selected":""}>${i(a)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-wa" class="block text-xs font-bold text-[#0F172A] mb-1">WhatsApp com DDD *</label>
              <input id="st-wa" name="whatsapp" type="tel" maxlength="30" value="${i(o.whatsapp)}" placeholder="(11) 99999-9999"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("whatsapp")}" />
            </div>
            <div class="sm:col-span-2">
              <label for="st-email" class="block text-xs font-bold text-[#0F172A] mb-1">E-mail para acompanhamento *</label>
              <input id="st-email" name="email" type="email" maxlength="160" value="${i(o.email)}" placeholder="contato@suaempresa.com.br"
                class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("email")}" />
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">2. Link do v\xEDdeo bruto (sem perda de qualidade)</p>
            <span class="px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] text-[10px] font-bold">
              Qualidade original 4K / Sem limite de tamanho
            </span>
          </div>

          <div id="studio-link-box" class="p-4 rounded-2xl bg-[#FFF5EE]/45 border border-[#FFD7BA] space-y-2.5">
            <label for="st-raw-url" class="block text-xs font-bold text-[#0F172A]">
              Cole o link da pasta ou arquivo bruto (Google Drive, WeTransfer, Dropbox, OneDrive ou iCloud) *
            </label>
            <input id="st-raw-url" name="rawExternalUrl" type="text" value="${i(o.rawExternalUrl)}" placeholder="https://drive.google.com/drive/folders/..."
              class="w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("rawExternalUrl")}" />
            <p class="text-[11px] text-[#475569] leading-relaxed">
              Recebemos apenas por link para preservar <strong>100% da qualidade original</strong> da sua grava\xE7\xE3o, sem compress\xE3o. No Google Drive, lembre de liberar como <em>"Qualquer pessoa com o link pode visualizar"</em>.
            </p>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">3. Mini-briefing da edi\xE7\xE3o</p>
          <div>
            <label for="st-title" class="block text-xs font-bold text-[#0F172A] mb-1">T\xEDtulo do v\xEDdeo *</label>
            <input id="st-title" name="title" type="text" maxlength="140" value="${i(o.title)}" placeholder="Ex: Reel apresentando o novo espa\xE7o da escola"
              class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("title")}" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-obj" class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
              <select id="st-obj" name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(Z).map(([a,s])=>`<option value="${a}" ${o.objective===a?"selected":""}>${s}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-fmt" class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
              <select id="st-fmt" name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(U).map(([a,s])=>`<option value="${a}" ${o.format===a?"selected":""}>${s}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="st-style" class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edi\xE7\xE3o</label>
              <select id="st-style" name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(z).map(([a,s])=>`<option value="${a}" ${o.editStyle===a?"selected":""}>${s}</option>`).join("")}
              </select>
            </div>
          </div>

          <div>
            <label for="st-notes" class="block text-xs font-bold text-[#0F172A] mb-1">Sobre o que \xE9 o v\xEDdeo e o que voc\xEA quer na edi\xE7\xE3o? *</label>
            <textarea id="st-notes" name="briefingNotes" rows="3" maxlength="1500"
              placeholder="Ex: Quero cortes din\xE2micos tirando pausas, legenda chamativa com as cores da minha marca e chamada final convidando para o WhatsApp."
              class="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none ${F("briefingNotes")}">${i(o.briefingNotes)}</textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="st-music" class="block text-xs font-bold text-[#0F172A] mb-1">M\xFAsica / Refer\xEAncia</label>
              <input id="st-music" name="musicPreference" type="text" maxlength="160" value="${i(o.musicPreference)}" placeholder="Opcional"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-date" class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
              <input id="st-date" name="desiredDate" type="date" value="${i(o.desiredDate)}"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div class="sm:col-span-2">
              <span class="block text-xs font-bold text-[#0F172A] mb-1.5">Prioridade</span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label class="cursor-pointer">
                  <input type="radio" name="urgency" value="normal" ${o.urgency!=="urgente"?"checked":""} class="peer sr-only" />
                  <div class="px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#FFD7BA] hover:bg-[#FFF5EE] peer-checked:bg-[#FF7314] peer-checked:text-white peer-checked:border-[#FF7314] peer-checked:shadow-sm transition-all flex items-center justify-between gap-2">
                    <span class="text-xs sm:text-sm font-bold">Padr\xE3o</span>
                    <span class="text-xs sm:text-sm font-extrabold">${i(e)}</span>
                  </div>
                </label>
                <label class="cursor-pointer">
                  <input type="radio" name="urgency" value="urgente" ${o.urgency==="urgente"?"checked":""} class="peer sr-only" />
                  <div class="px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#FFD7BA] hover:bg-[#FFF5EE] peer-checked:bg-[#FF7314] peer-checked:text-white peer-checked:border-[#FF7314] peer-checked:shadow-sm transition-all flex items-center justify-between gap-2">
                    <span class="text-xs sm:text-sm font-bold">\u26A1 Urgente / Expressa</span>
                    <span class="text-xs sm:text-sm font-extrabold">${i(t)}</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <label class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <input name="captionsRequested" type="checkbox" ${o.captionsRequested?"checked":""} class="w-4 h-4 accent-[#FF7314]" />
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Incluir legendas din\xE2micas na edi\xE7\xE3o</span>
          </label>
        </div>

        ${r.formError?`<div id="studio-form-error" role="alert" class="p-4 rounded-2xl bg-red-50 border-2 border-red-300 text-red-800 text-xs sm:text-sm font-bold flex items-start gap-2.5">
                 <span class="text-base leading-none shrink-0">\u26A0\uFE0F</span>
                 <span>${i(r.formError)}</span>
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

        <button id="btn-submit-studio" type="submit" ${r.submitting?"disabled":""}
          class="btn-shine w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 cursor-pointer flex items-center justify-center gap-2">
          <span>${r.submitting?"Enviando seu v\xEDdeo...":"Enviar V\xEDdeo para o Est\xFAdio Yuuki \u2192"}</span>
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
  `}function j(e=!1){return`
    <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="font-display ${e?"text-base sm:text-lg":"text-lg sm:text-xl"} font-extrabold text-[#0F172A]">
            ${e?"Consultar outro pedido pelo c\xF3digo":"Acompanhar pedido, pagar Pix ou baixar v\xEDdeo em HD"}
          </h2>
          <p class="text-xs sm:text-sm text-[#64748B]">Informe o c\xF3digo recebido no envio + seu e-mail ou os 4 \xFAltimos d\xEDgitos do WhatsApp.</p>
        </div>
        ${e?'<button type="button" id="btn-toggle-lookup" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] cursor-pointer shrink-0">Fechar</button>':""}
      </div>

      ${r.lookupError?`<div role="alert" class="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">${i(r.lookupError)}</div>`:""}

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
          <button type="submit" ${r.lookupLoading?"disabled":""}
            class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-bold shadow-sm cursor-pointer">
            ${r.lookupLoading?"Buscando...":"Abrir Pedido"}
          </button>
        </div>
      </form>

      ${r.savedOrders.length>0?`<div class="pt-3 border-t border-[#E2E8F0] space-y-2">
               <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Seus pedidos recentes neste navegador</p>
               <div class="flex flex-wrap gap-2">
                 ${r.savedOrders.map(t=>`
                       <button type="button" data-open-saved="${i(t.trackingCode)}"
                         class="px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${r.activeOrder?.trackingCode===t.trackingCode?"bg-[#FF7314] text-white border-[#FF7314]":"bg-[#FFF5EE] text-[#9A3412] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white"}">
                         <span class="font-mono">${i(t.trackingCode)}</span> &bull; ${i(t.title)}
                       </button>
                     `).join("")}
               </div>
             </div>`:""}
    </div>
  `}function de(){return r.activeOrder?`
    <div class="space-y-6">
      ${ue(r.activeOrder)}

      ${r.showLookupForm?j(!0):`<div class="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
               <div class="flex flex-wrap items-center gap-2">
                 <span class="text-xs font-semibold text-[#64748B]">Quer consultar outro pedido ou enviar um novo v\xEDdeo?</span>
                 ${r.savedOrders.length>1?r.savedOrders.filter(e=>e.trackingCode!==r.activeOrder?.trackingCode).slice(0,3).map(e=>`
                             <button type="button" data-open-saved="${i(e.trackingCode)}"
                               class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] text-[11px] font-bold hover:bg-[#FF7314] hover:text-white cursor-pointer">
                               <span class="font-mono">${i(e.trackingCode)}</span>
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
  `:`<div class="space-y-6">${j(!1)}</div>`}function le(e){let t=(B[e]||B.enviado).step;return`
    <div class="grid grid-cols-4 gap-2">
      ${["1. Recebido","2. Em edi\xE7\xE3o","3. Pr\xE9via & Pix","4. Liberado em HD"].map((a,s)=>{let n=t>=s+1,c=t===s+1;return`
            <div class="space-y-1.5">
              <div class="h-2 rounded-full ${n?s===3?"bg-emerald-500":"bg-[#FF7314]":"bg-[#E2E8F0]"}"></div>
              <p class="text-[10px] sm:text-xs font-bold leading-tight ${c?"text-[#0F172A]":n?"text-[#64748B]":"text-[#94A3B8]"}">${a}</p>
            </div>
          `}).join("")}
    </div>
  `}function ce(e){let t=`${$}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de receber a edi\xE7\xE3o do v\xEDdeo "${e.title}" (${e.trackingCode}) pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki, curti muito o resultado e quero conhecer os planos de contrato mensal para ${e.organizationName}!`)}`;return`
    <section id="studio-contract-cta" class="relative overflow-hidden rounded-3xl bg-white border-2 border-[#FF7314] shadow-xl shadow-orange-950/10 p-6 sm:p-8 space-y-6">
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-[#FFF5EE] blur-2xl opacity-90 pointer-events-none"></div>
      <img src="${C}" alt="" aria-hidden="true"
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
          Em vez de contratar edi\xE7\xF5es avulsas toda vez que precisar postar, <strong>${i(e.organizationName)}</strong> pode ter um plano mensal com a Yuuki \u2014 com produ\xE7\xE3o recorrente de Reels, calend\xE1rio editorial organizado e seu pr\xF3prio acesso \xE0 <strong>\xC1rea do Cliente</strong>.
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
        <a href="${t}" target="_blank" rel="noopener noreferrer"
           class="btn-shine inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] text-white font-display font-extrabold text-sm sm:text-base shadow-lg shadow-[#FF7314]/30 transition-all">
          <span>Quero fechar um contrato mensal com a Yuuki \u2192</span>
        </a>
        <a href="${m}#simulador"
           class="inline-flex items-center justify-center px-5 py-4 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-[#0F172A] hover:text-[#FF7314] font-bold text-sm transition-colors">
          Simular retorno do plano mensal
        </a>
      </div>
    </section>
  `}function pe(e,t){let o=S(e.createdAtMs||Date.now()),a=e.rawSourceType==="link"?"Link externo (Drive / WeTransfer) recebido":`${e.rawFileName||"video-bruto.mp4"}${e.rawSizeBytes?` (${P(e.rawSizeBytes)})`:""}`,s=`${$}?text=${encodeURIComponent(`Ol\xE1 Gabriel! Acabei de enviar o v\xEDdeo "${e.title}" pelo Est\xFAdio de Edi\xE7\xF5es da Yuuki. C\xF3digo do pedido: ${e.trackingCode}.`)}`;return`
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
              Recebido em <strong>${i(o)}</strong> \u2014 seu pedido j\xE1 aparece em tempo real no painel da equipe Yuuki para iniciarmos a edi\xE7\xE3o.
            </p>
            ${r.lastEmailSent?`<p class="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-700/70 border border-white/25 rounded-full px-3 py-1 mt-1">
                     \u2709\uFE0F E-mail de confirma\xE7\xE3o com seu link de monitoramento enviado para sua caixa de entrada!
                   </p>`:""}
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-white/15 border border-white/25 text-center md:text-right shrink-0">
          <p class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-100">Protocolo do Pedido</p>
          <p class="font-mono text-2xl font-extrabold tracking-wider">${i(e.trackingCode)}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/10 border border-white/20 rounded-2xl p-4 text-xs sm:text-sm">
        <div>
          <p class="text-emerald-100 text-[11px] font-bold uppercase tracking-wider">Material recebido</p>
          <p class="font-bold break-all mt-0.5">\u2713 ${i(a)}</p>
        </div>
        <div>
          <p class="text-emerald-100 text-[11px] font-bold uppercase tracking-wider">Institui\xE7\xE3o / T\xEDtulo</p>
          <p class="font-bold mt-0.5">${i(e.organizationName)} \u2014 ${i(e.title)}</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <button type="button" data-copy-code="${i(e.trackingCode)}"
          class="px-4 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs sm:text-sm font-extrabold cursor-pointer shadow-sm">
          \u{1F4CB} Copiar c\xF3digo (${i(e.trackingCode)})
        </button>
        <button type="button" id="btn-copy-confirm-link" data-link="${i(t)}"
          class="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 border border-white/25 text-white text-xs sm:text-sm font-bold cursor-pointer">
          \u{1F517} Copiar link de acompanhamento
        </button>
        <a href="${s}" target="_blank" rel="noopener noreferrer"
          class="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
          Avisar o Gabriel no WhatsApp \u2192
        </a>
      </div>
    </section>
  `}function ue(e){let t=B[e.status]||B.enviado,o=e.status==="liberado"&&(e.paymentStatus==="pago"||e.paymentStatus==="isento"),a=E(e.priceCents),s=r.activeAccessKey?L(`codigo=${encodeURIComponent(e.trackingCode)}&chave=${encodeURIComponent(r.activeAccessKey)}`):L(`codigo=${encodeURIComponent(e.trackingCode)}`),n=S(e.createdAtMs),c=S(e.releasedAtMs),u=S(e.deliveryConfirmedAtMs);return`
    <div class="space-y-6">
      ${r.justSubmitted&&!e.isDemo?pe(e,s):""}

      ${e.isDemo?`<div class="p-4 rounded-2xl bg-[#131316] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
               <div class="flex items-center gap-2">
                 <span class="w-2 h-2 rounded-full bg-[#FF7314] shrink-0"></span>
                 <span><strong>Modo Demonstra\xE7\xE3o:</strong> veja abaixo a confirma\xE7\xE3o de entrega em HD, o bot\xE3o de confirmar recebimento e o CTA de contrato mensal.</span>
               </div>
               <button type="button" data-studio-tab="new" class="px-3.5 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-bold cursor-pointer shrink-0">
                 Enviar um v\xEDdeo real \u2192
               </button>
             </div>`:""}

      <article class="bg-white rounded-3xl border ${o?"border-emerald-300":"border-[#FFD7BA]"} shadow-sm p-5 sm:p-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-2 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-mono font-extrabold">${i(e.trackingCode)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold border ${t.cls}">${t.label}</span>
              <span class="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#475569]">${i(U[e.format]||e.format)}</span>
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug break-words">${i(e.title)}</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">
              <strong>${i(e.organizationName)}</strong> &bull; Respons\xE1vel: ${i(e.contactName)}
              ${n?` &bull; Enviado em <strong>${i(n)}</strong>`:""}
              ${e.desiredDate?` &bull; Prazo: <strong>${i(ee(e.desiredDate))}</strong>`:""}
            </p>
          </div>

          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div class="p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-right">
              <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Investimento</p>
              <p class="font-display text-xl font-extrabold text-[#FF7314]">${i(a)}</p>
            </div>
            ${e.isDemo?"":`<div class="flex items-center gap-1.5">
                     <button type="button" id="btn-refresh-order" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">\u21BB Atualizar</button>
                     <button type="button" id="btn-copy-order-link" data-link="${i(s)}" class="px-3 py-1.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#C2410C] hover:bg-[#FF7314] hover:text-white cursor-pointer">Copiar link</button>
                   </div>`}
          </div>
        </div>

        ${le(e.status)}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-6 space-y-3">
            <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">\u2713 Material bruto entregue \xE0 Yuuki</p>
                <p class="text-xs font-bold text-emerald-950 mt-0.5 break-all">
                  ${e.rawSourceType==="link"?"Link externo recebido e vinculado ao pedido":`${i(e.rawFileName||"video-bruto.mp4")}${e.rawSizeBytes?` \u2022 ${P(e.rawSizeBytes)}`:""}`}
                </p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shrink-0">Recebido</span>
            </div>

            <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing enviado</p>
              <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${i(e.briefingNotes)}</p>
              <p class="text-[11px] text-[#64748B] pt-1">
                Estilo: <strong>${i(z[e.editStyle]||e.editStyle)}</strong>
                ${e.captionsRequested?" \u2022 Com legendas":""}
                ${e.musicPreference?` \u2022 M\xFAsica/Ref: ${i(e.musicPreference)}`:""}
              </p>
            </div>

            ${e.adminNotes?`<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                     <span class="font-extrabold text-[#C2410C]">Mensagem da Yuuki:</span> ${i(e.adminNotes)}
                   </div>`:""}
          </div>

          <div class="lg:col-span-6">
            ${o?`<div class="h-full p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-4">
                     <div class="space-y-1.5">
                       <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">\u2713 V\xEDdeo Entregue \u2014 Liberado em HD</span>
                       <h3 class="font-display text-lg font-extrabold text-emerald-950">Seu v\xEDdeo final editado est\xE1 pronto!</h3>
                       <p class="text-xs sm:text-sm text-emerald-900">
                         Assista abaixo ou baixe o arquivo final em alta qualidade sem marca d'\xE1gua.${c?` Liberado em <strong>${i(c)}</strong>.`:""}
                       </p>
                       ${e.finalFileName?`<p class="text-xs font-bold text-emerald-950 pt-1 break-all">${i(e.finalFileName)}${e.finalSizeBytes?` \u2022 ${P(e.finalSizeBytes)}`:""}</p>`:""}
                     </div>

                     <div class="space-y-2">
                       ${e.isDemo?'<div class="p-3 rounded-xl bg-white border border-emerald-200 text-xs font-semibold text-emerald-800">No pedido real, os bot\xF5es abaixo reproduzem e baixam o arquivo final em HD liberado pelo servidor.</div>':`${e.hasFinalVideo&&e.finalSourceType==="upload"?'<button type="button" data-studio-play="final" class="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir V\xEDdeo Final em HD</button>':""}
                              ${e.hasFinalVideo?'<button type="button" data-studio-download="final" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md cursor-pointer">\u2193 Baixar V\xEDdeo Final em HD</button>':'<p class="text-xs font-semibold text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento confirmado! A equipe Yuuki est\xE1 subindo o arquivo final.</p>'}`}
                     </div>

                     <div id="studio-delivery-confirmation-box" class="pt-3 border-t border-emerald-200">
                       ${e.deliveryConfirmedAtMs?`<div class="p-3.5 rounded-xl bg-white border-2 border-emerald-400 space-y-1">
                                <p class="text-xs font-extrabold text-emerald-700">\u2705 Recebimento da entrega confirmado!</p>
                                <p class="text-[11px] text-emerald-900">Confirmado em <strong>${i(u||"agora")}</strong> \u2014 aviso enviado para a equipe Yuuki.</p>
                                ${e.deliveryFeedback?`<p class="text-xs text-[#0F172A] italic pt-1">"${i(e.deliveryFeedback)}"</p>`:""}
                              </div>`:`<form id="form-confirm-delivery" class="p-3.5 rounded-xl bg-white border border-emerald-200 space-y-2.5">
                                <p class="text-xs font-extrabold text-emerald-950">Recebeu e conferiu o v\xEDdeo final?</p>
                                <input name="deliveryFeedback" type="text" maxlength="600" placeholder="Opcional: deixe um coment\xE1rio r\xE1pido sobre a edi\xE7\xE3o"
                                  class="w-full px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs focus:bg-white focus:border-emerald-500 focus:outline-none" />
                                <button type="submit" ${r.confirmingDelivery?"disabled":""}
                                  class="w-full py-2.5 px-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer">
                                  ${r.confirmingDelivery?"Confirmando entrega...":"\u2713 Confirmar recebimento do v\xEDdeo entregue"}
                                </button>
                              </form>`}
                     </div>
                   </div>`:e.status==="pagamento_em_analise"?`<div class="h-full p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-4">
                       <div class="space-y-1.5">
                         <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">\u23F3 Comprovante recebido</span>
                         <h3 class="font-display text-lg font-extrabold text-amber-950">Confirmando seu pagamento...</h3>
                         <p class="text-xs sm:text-sm text-amber-900">Assim que o Gabriel confirmar o Pix de <strong>${i(a)}</strong>, esta tela libera automaticamente o download em HD.</p>
                         ${e.receiptNote?`<p class="text-xs bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${i(e.receiptNote)}</p>`:""}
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
                           <p class="text-xs sm:text-sm text-[#475569]">Confira a pr\xE9via e realize o pagamento de <strong class="text-[#FF7314]">${i(a)}</strong> via Pix para liberar o download em HD sem marca d'\xE1gua.</p>
                         </div>
                         <div class="space-y-2">
                           ${e.hasPreviewVideo?`<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-[#FFD7BA] hover:border-[#FF7314] text-[#0F172A] hover:text-[#FF7314] text-xs sm:text-sm font-bold cursor-pointer">\u25B6 Assistir Pr\xE9via (com marca d'\xE1gua)</button>`:""}
                           <button type="button" id="btn-open-checkout" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-extrabold shadow-md shadow-[#FF7314]/25 cursor-pointer">
                             Pagar ${i(a)} no Pix e Liberar HD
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
                           <p class="text-xs sm:text-sm text-[#64748B]">Guarde seu c\xF3digo <strong class="font-mono text-[#0F172A]">${i(e.trackingCode)}</strong>. Assim que a edi\xE7\xE3o finalizar, avisaremos no seu WhatsApp e a pr\xE9via + Pix aparecer\xE3o aqui.</p>
                         </div>
                         <div class="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-between text-xs">
                           <span class="text-[#64748B]">Arquivo final HD</span>
                           <span class="font-bold text-[#94A3B8]">\u{1F512} Liberado ap\xF3s edi\xE7\xE3o e Pix</span>
                         </div>
                       </div>`}
          </div>
        </div>
      </article>

      ${o?ce(e):""}
    </div>
  `}async function me(e){let t=r.activeOrder;if(!(!t||t.isDemo))try{let o=await x(`/api/studio/orders/${encodeURIComponent(t.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!1})});if(o.sourceType==="link"&&o.externalUrl){window.open(o.externalUrl,"_blank","noopener,noreferrer");return}let a=document.getElementById("modal-root");if(!a)return;document.body.style.overflow="hidden";let s=e==="preview";if(a.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-3xl p-4 sm:p-6 my-auto space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${s?"bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314]":"bg-emerald-50 border border-emerald-200 text-emerald-700"}">${s?"\u{1F512} Pr\xE9via Protegida":"\u2713 V\xEDdeo Final em HD"}</span>
              <h3 class="mt-1 font-display text-lg font-extrabold text-[#0F172A]">${i(t.title)}</h3>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">\u2715</button>
          </div>
          <div class="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center select-none" oncontextmenu="return false">
            <video id="studio-player" src="${i(y(o.url))}" controls ${s?'controlsList="nodownload noplaybackrate" disablePictureInPicture':""} playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
            ${s?`<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                     <div class="rotate-[-22deg] text-center space-y-3 opacity-50">
                       <p class="font-display text-xl sm:text-3xl font-extrabold tracking-widest text-white">PR\xC9VIA YUUKI</p>
                       <p class="text-xs font-bold uppercase tracking-wider text-[#FF7314] bg-black/55 px-4 py-1 rounded-full">Liberado em HD ap\xF3s pagamento</p>
                     </div>
                   </div>`:""}
          </div>
          ${s?`<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                   <p class="text-xs text-[#0F172A]">Pr\xE9via com marca d'\xE1gua (at\xE9 15s). Pague via Pix para liberar o v\xEDdeo completo em HD.</p>
                   <button type="button" id="btn-player-pay" class="px-4 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer shrink-0">Pagar e Liberar HD \u2192</button>
                 </div>`:`<div class="flex justify-end">
                   <button type="button" id="btn-player-dl" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold cursor-pointer">\u2193 Baixar V\xEDdeo em HD</button>
                 </div>`}
        </div>
      </div>
    `,a.querySelector("[data-modal-backdrop]")?.addEventListener("click",n=>{(n.target===n.currentTarget||n.target.closest("[data-close-modal]"))&&w()}),s){let n=a.querySelector("#studio-player");n?.addEventListener("timeupdate",()=>{n.duration>18&&n.currentTime>15&&(n.pause(),n.currentTime=0,l("Pr\xE9via limitada a 15s. Pague via Pix para liberar o v\xEDdeo completo em HD!","info"))}),a.querySelector("#btn-player-pay")?.addEventListener("click",()=>{w(),G()})}else a.querySelector("#btn-player-dl")?.addEventListener("click",()=>Y(e))}catch(o){l(o?.message||"Erro ao abrir player.","error")}}async function Y(e){let t=r.activeOrder;if(!(!t||t.isDemo))try{let o=await x(`/api/studio/orders/${encodeURIComponent(t.id)}/access-token`,{method:"POST",body:JSON.stringify({kind:e,download:!0})});if(o.sourceType==="link"&&o.externalUrl){window.open(o.externalUrl,"_blank","noopener,noreferrer");return}let a=document.createElement("a");a.href=y(o.url),a.download=o.fileName||"video-yuuki-hd.mp4",document.body.appendChild(a),a.click(),a.remove(),l("Download em HD iniciado!")}catch(o){l(o?.message||"N\xE3o foi poss\xEDvel baixar agora.","error")}}async function G(){let e=r.activeOrder;if(!e||e.isDemo)return;let t=document.getElementById("modal-root");if(t){document.body.style.overflow="hidden",t.innerHTML=`
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#FFD7BA] p-8 text-center space-y-3 max-w-sm w-full">
        <div class="w-8 h-8 mx-auto rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></div>
        <p class="text-sm font-bold text-[#0F172A]">Gerando QR Code Pix...</p>
      </div>
    </div>
  `;try{let o=await x(`/api/studio/orders/${encodeURIComponent(e.id)}/payment-info`,{method:"GET"}),a=null;t.innerHTML=`
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Pagamento Pix \u2014 Libera\xE7\xE3o em HD</span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${i(e.title)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${i(E(o.priceCents))}</strong> &bull; Pedido <span class="font-mono">${i(e.trackingCode)}</span></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">\u2715</button>
          </div>

          ${o.pixPayload?`<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Escaneie o QR Code ou copie o c\xF3digo Pix</p>
                   ${o.pixQrSvg?`<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${o.pixQrSvg}</div>`:""}
                   <p class="text-[11px] text-[#475569]">Favorecido: <strong>${i(o.merchantName)}</strong> &bull; Chave: <strong>${i(o.pixKey)}</strong></p>
                   <button type="button" id="btn-copy-pix" class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                     Copiar c\xF3digo Pix (Copia e Cola)
                   </button>
                 </div>`:""}

          ${o.paymentLink?`<a href="${i(o.paymentLink)}" target="_blank" rel="noopener noreferrer"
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

          ${o.sandboxInstantPayEnabled?`<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                   <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                   <button type="button" id="btn-studio-sandbox-pay" class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
                     \u26A1 Simular pagamento aprovado agora (Teste instant\xE2neo)
                   </button>
                 </div>`:""}
        </div>
      </div>
    `,t.querySelector("[data-modal-backdrop]")?.addEventListener("click",s=>{(s.target===s.currentTarget||s.target.closest("[data-close-modal]"))&&w()}),t.querySelector("#btn-copy-pix")?.addEventListener("click",()=>D(o.pixPayload,"C\xF3digo Pix copiado!")),t.querySelector("#input-studio-receipt")?.addEventListener("change",s=>{let n=s.target.files?.[0];if(n){if(n.size>Q){l("Comprovante deve ter at\xE9 5 MB.","error");return}a=n,t.querySelector("#studio-receipt-label").textContent=`\u2713 ${n.name} (${P(n.size)})`}}),t.querySelector("#form-studio-proof")?.addEventListener("submit",async s=>{s.preventDefault();let n=new FormData(s.currentTarget),c=t.querySelector("#btn-submit-proof");c.disabled=!0,c.textContent="Enviando comprovante...";try{a&&await ae({orderId:e.id,kind:"receipt",file:a});let u=await x(`/api/studio/orders/${encodeURIComponent(e.id)}/submit-payment-proof`,{method:"POST",body:JSON.stringify({receiptNote:String(n.get("receiptNote")||"").trim()})});r.activeOrder=u.order,l("Comprovante enviado! Assim que o Gabriel confirmar, seu v\xEDdeo libera em HD."),w(),d()}catch(u){l(u?.message||"Erro ao enviar comprovante.","error"),c.disabled=!1,c.textContent="\u2713 J\xE1 fiz o pagamento \u2014 Enviar p/ Libera\xE7\xE3o"}}),t.querySelector("#btn-studio-sandbox-pay")?.addEventListener("click",async()=>{try{let s=await x(`/api/studio/orders/${encodeURIComponent(e.id)}/sandbox-pay`,{method:"POST",body:JSON.stringify({})});r.activeOrder=s.order,l("Pagamento de teste confirmado! V\xEDdeo final em HD liberado agora!"),w(),d()}catch(s){l(s?.message||"Erro no pagamento de teste.","error")}})}catch(o){l(o?.message||"Erro ao abrir pagamento.","error"),w()}}}function d(){let e=document.getElementById("studio-root");e&&(e.innerHTML=`
    ${se()}
    ${ie()}
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        <button type="button" data-studio-tab="new"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${r.tab==="new"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
          \u2191 Enviar V\xEDdeo Avulso
        </button>
        <button type="button" data-studio-tab="track"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${r.tab==="track"?"bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25":"bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]"}">
          <span>Acompanhar Pedido / Pagar / Baixar</span>
          ${r.savedOrders.length>0?`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${r.tab==="track"?"bg-white text-[#FF7314]":"bg-[#FFF5EE] text-[#FF7314]"}">${r.savedOrders.length}</span>`:""}
        </button>
      </div>

      ${r.tab==="new"?ne():de()}
    </main>

    <footer class="border-t border-[#E2E8F0] bg-white mt-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <p>&copy; ${new Date().getFullYear()} Yuuki | Marketing Educacional &bull; Est\xFAdio de Edi\xE7\xF5es &bull; CNPJ: 65.564.010/0001-03</p>
        <div class="flex items-center gap-4 font-semibold">
          <a href="${m}" class="hover:text-[#FF7314]">Site Principal</a>
          <a href="${k}" class="text-[#FF7314] hover:text-[#E55F06]">\xC1rea do Cliente (Contratos Mensais)</a>
        </div>
      </div>
    </footer>
  `,fe())}async function O({trackingCode:e,accessKey:t="",contactVerify:o=""}){r.lookupLoading=!0,r.lookupError="",d();try{let a=await x("/api/studio/lookup",{method:"POST",body:JSON.stringify({trackingCode:e,accessKey:t,contactVerify:o})});r.activeOrder=a.order,r.activeSessionToken=a.sessionToken||"",t&&(r.activeAccessKey=t),r.tab="track",r.justSubmitted=!1,r.showLookupForm=!1,H({id:a.order.id,trackingCode:a.order.trackingCode,accessKey:t||r.activeAccessKey,title:a.order.title,organizationName:a.order.organizationName})}catch(a){r.lookupError=a?.message||"Pedido n\xE3o encontrado."}finally{r.lookupLoading=!1,d()}}async function xe(){if(!(!r.activeOrder||r.activeOrder.isDemo))try{let e=await x(`/api/studio/orders/${encodeURIComponent(r.activeOrder.id)}`,{method:"GET"});r.activeOrder=e.order,l("Status atualizado!"),d()}catch(e){l(e?.message||"N\xE3o foi poss\xEDvel atualizar agora.","error")}}function h(){let e=document.getElementById("form-studio-order");if(!e)return;let t=new FormData(e);r.draft={organizationName:String(t.get("organizationName")||""),contactName:String(t.get("contactName")||""),segment:String(t.get("segment")||"Escola / Col\xE9gio"),whatsapp:String(t.get("whatsapp")||""),email:String(t.get("email")||""),rawExternalUrl:String(t.get("rawExternalUrl")||""),title:String(t.get("title")||""),objective:String(t.get("objective")||"matriculas"),format:String(t.get("format")||"reels"),editStyle:String(t.get("editStyle")||"dinamico"),briefingNotes:String(t.get("briefingNotes")||""),musicPreference:String(t.get("musicPreference")||""),desiredDate:String(t.get("desiredDate")||""),urgency:String(t.get("urgency")||"normal"),captionsRequested:e.querySelector('input[name="captionsRequested"]')?.checked!==!1}}function be(e){let t={organizationName:"st-org",contactName:"st-contact",whatsapp:"st-wa",email:"st-email",video:"studio-dropzone",rawExternalUrl:"st-raw-url",title:"st-title",briefingNotes:"st-notes"},o=document.getElementById(t[e]||"studio-form-error");o&&(o.scrollIntoView({behavior:"smooth",block:"center"}),typeof o.focus=="function"&&o.tagName!=="LABEL"&&o.focus({preventScroll:!0}))}function fe(){document.getElementById("btn-mobile-menu")?.addEventListener("click",()=>{h(),r.mobileMenuOpen=!r.mobileMenuOpen,d()}),document.querySelectorAll("[data-studio-tab]").forEach(t=>{t.addEventListener("click",()=>{h(),r.tab=t.dataset.studioTab,r.lookupError="",r.tab==="new"&&(r.justSubmitted=!1),d()})}),document.querySelectorAll('[data-action="open-demo-delivery"]').forEach(t=>{t.addEventListener("click",()=>{h(),r.activeOrder=q(),r.tab="track",r.justSubmitted=!1,r.showLookupForm=!1,r.lookupError="",d(),document.getElementById("studio-delivery-confirmation-box")?.scrollIntoView({behavior:"smooth",block:"center"})})});let e=document.getElementById("form-studio-order");e?.addEventListener("input",t=>{t.target&&t.target.id==="st-wa"&&(t.target.value=oe(t.target.value)),h(),r.invalidField&&t.target?.name===r.invalidField&&(r.invalidField="",r.formError="",t.target.classList.remove("border-red-500","ring-2","ring-red-200","bg-red-50/30"),t.target.classList.add("border-[#E2E8F0]","bg-[#F8FAFC]"),document.getElementById("studio-form-error")?.classList.add("hidden"))}),e?.addEventListener("change",()=>h()),e?.addEventListener("submit",async t=>{t.preventDefault(),h();let o=r.draft,a=(p,g)=>{r.invalidField=p,r.formError=g,l(g,"error"),d(),be(p)};if(!o.organizationName.trim())return a("organizationName","Preencha o nome da escola, institui\xE7\xE3o ou empresa.");if(!o.contactName.trim())return a("contactName","Preencha o seu nome (respons\xE1vel pelo pedido).");if(o.whatsapp.replace(/\D/g,"").length<10)return a("whatsapp","Informe um WhatsApp v\xE1lido com DDD (ex: (11) 99999-9999).");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email.trim()))return a("email","Informe um e-mail v\xE1lido para acompanhamento do pedido.");let s=_(o.rawExternalUrl);if(!te(s))return a("rawExternalUrl","Cole um link v\xE1lido do Google Drive, WeTransfer, Dropbox, OneDrive ou iCloud.");if(r.draft.rawExternalUrl=s,!o.title.trim())return a("title","Informe um t\xEDtulo para o v\xEDdeo.");if(!o.briefingNotes.trim())return a("briefingNotes","Escreva um breve mini-briefing explicando o que voc\xEA deseja na edi\xE7\xE3o.");r.formError="",r.invalidField="",r.submitting=!0;let n=document.getElementById("btn-submit-studio"),c=document.getElementById("studio-progress-box"),u=document.getElementById("studio-progress-label"),b=document.getElementById("studio-progress-pct"),f=document.getElementById("studio-progress-bar");n&&(n.disabled=!0,n.textContent="Enviando pedido..."),c&&(c.classList.remove("hidden"),u&&(u.textContent="Registrando seu pedido no Est\xFAdio Yuuki..."),b&&(b.textContent="45%"),f&&(f.style.width="45%"));try{let p=await x("/api/studio/orders",{method:"POST",body:JSON.stringify({organizationName:o.organizationName.trim(),contactName:o.contactName.trim(),segment:o.segment||"Escola / Col\xE9gio",whatsapp:o.whatsapp.trim(),email:o.email.trim(),title:o.title.trim(),objective:o.objective||"autoridade",format:o.format||"reels",editStyle:o.editStyle||"dinamico",briefingNotes:o.briefingNotes.trim(),musicPreference:o.musicPreference.trim(),desiredDate:o.desiredDate.trim(),urgency:o.urgency||"normal",captionsRequested:!!o.captionsRequested,rawSourceType:"link",rawExternalUrl:s})});r.activeSessionToken=p.sessionToken||"",r.activeAccessKey=p.accessKey||"";let g=p.order;f&&b&&u&&(u.textContent="Pedido confirmado!",b.textContent="100%",f.style.width="100%"),r.activeOrder=g,r.formError="",r.invalidField="",r.draft=M(),r.tab="track",r.justSubmitted=!0,r.lastEmailSent=!!p.emailSent,r.showLookupForm=!1,H({id:p.id,trackingCode:p.trackingCode,accessKey:p.accessKey,title:g.title,organizationName:g.organizationName});let K=`${A}?codigo=${encodeURIComponent(p.trackingCode)}&chave=${encodeURIComponent(p.accessKey)}`;window.history.replaceState({},"",K),l(`V\xEDdeo entregue com sucesso! Protocolo: ${p.trackingCode}`),r.submitting=!1,d(),window.scrollTo({top:0,behavior:"smooth"});return}catch(p){let g=p?.message||"Erro ao enviar v\xEDdeo. Verifique sua conex\xE3o e tente novamente.";r.formError=g,l(g,"error"),r.submitting=!1,d(),document.getElementById("studio-form-error")?.scrollIntoView({behavior:"smooth",block:"center"})}}),document.getElementById("form-studio-lookup")?.addEventListener("submit",async t=>{t.preventDefault();let o=new FormData(t.currentTarget);await O({trackingCode:String(o.get("trackingCode")||"").trim(),contactVerify:String(o.get("contactVerify")||"").trim()})}),document.getElementById("btn-toggle-lookup")?.addEventListener("click",()=>{r.showLookupForm=!r.showLookupForm,r.lookupError="",d()}),document.querySelectorAll("[data-open-saved]").forEach(t=>{t.addEventListener("click",async()=>{let o=t.dataset.openSaved,a=r.savedOrders.find(s=>s.trackingCode===o);if(a?.accessKey)await O({trackingCode:a.trackingCode,accessKey:a.accessKey});else{r.showLookupForm=!0,d();let s=document.getElementById("lk-code");s&&(s.value=o,s.focus())}})}),document.querySelectorAll("[data-copy-code]").forEach(t=>{t.addEventListener("click",()=>{D(t.dataset.copyCode,`C\xF3digo ${t.dataset.copyCode} copiado!`)})}),document.getElementById("btn-copy-confirm-link")?.addEventListener("click",t=>{D(t.currentTarget.dataset.link||window.location.href,"Link de acompanhamento copiado!")}),document.getElementById("btn-refresh-order")?.addEventListener("click",xe),document.getElementById("btn-copy-order-link")?.addEventListener("click",t=>{D(t.currentTarget.dataset.link||window.location.href,"Link de acompanhamento copiado!")}),document.getElementById("btn-open-checkout")?.addEventListener("click",G),document.querySelectorAll("[data-studio-play]").forEach(t=>{t.addEventListener("click",()=>me(t.dataset.studioPlay))}),document.querySelectorAll("[data-studio-download]").forEach(t=>{t.addEventListener("click",()=>Y(t.dataset.studioDownload))}),document.getElementById("form-confirm-delivery")?.addEventListener("submit",async t=>{t.preventDefault();let o=r.activeOrder;if(!o)return;let a=new FormData(t.currentTarget),s=String(a.get("deliveryFeedback")||"").trim();if(o.isDemo){r.activeOrder={...o,deliveryConfirmedAtMs:Date.now(),deliveryFeedback:s||"Recebimento confirmado! Edi\xE7\xE3o ficou excelente."},l("Entrega confirmada! (Exemplo interativo)"),d();return}r.confirmingDelivery=!0,d();try{let n=await x(`/api/studio/orders/${encodeURIComponent(o.id)}/confirm-delivery`,{method:"POST",body:JSON.stringify({feedback:s})});r.activeOrder=n.order,l("Recebimento da entrega confirmado com sucesso!")}catch(n){l(n?.message||"Erro ao confirmar entrega.","error")}finally{r.confirmingDelivery=!1,d()}})}async function ge(){d();try{let a=await fetch(y("/api/studio/public-config")).then(s=>s.json());a&&a.ok&&(h(),r.publicConfig={...r.publicConfig,...a},d())}catch{}let e=new URLSearchParams(window.location.search),t=e.get("codigo")||e.get("pedido")||"",o=e.get("chave")||"";if(e.get("demo")==="1"){r.activeOrder=q(),r.tab="track",r.showLookupForm=!1,d();return}if(t&&o)await O({trackingCode:t,accessKey:o});else if(t){r.tab="track",r.showLookupForm=!0,d();let a=document.getElementById("lk-code");a&&(a.value=t)}}ge();
