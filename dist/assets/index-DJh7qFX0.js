(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();async function We(e,a={},t){return window.__TAURI_INTERNALS__.invoke(e,a,t)}const tt=["Bağlantı çekiliyor ve sayfa içeriği ayrıştırılıyor...","Son maç ritmi ve gol profili hesaplanıyor...","Taktik denge, risk ve senaryolar oluşturuluyor...","Yerel analiz tamamlanıyor, AI katmanı hazırlanıyor..."],_t=["Günlük program okunuyor ve aday maçlar çıkartılıyor...","Lig filtresi ve minimum güven eşiği uygulanacak havuz hazırlanıyor...","Her maç için form, pazar ve risk dengesi derinlemesine hesaplanıyor...","En iyi 5 maç ve uzak durulacak 3 maç sıralanıyor..."],Rt=["Canlı futbol programı okunuyor...","Canlı skor, dakika ve durum bilgisi eşleştiriliyor...","İlk yarı, ikinci yarı ve maç sonucu pazarları canlı akışa göre ölçülüyor...","Canlı maç yorumları hazırlanıyor..."],Bt=3200,Dt=4200,Ht=2600,Pt=1e4,Ft=2e4,Ba=6e4,Ut=9e4,Sa=120,fa=100,$a=12,Da=4,Ot=3,$e=30,g={theme:"mertc-theme",aiEnabled:"mertc-ai-enabled",provider:"mertc-ai-provider",apiKey:"mertc-openai-key",model:"mertc-ai-model",baseUrl:"mertc-ai-base-url",scanLeagueFilter:"mertc-scan-league-filter",scanLeagueWhitelist:"mertc-scan-league-whitelist",scanLeagueBlacklist:"mertc-scan-league-blacklist",scanDate:"mertc-scan-date",scanMinConfidence:"mertc-scan-min-confidence",sharpMode:"mertc-sharp-mode",autoTrackScan:"mertc-auto-track-scan",scanTopOnly:"mertc-scan-top-only",liveBestOnly:"mertc-live-best-only",scanPresets:"mertc-scan-presets",scanPresetLast:"mertc-scan-preset-last",footballDataToken:"mertc-football-data-token",history:"mertc-analysis-history-v2",benchmarkSet:"mertc-benchmark-set-v1",liveDiagnostics:"mertc-live-diagnostics-v1"},Kt=[["Ã¼","ü"],["Ã","Ü"],["Ã¶","ö"],["Ã","Ö"],["Ã§","ç"],["Ã","Ç"],["Ä±","ı"],["Ä°","İ"],["ÄŸ","ğ"],["Äž","Ğ"],["ÅŸ","ş"],["ÅŽ","Ş"],["â€¢","•"],["â€","-"],["â€","-"],["â€™","'"],["â€œ",'"'],["â€",'"']],pa=/[\u00c3\u00c2\u00c5\u00c4\u00e2\ufffd]/,Yt=[["Sst","Üst"],["SST","ÜST"],["sst","üst"],["?st","Üst"],["?ST","ÜST"],["?lk","İlk"],["Yar?","Yarı"],["Canlı","Canlı"],["canl?","canlı"],["Ma?","Maç"],["ma?","maç"],["g?ven","güven"],["G?ven","Güven"],["taraf?","tarafı"],["band?","bandı"],["?ne","öne"],["ge?iyor","geçiyor"],["ta??yor","taşıyor"],["i?in","için"],["1Y","İY"],["1lk","İlk"],["Takipten Cikar","Takipten Çıkar"],["Takibe Alindi","Takibe Alındı"],["Takibe alindi","Takibe alındı"],["Canli","Canlı"],["canli","canlı"],["Mac","Maç"],["mac","maç"],["Oneri","Öneri"],["oneri","öneri"],["Ozeti","Özeti"],["ozeti","özeti"]],nt=document.documentElement,R=document.querySelector("#matchUrl"),oe=document.querySelector("#analyzeBtn"),ce=document.querySelector("#scanBtn"),j=document.querySelector("#liveScanBtn"),we=document.querySelector("#scanDate"),_e=document.querySelector("#scanLeagueFilter"),O=document.querySelector("#scanLeagueWhitelist"),K=document.querySelector("#scanLeagueBlacklist"),x=document.querySelector("#scanPresetSelect"),G=document.querySelector("#scanPresetName"),qt=document.querySelector("#savePresetBtn"),Vt=document.querySelector("#deletePresetBtn"),Ge=document.querySelector("#scanMinConfidence"),Xe=document.querySelector("#sharpModeToggle"),Je=document.querySelector("#autoTrackScanToggle"),ke=document.querySelector("#scanTopOnlyToggle"),he=document.querySelector("#liveBestOnlyToggle"),Ha=document.querySelector("#statusText"),wa=document.querySelector("#emptyState"),X=document.querySelector("#summaryContent"),La=document.querySelector("#modeTag"),jt=document.querySelector("#aiState"),it=document.querySelector("#themeToggle"),st=document.querySelector("#settingsToggle"),ka=document.querySelector("#settingsPanel"),Ta=document.querySelector("#aiEnabled"),U=document.querySelector("#providerSelect"),Wt=document.querySelector("#apiKeyField"),Qe=document.querySelector("#apiKeyInput"),te=document.querySelector("#modelInput"),W=document.querySelector("#baseUrlInput"),Ze=document.querySelector("#footballDataTokenInput"),Xt=document.querySelector("#providerNote"),Ce=document.querySelector("#historyContent"),ha=document.querySelector("#refreshTrackedBtn"),lt=document.querySelector("#clearHistoryBtn"),Jt=document.querySelector("#liveHubToggle"),ze=document.querySelector("#liveHubDrawer"),Qt=document.querySelector("#liveHubClose"),re=document.querySelector("#liveHubContent"),me=document.querySelector("#liveMatchCenterDrawer"),Zt=document.querySelector("#liveMatchCenterClose"),E=document.querySelector("#liveMatchCenterContent"),He=document.querySelector("#goalToastRoot"),Ae=document.querySelector("#busyOverlay"),Pa=document.querySelector("#busyTitle"),Fa=document.querySelector("#busyText"),Ua=document.querySelector("#busyStep");let Ie=null,ue=null,ge=null,Ye=null,ye=null,rt="",ee=null,va=new Map,fe=null,Pe=null,z=null,Oa=!1;en();function en(){an();try{on(),ut(cn()),ws(),Ca(),ct(),Ee("Yerel analiz motoru hazır."),Q(se()),ie(!1),S("Hazır. Bağlantıyı yapıştır veya günlük programı tara.","idle"),_(document.body)}catch(e){console.error("Bootstrap init error:",e),ie(!1),Ee("Yerel analiz motoru hazır."),S("Hazır. Bağlantıyı yapıştır veya günlük programı tara.","idle")}}function an(){Oa||(Oa=!0,oe?.addEventListener("click",ba),ce?.addEventListener("click",Ka),j?.addEventListener("click",Ya),R?.addEventListener("keydown",e=>{if(e.key==="Enter"){const a=R.value.trim();if(Ga(a)){Ya();return}if(Ea(a)){Ka();return}ba()}}),st?.addEventListener("click",()=>{ka.classList.toggle("hidden"),_(ka)}),it?.addEventListener("click",()=>{const e=nt.dataset.theme==="light"?"dark":"light";ut(e)}),Jt?.addEventListener("click",()=>Oe(!0)),Qt?.addEventListener("click",()=>Oe(!1)),ze?.addEventListener("click",e=>{e.target===ze&&Oe(!1)}),re?.addEventListener("click",Ki),E?.addEventListener("click",e=>{Ti(e)}),Zt?.addEventListener("click",()=>Se(null)),me?.addEventListener("click",e=>{e.target===me&&Se(null)}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!me?.classList.contains("hidden")){Se(null);return}e.key==="Escape"&&!ze?.classList.contains("hidden")&&Oe(!1)}),Ta?.addEventListener("change",A),ke?.addEventListener("change",A),he?.addEventListener("change",A),U?.addEventListener("change",()=>{ct(),A()}),Qe?.addEventListener("input",A),te?.addEventListener("input",A),W?.addEventListener("input",A),Ze?.addEventListener("input",A),we?.addEventListener("input",A),_e?.addEventListener("input",A),O?.addEventListener("input",A),K?.addEventListener("input",A),x?.addEventListener("change",nn),qt?.addEventListener("click",sn),Vt?.addEventListener("click",ln),Ge?.addEventListener("input",A),Xe?.addEventListener("change",A),Je?.addEventListener("change",A),lt?.addEventListener("click",wi),ha?.addEventListener("click",()=>xe(!1)),Ce?.addEventListener("click",es),X?.addEventListener("click",Wi))}async function ba(){const e=R.value.trim();if(!e){S("Lütfen önce geçmiş skor bağlantısını gir.","warn");return}if(Ea(e)){S("Bu bağlantı günlük bülten sayfası. Bu akış için Maçları Tara butonunu kullan.","warn");return}ie(!0,"analyze");const a=za(tt);try{const t=Na("analyze_match",{url:e,ai:Ma("analyze"),data:ea(e),options:Aa(),calibration:null},12e4,"Analiz"),[n]=await Promise.all([t,Ia(Bt)]),i=n;a(),ye=i,rt=e,mt(i),_(X),Be(e,i),S("Analiz hazır. Yerel motor, güven kırılımı ve AI katmanı birlikte değerlendirildi.","ok")}catch(t){a(),console.error(t),S(`Analiz başarısız: ${ra(t,"Beklenmeyen hata")}`,"error")}finally{ie(!1)}}async function Ka(){const e="https://www.iddaa.com/program/futbol";R.value.trim()||(R.value=e);const a=R.value.trim();if(!a){S("Lütfen önce günlük program bağlantısını gir.","warn");return}if(!Ea(a)){S("Tarama modu için günlük program bağlantısını gir. Örnek: https://www.iddaa.com/program/futbol","warn");return}ie(!0,"scan");const t=za(_t);try{const n=Na("scan_daily_program",{url:a,ai:Ma("scan"),data:ea(a),scan:rn(),options:Aa(),calibration:null},18e4,"Günlük tarama"),[i]=await Promise.all([n,Ia(Dt)]),s=i,l=bi(s);t(),dt(l),S(ke?.checked?"Günlük tarama hazır. Sadece en güvenilir 3 maç gösteriliyor.":"Günlük tarama hazır. En güvenilir 5 maç ve uzak durulacak 3 maç sıralandı.","ok")}catch(n){t(),console.error(n),S(`Günlük tarama başarısız: ${ra(n,"Günlük tarama hatası")}`,"error")}finally{ie(!1)}}async function Ya(){const e="https://www.iddaa.com/program/canli/futbol";R.value.trim()||(R.value=e);const a=R.value.trim();if(!a){S("Lütfen önce canlı futbol program bağlantısını gir.","warn");return}if(!Ga(a)){S("Canlı sorgu için canlı futbol program bağlantısını gir. Örnek: https://www.iddaa.com/program/canli/futbol","warn");return}ie(!0,"live");const t=za(Rt);try{const n=Na("scan_live_matches",{url:a,ai:Ma("live"),data:ea(a),options:Aa(),calibration:null},12e4,"Canlı tarama"),[i]=await Promise.all([n,Ia(Ht)]),s=i,l=gi(s);t(),dn(l),S(he?.checked?"Canlı maç taraması hazır. En güçlü tek canlı maç öne çıkarıldı.":"Canlı maç taraması hazır. "+(l.analyzedCount??0)+" maç yorumlandı.","ok")}catch(n){t(),console.error(n),S(`Canlı maç taraması başarısız: ${ra(n,"Canlı tarama hatası")}`,"error")}finally{ie(!1)}}function Ma(e="analyze"){return{enabled:!1,provider:U.value,apiKey:Qe.value.trim(),model:te.value.trim()||ta(U.value),baseUrl:W.value.trim()||na(U.value)}}function ea(e=""){const a=Ze.value.trim();if(!a)return null;const t=String(e||"").trim();return/^https?:\/\/(?:www\.)?iddaa\.com\//i.test(t)?null:{footballDataToken:a}}function Aa(){return{sharpMode:!!Xe?.checked,autoTrackScan:!!Je?.checked}}function aa(){const e=new Date,a=e.getTimezoneOffset()*6e4;return new Date(e.getTime()-a).toISOString().slice(0,10)}function ca(e){return String(e||"").split(",").map(a=>M(a).trim()).filter(Boolean)}function Le(e){return M(e||"").trim()}function Re(){const e=localStorage.getItem(g.scanPresets);if(!e)return[];try{const a=JSON.parse(e);return Array.isArray(a)?a.filter(t=>t&&typeof t.name=="string"&&t.name.trim().length):[]}catch{return[]}}function ot(e){localStorage.setItem(g.scanPresets,JSON.stringify(e))}function Ca(){if(!x)return;const e=Re(),a=localStorage.getItem(g.scanPresetLast)??"";x.innerHTML=['<option value="">Bir şablon seç</option>',...e.map(t=>`<option value="${$(t.name)}">${$(t.name)}</option>`)].join(""),a&&e.some(t=>t.name===a)&&(x.value=a,G&&!G.value&&(G.value=a))}function tn(e){const a=Le(e);if(!a)return;const n=Re().find(i=>Le(i.name)===a);n&&(O&&(O.value=n.whitelist??""),K&&(K.value=n.blacklist??""),G&&(G.value=n.name),localStorage.setItem(g.scanPresetLast,n.name),A(),S(`Şablon uygulandı: ${n.name}`,"ok"))}function nn(){x&&tn(x.value)}function sn(){if(!G)return;const e=Le(G.value);if(!e){S("Şablon adı gir.","warn");return}const a=O?.value.trim()??"",t=K?.value.trim()??"",n=Re(),i=n.findIndex(l=>Le(l.name).toLowerCase()===e.toLowerCase()),s={name:e,whitelist:a,blacklist:t,updatedAt:new Date().toISOString()};i>=0?n[i]={...n[i],...s}:n.push(s),ot(n),localStorage.setItem(g.scanPresetLast,e),x&&(x.value=e),Ca(),S(`Şablon kaydedildi: ${e}`,"ok")}function ln(){const e=Le(x?.value||G?.value||"");if(!e){S("Silmek için şablon seç.","warn");return}const a=Re(),t=a.filter(n=>Le(n.name).toLowerCase()!==e.toLowerCase());if(t.length===a.length){S("Bu isimde şablon bulunamadı.","warn");return}ot(t),localStorage.removeItem(g.scanPresetLast),x&&(x.value=""),G&&(G.value=""),Ca(),S(`Şablon silindi: ${e}`,"ok")}function rn(){const e=Number.parseInt(Ge.value,10),a=Number.isInteger(e)?Math.max(42,Math.min(96,e)):74;return Ge.value=String(a),{selectedDate:we.value||aa(),leagueFilters:ca(_e.value),leagueWhitelist:ca(O?.value),leagueBlacklist:ca(K?.value),minConfidence:a}}function on(){Ta.checked=localStorage.getItem(g.aiEnabled)==="true",U.value=localStorage.getItem(g.provider)??"ollama",Qe.value=localStorage.getItem(g.apiKey)??"",te.value=localStorage.getItem(g.model)??ta(U.value),W.value=localStorage.getItem(g.baseUrl)??na(U.value),we.value=aa(),localStorage.setItem(g.scanDate,we.value),_e.value=localStorage.getItem(g.scanLeagueFilter)??"",O&&(O.value=localStorage.getItem(g.scanLeagueWhitelist)??""),K&&(K.value=localStorage.getItem(g.scanLeagueBlacklist)??""),G&&(G.value=localStorage.getItem(g.scanPresetLast)??""),Ge.value=localStorage.getItem(g.scanMinConfidence)??"74",Xe.checked=localStorage.getItem(g.sharpMode)!=="false",Je.checked=localStorage.getItem(g.autoTrackScan)==="true",ke&&(ke.checked=localStorage.getItem(g.scanTopOnly)==="true"),he&&(he.checked=localStorage.getItem(g.liveBestOnly)==="true"),Ze.value=localStorage.getItem(g.footballDataToken)??""}function A(){localStorage.setItem(g.aiEnabled,String(Ta.checked)),localStorage.setItem(g.provider,U.value),localStorage.setItem(g.apiKey,Qe.value),localStorage.setItem(g.model,te.value||ta(U.value)),localStorage.setItem(g.baseUrl,W.value||na(U.value)),localStorage.setItem(g.scanDate,we.value||aa()),localStorage.setItem(g.scanLeagueFilter,_e.value),O&&localStorage.setItem(g.scanLeagueWhitelist,O.value),K&&localStorage.setItem(g.scanLeagueBlacklist,K.value),localStorage.setItem(g.scanMinConfidence,Ge.value||"74"),localStorage.setItem(g.sharpMode,String(!!Xe.checked)),localStorage.setItem(g.autoTrackScan,String(!!Je.checked)),ke&&localStorage.setItem(g.scanTopOnly,String(!!ke.checked)),he&&localStorage.setItem(g.liveBestOnly,String(!!he.checked)),localStorage.setItem(g.footballDataToken,Ze.value)}function ta(e){return e==="openai"?"gpt-5-mini":"qwen2.5:7b"}function na(e){return e==="openai"?"https://api.openai.com/v1":"http://localhost:11434"}function ct(){const e=U.value,a=e==="openai";Wt.classList.toggle("hidden",!a),Xt.innerHTML=M(a?"OpenAI için geçerli bir API anahtarı gerekir. Kota veya bakiye yoksa ikinci katman çalışmaz.":"Ollama için en az bir modelin gerçekten kurulmuş olması gerekir. Uygulama <code>/api/tags</code> ile kurulu modelleri okur; yalnızca indirilebilir listeyi görmek yetmez. Örnek: <code>ollama pull gemma3:4b</code>"),(!W.value.trim()||W.value.trim()==="https://api.openai.com/v1"||W.value.trim()==="http://localhost:11434"||W.value.trim()==="http://localhost:11434/api"||W.value.trim()==="http://localhost:11434/api/tags")&&(W.value=na(e)),(!te.value.trim()||te.value.trim()==="gpt-5-mini"||te.value.trim()==="qwen2.5:7b")&&(te.value=ta(e)),_(ka)}function cn(){const e=localStorage.getItem(g.theme);return e==="light"||e==="dark"?e:window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function ut(e){nt.dataset.theme=e,localStorage.setItem(g.theme,e),it.textContent=e==="light"?"Koyu Mod":"Açık Mod"}function un(e="analyze"){return e==="scan"?"Maçlar sorgulanıyor":e==="live"?"Canlı maçlar sorgulanıyor":"Maç sorgulanıyor"}function ga(e){Ua&&(Ua.textContent=c(e,"Veri işleniyor..."))}function qa(e,a="analyze"){if(Ae){if(!e){z&&(z(),z=null),Ae.classList.add("hidden"),Ae.setAttribute("aria-hidden","true"),document.body.classList.remove("busy-open"),ga("Veri işleniyor...");return}Pa&&(Pa.textContent=un(a)),Fa&&(Fa.textContent=a==="analyze"?"Tek maç verisi sorgulanıyor, lütfen bekleyin.":a==="scan"?"Günlük programdaki maçlar sorgulanıyor, lütfen bekleyin.":"Canlı listedeki maçlar sorgulanıyor, lütfen bekleyin."),Ae.classList.remove("hidden"),Ae.setAttribute("aria-hidden","false"),document.body.classList.add("busy-open")}}function za(e=tt){z&&(z(),z=null);let a=0;const t=c(e[a],"Veri işleniyor...");ga(t),S(t,"normal");const n=window.setInterval(()=>{a=(a+1)%e.length;const s=c(e[a],"Veri işleniyor...");ga(s),S(s,"normal")},1e3),i=()=>{window.clearInterval(n),z===i&&(z=null)};return z=i,i}function Ia(e){return new Promise(a=>window.setTimeout(a,e))}function Na(e,a,t=7e4,n="İşlem"){return Promise.race([We(e,a),new Promise((i,s)=>{window.setTimeout(()=>{s(new Error(`${n} zaman aşımına uğradı. Ağ bağlantısını ve veri kaynağını kontrol et.`))},t)})])}function ie(e,a="analyze"){oe.disabled=e,ce.disabled=e,j&&(j.disabled=e),oe.textContent=e&&a==="analyze"?"Analiz yapılıyor...":"Analiz Et",ce.textContent=e&&a==="scan"?"Maçlar taranıyor...":"Maçları Tara",j&&(j.textContent=e&&a==="live"?"Canlı maçlar sorgulanıyor...":"Canlı Maçları Sorgula"),Pe&&(window.clearTimeout(Pe),Pe=null),e?Pe=window.setTimeout(()=>{z&&(z(),z=null),oe.disabled=!1,ce.disabled=!1,oe.textContent="Analiz Et",ce.textContent="Maçları Tara",j&&(j.disabled=!1,j.textContent="Canlı Maçları Sorgula"),qa(!1,a),S("İşlem zaman aşımına uğradı. Veri kaynağı yanıt vermediği için bekleme sonlandırıldı.","error")},a==="scan"?19e4:13e4):z&&(z(),z=null),qa(e,a)}function S(e,a){Ha.textContent=c(e,"Hazır."),Ha.style.color=a==="error"?"var(--danger)":a==="warn"?"var(--warning)":a==="ok"?"var(--accent)":"var(--muted)"}function Ee(e){jt.textContent=c(e,"Yerel analiz motoru hazır.")}function dt(e){ge=e,wa.classList.add("hidden"),X.classList.remove("hidden"),La.textContent="İstatistik taraması",Ee(e.displayMode==="top3"?`${c(e.scanDate,"-")} programı tarandı • en güçlü 3 maç öne çıkarıldı`:`${c(e.scanDate,"-")} programı tarandı • ${e.qualifiedCount} eşik üstü maç kaldı • ${e.avoidPicks.length} uzak dur sinyali üretildi`);const a=[];Array.isArray(e.leagueFilters)&&e.leagueFilters.length&&a.push(...e.leagueFilters.map(l=>`<span class="source-pill strong">${r(l)}</span>`)),Array.isArray(e.leagueWhitelist)&&e.leagueWhitelist.length&&a.push(...e.leagueWhitelist.map(l=>`<span class="source-pill strong">Beyaz: ${r(l)}</span>`)),Array.isArray(e.leagueBlacklist)&&e.leagueBlacklist.length&&a.push(...e.leagueBlacklist.map(l=>`<span class="source-pill limited">Kara: ${r(l)}</span>`));const t=a.length?a.join(""):'<span class="source-pill limited">Tüm ligler</span>',n=r(e.scanDate||we.value||aa()),i=ks(e),s=Array.isArray(e.couponPackages)?e.couponPackages:[];X.innerHTML=`
    <div class="analysis-stack">
      <section class="match-shell">
        <div class="match-headline">
          <div>
            <div class="headline-pills">
              <span class="source-pill strong">${r(Z(e.sourceLabel))}</span>
              <span class="source-pill strong">${n}</span>
              <span class="source-pill strong">Minimum güven %${e.minConfidence}</span>
              ${t}
            </div>
            <h3>Seçili gün tarama özeti</h3>
            <p>${r(i)}</p>
          </div>
          <div class="meta-block">
            <div>Aday maç: ${e.candidateCount}</div>
            <div>Taranan maç: ${e.scannedCount}</div>
            <div>Başarılı analiz: ${e.analyzedCount}</div>
          </div>
        </div>

        <div class="metric-strip">
          ${ne("Aday",e.candidateCount,"Günün programındaki maçlar",{suffix:""})}
          ${ne("Taranan",e.scannedCount,"Detaylı incelenen maçlar",{suffix:""})}
          ${ne("Lig uyumu",e.matchedCount,"Lig politikasına uyan maçlar",{suffix:""})}
          ${ne("Eşik Üstü",e.qualifiedCount,"Minimum güveni geçen maçlar",{suffix:""})}
        </div>
      </section>

      ${Tn(s,e.autoTrackScan)}

      ${Va(e.displayMode==="top3"?"Seçilen günün en güçlü 3 maçı":"Seçilen günün en güvenilir 5 maçı",e.displayMode==="top3"?"Filtre açık olduğu için yalnızca en yüksek güvenli 3 maç gösteriliyor.":`Eşik Üstünde kalan ${e.qualifiedCount} maç içinden en sağlam 5 seçim listelendi.`,e.topPicks,"top",e.minConfidence)}

      ${e.displayMode==="top3"?"":Va("Uzak durulacak 3 maç","Risk dengesi, düşük güven ve kırılgan pazar yapısı nedeniyle uzak durulması gereken maçlar.",e.avoidPicks,"avoid",e.minConfidence)}
    </div>
  `,_(X)}function dn(e){Ye=e,wa.classList.add("hidden"),X.classList.remove("hidden"),La.textContent="Canlı maç akışı",Ee(e.displayMode==="best1"?"Canlı program tarandı • en güçlü tek canlı maç öne çıkarıldı.":`Canlı programdan ${e.analyzedCount} maç yorumlandı. İlk yarı, ikinci yarı ve maç sonucu pazarları canlı akışa göre güncellendi.`),X.innerHTML=`
    <div class="analysis-stack">
      <section class="match-shell live-shell">
        <div class="match-headline">
          <div>
            <div class="headline-pills">
              <span class="source-pill strong">${r(Z(e.sourceLabel))}</span>
              <span class="source-pill strong">Canlı futbol</span>
            </div>
            <h3 class="live-title"><span class="live-dot" aria-hidden="true"></span>${r(e.displayMode==="best1"?"En güçlü canlı maç seçildi":"Canlı maçlar yorumlandı")}</h3>
            <p>${r(e.displayMode==="best1"?"Filtre açık olduğu için güveni en yüksek canlı maç öne çıkarıldı.":e.summaryNote||`${e.analyzedCount} canlı maç dakika ve skor bilgisiyle yorumlandı.`)}</p>
          </div>
          <div class="meta-block">
            <div>Canlı maç: ${e.liveCount}</div>
            <div>Yorumlanan: ${e.analyzedCount}</div>
          </div>
        </div>
      </section>

      <section class="scan-section live-section">
        <div class="scan-section-head">
          <div>
            <h3>${r(e.displayMode==="best1"?"Öne çıkan canlı maç":"Canlı futbol masası")}</h3>
            <p>${r(e.displayMode==="best1"?"Filtre açık. Şu anda en güvenilir canlı senaryo tek kartta gösteriliyor.":"Dakika, skor ve oyun ritmine göre ilk yarı, ikinci yarı ve maç sonucu pazarları birlikte okunur.")}</p>
          </div>
          <span class="source-pill strong"><span class="live-dot inline-live-dot" aria-hidden="true"></span>${e.picks?.length??0} canlı maç</span>
        </div>
        <div class="live-picks-grid">
          ${(e.picks??[]).map((a,t)=>fn(a,t)).join("")}
        </div>
      </section>
    </div>
  `,_(X)}function I(e){const a=String(e??""),t=c(a,"Pazar").replace(/[ÃÆÅÄ]/g," ").replace(/[?]+/g," ").replace(/\s+/g," ").trim(),n=t.match(/(\d+)\.5/),i=/\balt\b/i.test(t)?"Alt":/\b(?:üst|ust|st)\b/i.test(t)?"Üst":"";return/\bkg\b/i.test(t)&&/\bvar\b/i.test(t)?"KG Var":/\bkg\b/i.test(t)&&/\byok\b/i.test(t)?"KG Yok":/\buzak\b/i.test(t)&&/\bdur\b/i.test(t)?"Uzak Dur":/\bberaber/i.test(t)?"Beraberlik":/\b1x\b/i.test(t)?"1X":/\bx2\b/i.test(t)?"X2":/\b2y\b/i.test(t)&&n&&i?`2Y ${n[1]}.5 ${i}`:/\b(?:ilk|iy|yarı|yari|yar)\b/i.test(t)&&n&&i?`İlk Yarı ${n[1]}.5 ${i}`:/\b(?:maç|mac|ma|ms)\b/i.test(t)&&/\bsonu\b/i.test(t)&&n&&i?`Maç Sonu ${n[1]}.5 ${i}`:/^1$/.test(t.trim())?"1":/^2$/.test(t.trim())?"2":t.replace(/\bMa\?\s*Sonu\b/gi,"Maç Sonu").replace(/\bMaç\?\s*Sonu\b/gi,"Maç Sonu").replace(/\bMa Sonu\b/gi,"Maç Sonu").replace(/\bSst\b/g,"Üst").replace(/\bSST\b/g,"ÜST").replace(/\bsst\b/g,"üst").replace(/\?\s*st\b/gi,"Üst").replace(/\bCanli\b/gi,"Canlı").replace(/\bCanl\?\b/gi,"Canlı").replace(/\bIlk Yari\b/gi,"İlk Yarı").replace(/\bIlk Yar\?\b/gi,"İlk Yarı").replace(/\b\?lk Yar\?\b/gi,"İlk Yarı").replace(/\bIlk Yar\b/gi,"İlk Yarı").replace(/\bYari\b/gi,"Yarı").replace(/\bYar\?\b/gi,"Yarı").replace(/\bUzakDur\b/g,"Uzak Dur").replace(/\bUzak\s+Dur\b/gi,"Uzak Dur").replace(/\s+/g," ").trim()||"Pazar"}function Te(e){const a=String(e||"").match(/(\d+)\s*[-:]\s*(\d+)/);if(!a)return{homeGoals:0,awayGoals:0,totalGoals:0};const t=Number.parseInt(a[1],10)||0,n=Number.parseInt(a[2],10)||0;return{homeGoals:t,awayGoals:n,totalGoals:t+n}}function Ke(e,a,t){const n=I(e),i=c(t.minuteLabel||t.trackedStatus?.statusLabel||"Canlı","Canlı"),s=le(t.minuteLabel||t.trackedStatus?.statusLabel||""),l=c(t.liveScore||"Skor bekleniyor","Skor bekleniyor"),o=Math.max(0,Math.min(100,Number(a)||0)),{totalGoals:u}=Te(l),d=c(t.halftimeScore||t.trackedStatus?.halftimeScore||"",""),m=Te(d),p=/(\d+)\s*[-:]\s*(\d+)/.test(d)?Math.max(0,u-m.totalGoals):null,b=t.trackedStatus?.state==="halftime"||/İY|Devre|HT/i.test(i),y=s>0&&s<45&&!b,v=s>=45||b;if(y){if(/(?:İlk Yarı|İY) 0\.5 Alt/i.test(n)&&u>=1)return{label:"İlk Yarı 0.5 Üst",probability:100,note:`Skor ${l}. İlk yarıda gol çıktı; bu çizgi artık kapandı.`};if(/(?:İlk Yarı|İY) 1\.5 Alt/i.test(n)&&u>=2)return{label:"İlk Yarı 1.5 Üst",probability:100,note:`Skor ${l}. İlk yarı 2 gole ulaştı; bu çizgi artık aşıldı.`};if(/(?:İlk Yarı|İY) 2\.5 Alt/i.test(n)&&u>=3)return{label:"İlk Yarı 2.5 Üst",probability:100,note:`Skor ${l}. İlk yarı 3 gole çıktı; alt tarafı artık bitti.`};if(/(?:İlk Yarı|İY) 0\.5 Üst/i.test(n)&&u>=1)return{label:n,probability:100,note:`Skor ${l}. İlk yarı 0.5 Üst zaten gerçekleşti.`};if(/(?:İlk Yarı|İY) 1\.5 Üst/i.test(n)&&u>=2)return{label:n,probability:100,note:`Skor ${l}. İlk yarı 1.5 Üst zaten gerçekleşti.`};if(/(?:İlk Yarı|İY) 2\.5 Üst/i.test(n)&&u>=3)return{label:n,probability:100,note:`Skor ${l}. İlk yarı 2.5 Üst zaten gerçekleşti.`}}if(v){const k=n.match(/^2Y\s*(\d+)\.5\s*(Üst|Alt)$/i);if(k&&p!==null){const w=(Number(k[1])||0)+1,D=/Üst/i.test(k[2]);if(p>=w)return{label:`2Y ${k[1]}.5 Üst`,probability:100,note:`İkinci yarıda ${p} gol çıktı. Bu çizgi artık gerçekleşti.`};if(!D)return{label:n,probability:o,note:`İkinci yarıda şu ana kadar ${p} gol var. ${n} hâlâ oyunda.`}}if(/^2Y\s*0\.5\s*(Üst|Alt)$/i.test(n)&&p===null&&u>=4){const w=/Alt/i.test(n)?"Alt":"Üst";return{label:`Maç Sonu ${Math.max(2,u)}.5 ${w}`,probability:o,note:`Skor ${l}. Bu aşamada ikinci yarı çizgisi yerine toplam gol çizgisi daha anlamlı.`}}}const f=n.match(/^Maç Sonu\s*(\d+)\.5\s*(Üst|Alt)$/i);if(f){const k=(Number(f[1])||0)+1,w=/Üst/i.test(f[2]);if(u>=k)return{label:`Maç Sonu ${f[1]}.5 Üst`,probability:100,note:`Skor ${l}. Maç sonu ${f[1]}.5 Üst çizgisi zaten aşıldı.`};if(!w)return{label:n,probability:o,note:"",minute:i,score:l}}return{label:n,probability:o,note:"",minute:i,score:l}}function ua(e,a,t){const n=Ke(e,a,t);if(n.note)return n.note;const i=n.label,s=n.minute||c(t.minuteLabel||t.trackedStatus?.statusLabel||"Canlı","Canlı"),l=n.score||c(t.liveScore||"Skor bekleniyor","Skor bekleniyor"),o=n.probability,u=Te(l);if(/(?:İlk Yarı|İY) 0\.5 (?:Üst|Ust)/i.test(i))return`${s} ve skor ${l}. Devreye kadar en az bir gol daha çıkma ihtimali %${o}.`;if(/(?:İlk Yarı|İY) 1\.5 (?:Üst|Ust)/i.test(i))return`${s} ve skor ${l}. Devreye kadar toplam 2 gole çıkma ihtimali %${o}.`;if(/(?:İlk Yarı|İY) 0\.5 Alt/i.test(i))return`${s} ve skor ${l}. Devreye kadar yeni gol çıkmama ihtimali %${o}.`;if(/(?:İlk Yarı|İY) 2\.5 Alt/i.test(i))return`${s} ve skor ${l}. İlk yarının bu çizginin altında kalma ihtimali %${o}.`;if(/^Maç Sonu\s*(\d+)\.5\s*Üst/i.test(i)){const d=Number(/^Maç Sonu\s*(\d+)\.5\s*Üst/i.exec(i)?.[1]||0),m=Math.max(1,d+1-u.totalGoals);return`${s} ve skor ${l}. Bu çizginin gelmesi için ${m} gol daha gerekiyor. Model bu ihtimali %${o} görüyor.`}if(/^Maç Sonu\s*(\d+)\.5\s*Alt/i.test(i)){const d=Number(/^Maç Sonu\s*(\d+)\.5\s*Alt/i.exec(i)?.[1]||0),m=Math.max(0,d-u.totalGoals);return`${s} ve skor ${l}. Bu çizgide en fazla ${m} gol daha alan var. Model alt tarafı %${o} ile önde tutuyor.`}return/^2Y\s*(\d+)\.5\s*(Üst|Alt)/i.test(i)?`${s} ve skor ${l}. İkinci yarı özel çizgisinde ${i} olasılığı %${o}.`:/Uzak Dur/i.test(i)?`${s} ve skor ${l}. Şu an net bir fiyat üstünlüğü yok; beklemek daha doğru. Güven %${o}.`:`${s} ve skor ${l}. ${i} ihtimali %${o}.`}function mn(e,a){const t=c(e.minuteLabel||e.trackedStatus?.statusLabel||"Canlı","Canlı"),n=c(e.liveScore||"Skor bekleniyor","Skor bekleniyor"),i=a[0],s=I(i.label),l=c(i.note||"","");return c(`${t} itibarıyla skor ${n}. Bu anda en net canlı seçenek ${s} (%${i.probability}). ${l}`,"Canlı yorum üretilemedi.")}function fn(e,a){const t=e.trackedStatus??{},n=e.analysis??{},i=t.state==="halftime"||/\u0130Y|Devre|HT/i.test(t.statusLabel||""),s=e.halftimeScore||t.halftimeScore||(i?e.liveScore||"Skor bekleniyor":null),l=Ke(e.firstHalfMarketLabel||"Birincil canlı pazar",e.firstHalfOver05Probability??0,e),o=Ke(e.secondaryMarketLabel||"İkinci pazar",e.secondaryMarketProbability??0,e),u=Ke(e.resultMarketLabel||"Maç yönü",e.resultMarketProbability??n.confidenceScore??0,e),d=[{label:l.label,probability:l.probability,note:l.note||ua(l.label,l.probability,e),tone:"primary-live-market"},{label:o.label,probability:o.probability,note:o.note||ua(o.label,o.probability,e),tone:"secondary-live-market"},{label:u.label,probability:u.probability,note:u.note||ua(u.label,u.probability,e),tone:"result-live-market"}],m=d[0],h=n.aiSummaryCards??[],p=h[0]??null,b=h[1]?.detail??"",y=c(e.liveComment||mn(e,d)||m.note||[p?.detail,b].filter(Boolean).join(" "),"Kısa yorum üretilemedi."),v="Kısa yorum",f=oa(["Canlı futbol",e.minuteLabel||t.statusLabel||"Canlı",e.liveScore||"Skor bekleniyor"]);return`
    <article class="block-card live-pick-card ${t.state==="live"?"active-live-card":""}">
      <div class="mini-top">
        <div>
          <div class="headline-pills">
            <span class="source-pill strong">#${a+1}</span>
            <span class="source-pill ${t.state==="live"?"strong":"limited"}">${r(t.statusLabel||e.minuteLabel||"Canlı")}</span>
          </div>
          <h3>${r(n.matchInfo?.homeTeam)} vs ${r(n.matchInfo?.awayTeam)}</h3>
          <p class="section-copy">${r(f)}</p>
        </div>
        <span class="source-pill strong">Güven %${n.confidenceScore??0}</span>
      </div>

      <div class="live-score-strip compact-live-strip">
        <div>
          <span>Skor</span>
          <strong>${r(e.liveScore||"Skor bekleniyor")}</strong>
        </div>
        ${s?`<div><span>İY skoru</span><strong>${r(s)}</strong></div>`:""}
        <div class="live-status-cell">
          <span>Canlı durum</span>
          <strong class="live-status-value">${r(e.minuteLabel||t.statusLabel||"Canlı")}</strong>
        </div>
      </div>

      <div class="live-market-grid single-live-market-grid">
        ${pn(m)}
      </div>

      <article class="mini-card scan-copy-card live-comment-card compact-live-comment-card">
        <h4>${r(v)}</h4>
        <p>${r(y)}</p>
      </article>

      <div class="live-chip-row">
        <span class="history-chip">Ana öneri: ${r(I(m.label))} (%${r(String(m.probability))})</span>
      </div>

      <div class="history-actions live-card-actions">
        <button class="ghost-btn" type="button" data-action="track-live-match" data-live-index="${a}">Takibe Al</button>
        <button class="ghost-btn" type="button" data-action="analyze-live-match" data-live-index="${a}">Detay Analiz Et</button>
      </div>
    </article>
  `}function pn(e){const a=Number.isFinite(e.probability)?Math.max(0,Math.min(100,Number(e.probability))):0;return`
    <article class="mini-card scan-copy-card live-market-card ${e.tone}">
      <div class="live-market-head">
        <h4>${r(I(e.label))}</h4>
        <span class="prob-chip">%${r(String(a))}</span>
      </div>
      <p>${r(e.note)}</p>
      <span class="confidence-band-meta">Pazar güven bandı</span>
      <div class="confidence-band" aria-hidden="true">
        <span class="confidence-fill" style="width:${a}%"></span>
      </div>
    </article>
  `}function mt(e){ye=e,wa.classList.add("hidden"),X.classList.remove("hidden");const a=e.matchInfo??{},t=e.sourceStatus??{label:"Kaynak bilgisi yok",detail:"Kaynak modu belirlenemedi.",health:"limited",fallbackUsed:!1},n=Z(e.sourceLabel,t,e.demoMode),i=Z(t.label,t,e.demoMode),s=$s(e.matchInfo?.locationType,t),l=ei(e),o=la(a.matchDate,a.matchTime);La.textContent=M(e.demoMode?"Demo veri":t.fallbackUsed?"Yedek akış":"Canlı veri"),Ee(e.aiStatusMessage||"Yerel analiz motoru hazır.");const u=e.probabilities??{},d=e.markets??{},m=Number.isFinite(d.over25)?d.over25:50,h=Number.isFinite(d.over35)?d.over35:50,p=d.projectedGoals??"-",b=Math.max(0,Math.min(100,100-m)),y=Un(m,p),v=e.recommendations??[],f=e.recentMatches??[],k=e.h2hMatches??[],w=e.leagueStandings??[],D=e.aiSummaryCards??[],Y=e.marketSpecialists??[],H=e.leagueProfile??null,C=e.hardFilter??null,T=e.detailModules??[],P=yn(e,"Maç detay motoru ana verileri birlikte okudu."),N=ti(e.oddsMovement??null,l?.oddsSnapshots??[]),q=De(e),V=[{title:"Kısa karar",detail:q.verdict},{title:"Neden bu çıktı?",detail:q.reason},{title:"Hangi durumda bozulur?",detail:q.risk}],Ct=vs(e,t),zt=gs(e),It=ys(e),Nt=bs(e),Gt=v.length?v.map(Ln).join(""):'<div class="scan-empty">Bu eşleşme için güvenli öneri çıkmadı.</div>',Et=Y.length?Y.map(Gn).join(""):'<div class="scan-empty">Pazar uzmanlığı için ek veri üretilmedi.</div>';X.innerHTML=`
    <div class="analysis-stack">
      <section class="match-shell">
        <div class="match-headline">
          <div>
            <div class="headline-pills">
              <span class="source-pill ${$(t.health)}">${r(n)}</span>
              <span class="source-pill ${$(t.health)}">${r(i)}</span>
            </div>
            <h3>${r(a.homeTeam)} vs ${r(a.awayTeam)}</h3>
            <p>${r(a.league)}</p>
          </div>
          <div class="meta-block">
            <div>${r(o)}</div>
            <div>${r(s)}</div>
            <div class="analysis-head-actions">${l?.tracked?'<span class="source-pill strong">Takipte</span>':'<button class="ghost-btn analysis-track-btn" type="button" data-action="track-analysis">Takibe Al</button>'}</div>
            <div>Güven skoru: ${e.confidenceScore}%</div>
          </div>
        </div>

        <div class="metric-strip">
          ${ne("1",u.homeWin??0,"Ev sahibi kazanır")}
          ${ne("X",u.draw??0,"Beraberlik")}
          ${ne("2",u.awayWin??0,"Deplasman kazanır")}
          ${ne("KG Var",u.bttsYes??0,"İki takım da gol bulur")}
        </div>
      </section>

      <section class="verdict-grid">
        ${V.map(bn).join("")}
      </section>

      <section class="strategy-grid">
        ${C?In(C):""}
        ${H?Nn(H):""}
        ${N?Cn(N):""}
      </section>

      <section class="detail-engine-card block-card">
        <div class="section-head compact-section-head">
          <h3>Maç detay motoru</h3>
          <span class="source-pill limited">${r(e.sharpMode?"Keskin filtre aktif":"Standart filtre")}</span>
        </div>
        <p class="section-copy">${r(P)}</p>
        <div class="detail-modules-grid">
          ${T.length?T.map(xt=>zn(xt,e)).join(""):'<div class="scan-empty">Detay modülleri üretilmedi.</div>'}
        </div>
      </section>

      <section class="analysis-meta-grid">
        ${gn(t)}
        ${Ct.map($n).join("")}
      </section>

      ${kn(e.aiLayerUsed,e.aiModelLabel,D)}

      <section class="dual-grid">
        <article class="block-card">
          <div class="section-head compact-section-head">
            <h3>Ana öneriler</h3>
          </div>
          <div class="stack-list">
            ${Gt}
          </div>
        </article>

        <article class="block-card">
          <div class="section-head compact-section-head">
            <h3>Pazar uzmanlığı</h3>
          </div>
          <div class="market-specialists-grid">
            ${Et}
          </div>
          <div class="fact-row compact-fact-row">
            ${da("2.5 Üst",`${m}%`,d.over25Note,m>=58?"emerald":"neutral")}
            ${da("2.5 Alt",`${b}%`,y,b>=58?"calm":"neutral")}
            ${da("3.5 Üst",`${h}%`,d.over35Note,h>=52?"warm":"neutral")}
            ${xn("Gol beklentisi",p,"Tempo, savunma kırılganlığı ve skor sürekliliği birlikte işlendi.")}
          </div>
        </article>
      </section>

      <section class="triple-grid simplified-grid">
        <article class="block-card">
          <div class="section-head compact-section-head">
            <h3>Form tablosu</h3>
          </div>
          <p class="section-copy">${r(zt)}</p>
          ${_n(f)}
        </article>

        <article class="block-card">
          <div class="section-head compact-section-head">
            <h3>H2H tablosu</h3>
          </div>
          <p class="section-copy">${r(It)}</p>
          ${Bn(k)}
        </article>

        <article class="block-card">
          <div class="section-head compact-section-head">
            <h3>Puan tablosu</h3>
          </div>
          <p class="section-copy">${r(Nt)}</p>
          ${Hn(w)}
        </article>
      </section>

      <p class="footer-note">Bu çıktı, linkte bulunan skor verilerini ağırlıklı form modeliyle yorumlar. JS ile sonradan yüklenen veya eksik sayfalarda doğruluk düşer. Çıktı olasılıksaldır; kesin sonuç ya da bahis garantisi vermez.</p>
    </div>
  `}function kn(e,a,t){return t.length?`
    <section class="ai-layer-card">
      <div class="section-head">
        <h3>İkinci AI katmanı</h3>
        <span class="ai-chip ${e?"active":"idle"}">${r(e?a||"AI aktif":"AI beklemede")}</span>
      </div>
      <div class="ai-card-grid">
        ${t.map(wn).join("")}
      </div>
    </section>
  `:""}function Va(e,a,t,n,i){const s=n==="avoid"?"Risk havuzu":"Güven havuzu";return`
    <section class="scan-section">
      <div class="scan-section-head">
        <div>
          <h3>${r(e)}</h3>
          <p>${r(a)}</p>
        </div>
        <span class="source-pill ${n==="avoid"?"fallback":"strong"}">${r(s)} • ${t.length}</span>
      </div>
      ${t?.length?`<div class="scan-picks-grid">${t.map(l=>hn(l,n,i)).join("")}</div>`:`<div class="scan-empty">${r(n==="avoid"?"Uzak dur havuzuna düşen maç çıkmadı.":"Minimum güven eşiğini geçen maç çıkmadı.")}</div>`}
    </section>
  `}function hn(e,a="top",t=74){const n=e.analysis,i=n.sourceStatus??{health:"limited"},s=a==="avoid",l=n.aiLayerUsed?(n.aiSummaryCards??[])[0]??null:null,o=De(n,s?"avoid":"scan"),u=F(o.verdict,120),d=F(o.reason,120),m=F(o.risk,120),h=vn(e,n);return`
    <article class="block-card scan-pick-card ${s?"avoid-card":""} rank-${e.rank}">
      <div class="mini-top">
        <span class="scan-rank">#${e.rank}</span>
        <span class="source-pill ${$(i.health||"limited")}">${r(s?`Güven %${e.reliabilityScore}`:`Tarama skoru %${e.reliabilityScore}`)}</span>
      </div>

      <div class="scan-headline">
        <h3>${r(n.matchInfo.homeTeam)} vs ${r(n.matchInfo.awayTeam)}</h3>
        <p class="section-copy">${r(oa([n.matchInfo.league,la(n.matchInfo.matchDate,n.matchInfo.matchTime)]))}</p>
      </div>

      <div class="scan-badges">
        <span class="history-chip">${r(s?"Kırılgan market":"Ana öneri")}: ${r(e.safeMarket)} (%${e.safeMarketProbability})</span>
        <span class="history-chip">${r(s?"Risk yönü":"Sonuç yönü")}: ${r(h)} (%${e.resultProbability})</span>
        <span class="history-chip">${r(`Model güveni: %${n.confidenceScore}`)}</span>
        ${s&&e.reliabilityScore<t?`<span class="history-chip">${r(`Eşik altı: %${t}`)}</span>`:""}
      </div>

      <div class="scan-summary-stack">
        <article class="mini-card scan-copy-card">
          <h4>${r(s?"Uzak dur kararı":"Kısa karar")}</h4>
          <p>${r(u)}</p>
        </article>
        <article class="mini-card scan-copy-card">
          <h4>${r(s?"Neden riskli?":"Neden bu maç?")}</h4>
          <p>${r(d)}</p>
        </article>
        <article class="mini-card scan-copy-card">
          <h4>Risk notu</h4>
          <p>${r(m)}</p>
        </article>
      </div>

      ${l?`
          <div class="scan-ai-callout">
            <strong>${r(l.title||"AI notu")}</strong>
            <p>${r(F(l.detail,135))}</p>
          </div>
        `:""}

        <div class="scan-card-actions">
          <button class="ghost-btn analysis-track-btn" type="button" data-action="track-scan-pick" data-variant="${$(a)}" data-rank="${e.rank}">
            Takibe Al
          </button>
        </div>
    </article>
  `}function vn(e,a){const t=M(e.safeMarket||""),n=a.matchInfo?.homeTeam||"Ev sahibi",i=a.matchInfo?.awayTeam||"Deplasman";return t==="1X"?`${n} yenilmez`:t==="X2"?`${i} yenilmez`:t==="Beraberlik"?"Beraberlik senaryosu":t.startsWith("1 (")||t.startsWith("2 (")?e.resultLabel:e.resultCode==="1"?`${n} tarafı önde`:e.resultCode==="2"?`${i} tarafı önde`:"Denge yüksek"}function Ga(e){return/\/program\/canli\//i.test(e)}function Ea(e){return/\/program\//i.test(e)&&!Ga(e)&&!/\/mac-detay\//i.test(e)}function ne(e,a,t,n={}){const i=n.suffix??"";return`
    <article class="metric-card">
      <span>${$(e)}</span>
      <strong>${r(`${a}${i}`)}</strong>
      <small>${r(t)}</small>
    </article>
  `}function bn(e){return`
    <article class="mini-card verdict-card">
      <h4>${r(e.title)}</h4>
      <p>${r(e.detail)}</p>
    </article>
  `}function gn(e){const a=Z(e.label,e),t=e.fallbackUsed?"İstatistik servisi yerine HTML yedek akış kullanıldı.":a==="İstatistik API"?"Birincil istatistik akışıyla son maç ve H2H verisi alındı.":a==="HTML çözümleme"?"Maç verisi sayfa HTML içeriğinden doğrudan okundu.":c(e.detail);return`
    <article class="mini-card source-status-card ${$(e.health)}">
      <div class="mini-top">
        <h4>Kaynak dayanıklılığı</h4>
        <span class="pill status-pill ${$(e.health)}">${r(a)}</span>
      </div>
      <strong>${r(e.fallbackUsed?"Yedek akış aktif":"Birincil akış aktif")}</strong>
      <p>${r(t)}</p>
    </article>
  `}function ae(e,a=0){const t=Number(e);return Number.isFinite(t)?Math.max(0,Math.min(99,Math.round(t))):a}function yn(e,a="Maç detay motoru ana verileri birlikte okudu."){const t=De(e),n=e.sharpMode?"Keskin mod açık.":"Standart mod açık.",i=t.marketLabel?"Bu maçta öne çıkan yön "+I(t.marketLabel)+".":"";return c(n+" Form, saha dengesi, puan tablosu ve gol ritmi birlikte değerlendirildi. "+i+" Genel güven %"+ae(e.confidenceScore)+".",a)}function Sn(e,a=null){const t=c(e?.label,"Detay kartı"),n=M(t).toLocaleLowerCase("tr-TR"),i=a?Mt(a):{formLine:""},s=a?_a(a):{shortLine:"",reasonLine:""},l=a?.probabilities??{},o=a?.markets??{},u=ae(o.over25,50),d=Tt(o.projectedGoals,2.6),m=ae(l.homeWin,0),h=ae(l.draw,0),p=ae(l.awayWin,0),b=Array.isArray(a?.h2hMatches)?a.h2hMatches.length:0;let y=c(e?.summary,"Detay bulunamadı.");if(n.includes("form"))y=i.formLine?i.formLine.replace(/^Son maç formu:\s*/u,""):"Son maç formu bu tarafı destekliyor.";else if(n.includes("iç dış")||n.includes("ic dis")||n.includes("saha deng"))y="İç saha ve deplasman verisi maçın hangi tarafa kayabileceğini gösteriyor.";else if(n.includes("puan"))y=s.reasonLine||s.shortLine||"Puan tablosu taraf seçimini destekliyor.";else if(n.includes("gol ritmi")||n.includes("gol profili"))y=`Beklenen gol ${d.toFixed(2)} seviyesinde. 2.5 Üst tarafı %${u} ile önde.`;else if(n.includes("h2h"))y=b?`İki takım arasında ${b} maçlık geçmiş var; bu veri sadece destek sinyali veriyor.`:"İki takım geçmişi sınırlı; bu başlık tek başına karar üretmez.";else if(n.includes("taraf ayr")){const v=Math.max(m,p)-Math.min(m,p);y=`1 %${m} • X %${h} • 2 %${p}. Taraf farkı ${v>=20?"net":"temkinli"} görünüyor.`}else n.includes("kaynak")?y=a?.sourceStatus?.fallbackUsed?"Yedek veri akışı kullanıldı; bu yüzden yorum daha dikkatli okunmalı.":"Birincil veri akışı aktif; veri kalitesi yeterli görünüyor.":(n.includes("güven")||n.includes("guven"))&&(y=`Model güveni %${ae(a?.confidenceScore,0)}. Kaynak ve teyit katmanı birlikte okundu.`);return{label:t,score:ae(e?.score,0),summary:F(y,110)}}function $n(e){return`
    <article class="mini-card confidence-card">
      <div class="mini-top">
        <h4>${r(e.label)}</h4>
        <span class="prob-chip">${ae(e.score)}</span>
      </div>
      <p>${r(F(e.detail,130))}</p>
    </article>
  `}function wn(e){return`
    <article class="mini-card ai-mini-card">
      <h4>${r(e.title)}</h4>
      <p>${r(e.detail)}</p>
    </article>
  `}function Ln(e){return`
    <article class="mini-card recommendation-card ${On(e)}">
      <div class="mini-top">
        <h4>${r(e.market)}</h4>
        <span class="pill ${$(e.riskClass)}">${r(e.riskLabel)}</span>
      </div>
      <strong>${e.probability}%</strong>
      <p>${r(En(e))}</p>
    </article>
  `}function Tn(e,a=!1){return e.length?`
    <section class="scan-section">
      <div class="scan-section-head">
        <div>
          <h3>Kupon modu</h3>
          <p>Tarama havuzundan otomatik oluşturulan güvenli, dengeli ve değer odaklı kupon paketleri.</p>
        </div>
        <span class="source-pill strong">Kupon ${e.length}</span>
      </div>
      <div class="coupon-grid">
        ${e.map((t,n)=>Mn(t,n,a)).join("")}
      </div>
    </section>
  `:""}function Mn(e,a,t=!1){return`
    <article class="block-card coupon-card">
      <div class="mini-top">
        <div>
          <h4>${r(e.title)}</h4>
          <p class="section-copy">${r(e.strategy)}</p>
        </div>
        <span class="source-pill strong">${r(e.riskLabel)} • %${e.combinedConfidence}</span>
      </div>
      <p class="section-copy">${r(e.autoTrackHint||(t?"Tarama sonrası bu paket otomatik takibe alınır.":"Bu paket tek tıkla takibe alınabilir."))}</p>
      <button class="ghost-btn coupon-track-btn" type="button" data-action="track-coupon" data-coupon-index="${a}">Kuponu Takibe Al</button>
      <div class="coupon-legs">
        ${(e.legs??[]).map(n=>`
          <div class="coupon-leg">
            <strong>${r(n.matchLabel)}</strong>
            <span>${r(n.market)} • %${n.probability}</span>
            <p>${r(F(An(n),120))}</p>
          </div>
        `).join("")}
      </div>
    </article>
  `}function An(e){const a=c(e?.market||"","?neri"),t=c(e?.summary||"","");if(!t)return`${a} tarafı bu kupon için daha güvenli bulundu.`;const n=a.toLocaleLowerCase("tr-TR");return n==="1x"||n==="x2"?`${a} tarafı, doğrudan sonuca göre daha güvenli bulundu.`:n.includes("Üst")?`${a} seçimi, maçın gollü geçme ihtimali daha yüksek görüldüğü için öne çıktı.`:n.includes("alt")?`${a} seçimi, maç temposunun daha kontrollü kalma ihtimali nedeniyle öne çıktı.`:n.includes("kg var")?"İki takımın da skor bulma ihtimali yüksek göründü.":n.includes("kg yok")?"Taraflardan birinin skor üretememe ihtimali daha yüksek göründü.":t}function Cn(e){return`
    <article class="block-card strategy-card odds-movement-card ${$(e.direction||"neutral")}">
      <div class="mini-top">
        <div>
          <h4>${r(e.label||"Oran akışı")}</h4>
          <p class="section-copy">${r(e.source||"")}</p>
        </div>
        <span class="source-pill strong">%${e.score}</span>
      </div>
      <p>${r(e.detail)}</p>
    </article>
  `}function zn(e,a=null){const t=Sn(e,a);return`
    <article class="mini-card detail-module-card ${$(e.tone||"neutral")}">
      <div class="mini-top">
        <h4>${r(t.label)}</h4>
        <span class="prob-chip">${t.score}</span>
      </div>
      <p>${r(t.summary)}</p>
    </article>
  `}function In(e){const a=e.allow?"strong":"fallback",t=e.allow?e.title||"Filtre onayı":e.title||"Sert filtre aktif";return`
    <article class="block-card strategy-card ${e.allow?"filter-pass":"filter-block"}">
      <div class="mini-top">
        <h4>${r(t)}</h4>
        <span class="source-pill ${a}">${r(e.allow?"Açık":"Bloklu")}</span>
      </div>
      <p>${r(e.reason)}</p>
    </article>
  `}function Nn(e){return`
    <article class="block-card strategy-card league-profile-card">
      <div class="mini-top">
        <h4>${r(e.title||"Lig profili")}</h4>
        <span class="source-pill limited">${r(e.style||"Dengeli oyun")}</span>
      </div>
      <p>${r(e.summary)}</p>
      <div class="strategy-subline">
        <span>${r(`Bias: ${e.biasMarket||"-"}`)}</span>
        <span>${r(e.caution||"")}</span>
      </div>
    </article>
  `}function Gn(e){return`
    <article class="mini-card market-insight-card market-specialist-card ${$(e.tone||"neutral")}">
      <div class="market-specialist-head">
        <div>
          <h4>${r(e.slot)}</h4>
          <div class="market-specialist-market">${r(e.market)}</div>
        </div>
        <strong class="market-specialist-prob">%${e.probability}</strong>
      </div>
      <p>${r(F(e.summary,120))}</p>
    </article>
  `}function En(e){const a=M(e.market||""),t=Number(e.probability)||0;return a==="Uzak Dur"?`Bu eşleşmede fiyat kovalamak yerine disiplinli şekilde pas geçmek daha doğru. Güven %${t}.`:a==="1X"||a==="X2"?`Taraf pazarı tam kopmadığı için korumalı çizgi tercih edildi. Güven %${t}.`:a.includes("Üst")||a.includes("Ust")?`Gol ritmi açık oyunu destekliyor. Ana gol pazarı %${t} bandında.`:a.includes("Alt")?`Tempo kontrollü kaldığı için alt senaryosu öne çıkıyor. Güven %${t}.`:a.includes("KG")?`İki takımın skor üretim eşiğine göre KG pazarı %${t} bandında değerlendirildi.`:`Ana öneri ${a}. Model bu pazarı %${t} bandında tutuyor.`}function da(e,a,t,n="neutral"){return`
    <article class="fact-card ${n}">
      <h4>${$(e)}</h4>
      <strong>${r(a)}</strong>
      <p>${r(t)}</p>
    </article>
  `}function xn(e,a,t){return`
    <article class="fact-card">
      <h4>${$(e)}</h4>
      <strong>${r(a)}</strong>
      <p>${r(t)}</p>
    </article>
  `}function _n(e){return`
    <table class="list-table compact-list-table recent-table">
      <thead>
        <tr>
          <th>Takım</th>
          <th>Form</th>
          <th>Gol / momentum</th>
        </tr>
      </thead>
      <tbody>
        ${e.map(a=>Rn(a)).join("")}
      </tbody>
    </table>
  `}function Rn(e){const a=ft(e);return`
    <tr>
      <td>
        <div class="table-cell-title">${r(a.team)}</div>
      </td>
      <td>
        <div class="table-cell-title">${r(a.formLine)}</div>
        <div class="table-cell-sub">${r(a.pointsLine)}</div>
      </td>
      <td>
        <div class="table-cell-title">${r(a.goalLine)}</div>
        <div class="table-cell-sub">${r(a.momentumLine)}</div>
      </td>
    </tr>
  `}function Bn(e){return!e.length||e.length===1&&c(e[0]?.score,"-")==="Veri yok"?'<div class="scan-empty">Bu eşleşme için H2H verisi bulunamadı.</div>':`
    <table class="list-table compact-list-table h2h-table">
      <thead>
        <tr>
          <th>Tarih</th>
          <th>Skor</th>
          <th>Sonuç</th>
        </tr>
      </thead>
      <tbody>
        ${e.map(a=>Dn(a)).join("")}
      </tbody>
    </table>
  `}function Dn(e){const a=Fn(e);return`
    <tr>
      <td>
        <div class="table-cell-title">${r(a.date)}</div>
      </td>
      <td>
        <div class="table-cell-title">${r(a.scoreLine)}</div>
        <div class="table-cell-sub">${r(a.fixtureLine)}</div>
      </td>
      <td>
        <div class="table-cell-title">${r(a.outcome)}</div>
      </td>
    </tr>
  `}function Hn(e){return e.length?`
    <table class="list-table standings-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Takım</th>
          <th>O</th>
          <th>P</th>
        </tr>
      </thead>
      <tbody>
        ${e.map(a=>Pn(a)).join("")}
      </tbody>
    </table>
  `:'<div class="scan-empty">Okunabilir puan tablosu verisi çıkmadı.</div>'}function Pn(e){return`
    <tr class="${e.highlight?"standings-highlight":""}">
      <td><div class="table-cell-title">${r(e.position)}</div></td>
      <td>
        <div class="table-cell-title">${r(e.team)}</div>
        <div class="table-cell-sub">${r(`${e.won}G ${e.draw}B ${e.lost}M • Av ${e.goalDiff>=0?`+${e.goalDiff}`:e.goalDiff} • Form ${e.form}`)}</div>
      </td>
      <td><div class="table-cell-title">${r(e.played)}</div></td>
      <td><div class="table-cell-title">${r(e.points)}</div></td>
    </tr>
  `}function ja(e){return(c(e,"").match(/-?\d+(?:[.,]\d+)?/g)??[]).map(a=>Number.parseFloat(a.replace(",",".")))}function ft(e){const a=c(e.team,"Takım"),t=ja(e.form),n=ja(e.goalAverage),i=Number.isFinite(t[0])?Math.round(t[0]):0,s=Number.isFinite(t[1])?Math.round(t[1]):0,l=Number.isFinite(t[2])?Math.round(t[2]):0,o=Number.isFinite(t.at(-1))?t.at(-1):null,u=Number.isFinite(n[0])?n[0]:null,d=Number.isFinite(n[1])?n[1]:null,m=Number.isFinite(n.at(-1))?Math.round(n.at(-1)):null;return{team:a,formLine:`${i}G ${s}B ${l}M`,pointsLine:o!==null?`${o.toFixed(2)} puan`:c(e.form,"-"),goalLine:u!==null&&d!==null?`${u.toFixed(2)} atıyor • ${d.toFixed(2)} yiyor`:c(e.goalAverage,"-"),momentumLine:m!==null?`Momentum ${m}`:"Momentum verisi yok"}}function Fn(e){const a=c(e.date,"-"),t=c(e.score,"-"),n=c(e.outcome,"-"),i=Ra(n)||n==="-"?"Sonuç bilgisi sınırlı.":n,s=t==="Veri yok"||/h2h/i.test(n)||/bulunamad/i.test(n),l=t.match(/(.+?)\s+(\d+)\s*[-:]\s*(\d+)\s+(.+)/);if(s)return{date:"-",scoreLine:"Veri yok",fixtureLine:"-",outcome:"Bu eşleşme için H2H verisi bulunamadı."};if(!l)return{date:a,scoreLine:t,fixtureLine:"-",outcome:i};const o=c(l[1],"Ev sahibi"),u=Number.parseInt(l[2],10),d=Number.parseInt(l[3],10),m=c(l[4],"Deplasman");let h="Beraberlik";return u>d?h=`${o} kazandı`:d>u&&(h=`${m} kazandı`),{date:a,scoreLine:`${u}-${d}`,fixtureLine:`${o} • ${m}`,outcome:h}}function Un(e,a){const t=Number.parseFloat(String(a).replace(",","."));return 100-e>=58||!Number.isNaN(t)&&t<=2.45?"2.5 alt tarafı daha dengeli. Maçın kontrollü akma ihtimali canlı.":100-e>=50?"2.5 alt senaryosu masada. Özellikle ilk bölüm yavaş geçerse değer kazanır.":"2.5 alt tarafı ikinci planda kalıyor; erken gol üst ihtimalini büyütür."}function On(e){const a=c(e.market,"");return a.includes("2.5 Üst")&&e.probability>=58?"emerald-signal":a.includes("2.5 Alt")&&e.probability>=56?"calm-signal":""}function Kn(e){const a=[...e].filter(f=>f?.result&&f?.topRecommendation?.market).sort((f,k)=>new Date(k.result?.savedAt||k.analyzedAt||0)-new Date(f.result?.savedAt||f.analyzedAt||0)).slice(0,fa),t=new Map,n=new Map,i=new Map,s=new Map,l=new Map,o=new Map,u=new Map;let d=0,m=0,h=0,p=0,b=0;for(const f of a){const k=pe(f.topRecommendation?.market,f.result,f);if(!k)continue;const w=pt(f),D=w==="live"?"Canlı":"Prematch",Y=Vn(f.matchTime),H=Jn(Y);if(d+=1,b+=Number(f.confidenceScore)||0,k.hit)m+=1;else{const V=Qn(f,k);Yn(l,V.key,V.label,f.confidenceScore)}const C=pe(f.playedMarket,f.result,f);C&&(h+=1,C.hit&&(p+=1));const T=kt(f.topRecommendation?.market),P=Zn(T);if(ve(t,T,P,k.hit,f.confidenceScore),ve(i,w,D,k.hit,f.confidenceScore),ve(s,Y,H,k.hit,f.confidenceScore),w==="live"){const V=Xn(f.capturedScore||f.liveScore,f.capturedMinuteLabel||f.liveStatusLabel||"",f.halftimeScore||"");V.key&&(ve(o,V.key,V.label,k.hit,f.confidenceScore),ve(u,`${V.key}::${T}`,`${V.label} • ${P}`,k.hit,f.confidenceScore))}const N=ht(f.league);n.has(N)||n.set(N,{key:N,league:N,sampleSize:0,hits:0,playedSampleSize:0,playedHits:0,confidenceTotal:0,marketBuckets:new Map});const q=n.get(N);q.sampleSize+=1,q.confidenceTotal+=Number(f.confidenceScore)||0,k.hit&&(q.hits+=1),C&&(q.playedSampleSize+=1,C.hit&&(q.playedHits+=1)),ve(q.marketBuckets,T,P,k.hit,f.confidenceScore)}const y=be(t),v=[...n.values()].map(f=>({league:f.league,sampleSize:f.sampleSize,hits:f.hits,hitRate:J(f.hits,f.sampleSize),playedSampleSize:f.playedSampleSize,playedHits:f.playedHits,playedHitRate:J(f.playedHits,f.playedSampleSize),avgConfidence:f.sampleSize?Math.round(f.confidenceTotal/f.sampleSize):0,marketStats:be(f.marketBuckets)})).sort((f,k)=>k.hitRate!==f.hitRate?k.hitRate-f.hitRate:k.sampleSize-f.sampleSize);return{resolvedCount:d,topHits:m,topHitRate:J(m,d),playedResolvedCount:h,playedHits:p,playedHitRate:J(p,h),avgConfidence:d?Math.round(b/d):0,calibrationReady:d>=$a,markets:y,leagues:v,modeStats:be(i),hourBands:be(s),liveScenarios:be(o),liveScenarioMarkets:be(u),missReasons:qn(l)}}function ve(e,a,t,n,i){e.has(a)||e.set(a,{key:a,label:t,sampleSize:0,hits:0,confidenceTotal:0});const s=e.get(a);s.sampleSize+=1,s.confidenceTotal+=Number(i)||0,n&&(s.hits+=1)}function Yn(e,a,t,n=0){e.has(a)||e.set(a,{key:a,label:t,sampleSize:0,hits:0,confidenceTotal:0});const i=e.get(a);i.sampleSize+=1,i.confidenceTotal+=Number(n)||0}function be(e){return[...e.values()].map(a=>({key:a.key,label:a.label,sampleSize:a.sampleSize,hits:a.hits,hitRate:J(a.hits,a.sampleSize),avgConfidence:a.sampleSize?Math.round(a.confidenceTotal/a.sampleSize):0})).sort((a,t)=>t.hitRate!==a.hitRate?t.hitRate-a.hitRate:t.sampleSize-a.sampleSize)}function qn(e){return[...e.values()].map(a=>({key:a.key,label:a.label,sampleSize:a.sampleSize,avgConfidence:a.sampleSize?Math.round(a.confidenceTotal/a.sampleSize):0})).sort((a,t)=>t.sampleSize-a.sampleSize)}function pt(e){const a=M(`${e?.analysisMode||""} ${e?.trackingSource||""} ${e?.sourceStatus?.label||""} ${e?.sourceStatus?.mode||""} ${e?.sourceLabel||""}`).toLowerCase();return a.includes("canlı")||a.includes("canli")?"live":"prematch"}function Vn(e=""){return hi(e||"")}function jn(e=0,a=0,t=0,n=!1){return e<15?a===0?"fh_early_cagey":"fh_early_open":e<45?a===0?"fh_cagey":a===1?"fh_single_goal":a===2?"fh_two_goal":"fh_open_trade":n?e<60?a>=4?"sh_open_trade":t>=2?"sh_one_side":"sh_balanced":e<78?a>=4&&t<=1?"late_goal_trade":t>=2?"late_lead_control":a<=2?"late_tight":"late_balanced":t>=2?"closing_lead":"closing_total":a>=3?"live_total_focus":"live_result_focus"}function Wn(e){switch(e){case"fh_early_cagey":return"Erken ilk yarı - kapalı akış";case"fh_early_open":return"Erken ilk yarı - açık giriş";case"fh_cagey":return"İlk yarı - düşük tempo";case"fh_single_goal":return"İlk yarı - tek gollü denge";case"fh_two_goal":return"İlk yarı - iki gollü çizgi";case"fh_open_trade":return"İlk yarı - açık gol trafiği";case"sh_one_side":return"İkinci yarı - tek taraflı baskı";case"sh_balanced":return"İkinci yarı - dengeli tempo";case"sh_open_trade":return"İkinci yarı - açık gol trafiği";case"late_goal_trade":return"Son bölüm - gol trafiği";case"late_lead_control":return"Son bölüm - skor koruma";case"late_tight":return"Son bölüm - düşük tempo";case"late_balanced":return"Son bölüm - dengeli akış";case"closing_lead":return"Kapanış - tek taraflı skor";case"closing_total":return"Kapanış - toplam çizgisi";case"live_total_focus":return"Canlı - toplam çizgisi";case"live_result_focus":return"Canlı - sonuç çizgisi";default:return"Canlı senaryo"}}function Xn(e,a,t=""){const n=le(a||""),i=typeof e=="string"?e:Number.isInteger(e?.homeGoals)&&Number.isInteger(e?.awayGoals)?`${e.homeGoals}-${e.awayGoals}`:"",s=Te(i),l=c(t||"",""),o=/(\d+)\s*[-:]\s*(\d+)/.test(l),u=jn(n,s.totalGoals,Math.abs(s.homeGoals-s.awayGoals),o);return{key:u,label:Wn(u),minute:n,totalGoals:s.totalGoals,goalDiff:Math.abs(s.homeGoals-s.awayGoals),hasHalftimeScore:o}}function Jn(e){switch(e){case"morning":return"Sabah-öğle";case"afternoon":return"Öğleden sonra";case"prime":return"Akşam prime";case"late":return"Geç saat";default:return"Saat belirsiz"}}function Qn(e,a){const t=I(e?.topRecommendation?.market||""),n=e?.result||{},i=(Number(n.homeGoals)||0)+(Number(n.awayGoals)||0),s=pt(e)==="live",l=kt(t),o=Number(e?.confidenceScore)||0;return e?.sourceStatus?.fallbackUsed||/not found|e\u015fle\u015fmedi|do\u011frulanamad\u0131|dogrulanamadi/i.test(String(e?.liveNote||""))?{key:"source_drift",label:"Canlı veri sapması"}:l==="totals_over"&&!a.hit?i<=1?{key:"tempo_drop",label:"Tempo düştü"}:{key:"line_high",label:"Çizgi fazla yukarıdaydı"}:l==="totals_under"&&!a.hit?i>=4?{key:"early_goal",label:"Erken gol maçı açtı"}:{key:"late_break",label:"Geç kırılma geldi"}:(l==="hard_side"||l==="double_chance"||l==="draw")&&!a.hit?o>=72?{key:"wrong_side",label:"Yanlış market seçimi"}:{key:"weak_edge",label:"Taraf ayrışması zayıftı"}:(l==="btts_yes"||l==="btts_no")&&!a.hit?{key:"goal_profile",label:"Gol profili ters aktı"}:s?{key:"live_shift",label:"Canlı akış yön değiştirdi"}:{key:"other",label:"Diğer"}}function J(e,a){return a?Math.round(e/a*100):0}function kt(e){const a=M(String(e||""));return a.startsWith("1X")||a.startsWith("X2")?"double_chance":a.startsWith("1 (")||a.startsWith("2 (")||a==="1"||a==="2"?"hard_side":a==="Beraberlik"?"draw":a.includes("Üst")||a.includes("Ust")?"totals_over":a.includes("Alt")?"totals_under":a==="KG Var"?"btts_yes":a==="KG Yok"?"btts_no":a==="Uzak Dur"?"avoid":"other"}function Zn(e){switch(e){case"hard_side":return"Direkt taraf";case"double_chance":return"Çifte şans";case"draw":return"Beraberlik";case"totals_over":return"Üst pazarları";case"totals_under":return"Alt pazarları";case"btts_yes":return"KG Var";case"btts_no":return"KG Yok";case"avoid":return"Uzak Dur";default:return"Diğer"}}function ht(e){return c(e,"Bilinmeyen lig")||"Bilinmeyen lig"}function ei(e,a=null){const t=Array.isArray(a)?a:se(),n=e?.analysisId||Lt(e?.matchInfo||{});return t.find(i=>i.id===n)??null}function vt(e,a=new Date().toISOString()){return e?{sampledAt:a,score:Number(e.score)||0,direction:c(e.direction,"stabil"),source:c(e.source,"iddaa sportsbook"),marketDepth:Number(e.marketDepth)||0,oddsChannels:Number(e.oddsChannels)||0,liveOdds:!!e.liveOdds}:null}function ai(e=[],a=null){const t=Array.isArray(e)?e.filter(Boolean):[];if(!a)return t.slice(-8);const n=t.at(-1);return n&&n.marketDepth===a.marketDepth&&n.oddsChannels===a.oddsChannels&&!!n.liveOdds==!!a.liveOdds&&c(n.direction,"")===c(a.direction,"")?t.slice(-8):[...t,a].slice(-8)}function ti(e,a=[]){if(!e)return null;const t=vt(e),n=Array.isArray(a)?a.filter(Boolean):[],i=n.at(-1)??null,s={...e};if(!i||!t)return{...s,detail:c(s.detail),source:c(s.source)};const l=t.marketDepth-(Number(i.marketDepth)||0),o=t.oddsChannels-(Number(i.oddsChannels)||0),u=!!t.liveOdds!=!!i.liveOdds,d=l>=1||o>=2||u&&t.liveOdds,m=l<=-1||o<=-2||u&&!t.liveOdds;let h=c(s.direction,"stabil");d?h=t.liveOdds?"sert":"yukari":m&&(h="daralan");const p=[];l!==0&&p.push(`market derinligi ${i.marketDepth} -> ${t.marketDepth}`),o!==0&&p.push(`oran kanali ${i.oddsChannels} -> ${t.oddsChannels}`),u&&p.push(t.liveOdds?"canlı oran akışı açıldı":"canlı oran akışı kapandı");const b=d?5:m?-4:0,y=Math.max(34,Math.min(95,(Number(s.score)||0)+b)),v=p.length?`Snapshot farki: ${p.join(", ")}.`:"Son snapshot ile ayni pazar derinligi korunuyor.";return{...s,score:y,direction:h,detail:c(`${s.detail} ${v}`),source:c(`${s.source} • ${n.length+1} snapshot`)}}function ni(e,a=[]){if(!e.resolvedCount)return`
      <article class="history-card backtest-card compact-backtest-card">
        <div class="mini-top">
          <div>
            <h4>Backtest özeti</h4>
            <p class="history-meta">Henüz sonuç girilmiş kayıt yok. Final skor geldikçe lig, market ve canlı/prematch performansı burada ölçülecek.</p>
          </div>
          <span class="pill calm">Beklemede</span>
        </div>
      </article>
    `;const t=e.markets.filter(v=>v.sampleSize>=Ot).slice(0,3),n=e.leagues.filter(v=>v.sampleSize>=Da).slice(0,3),i=e.leagues.filter(v=>v.sampleSize>=Da&&v.hitRate<=50).slice(0,3),s=e.calibrationReady?"Kalibrasyon aktif":"Veri birikiyor",l=e.calibrationReady?"safe":"medium",o=e.resolvedCount>=fa?`Son ${fa} sonuç kullanıldı`:"Mevcut tüm sonuçlar kullanıldı",u=e.calibrationReady?"Lig, market, saat bandı ve canlı/prematch ayrımı artık skora etkili şekilde kalibre ediliyor.":`Kalibrasyon için en az ${$a} sonuç gerekiyor.`,d=e.playedResolvedCount?`${e.playedHits}/${e.playedResolvedCount} kupon marketi tuttu`:"Henüz kaydedilmiş kupon marketi yok",m=ki(),h=di(a),p=li(a),b=ri(a),y=ii(e,m,h);return`
    <article class="history-card backtest-card compact-backtest-card">
      <div class="mini-top">
        <div>
          <h4>Backtest özeti</h4>
          <p class="history-meta">Sonuç girilmiş ${e.resolvedCount} kayıt ölçüldü. Ana öneri, kupon tercihi ve canlı/prematch ayrımı birlikte izleniyor.</p>
        </div>
        <span class="pill ${l}">${s}</span>
      </div>

      <div class="history-tags backtest-roadmap">
        ${y.map(v=>`<span class="history-chip ${v.done?"hit":""}">${r(v.label)}: ${r(v.status)}</span>`).join("")}
      </div>

      <div class="backtest-stat-grid compact-backtest-stats backtest-stat-grid-4">
        ${Fe("Örneklem",e.resolvedCount,o)}
        ${Fe("Ana isabet",`%${e.topHitRate}`,`${e.topHits}/${e.resolvedCount} ana öneri tuttu`)}
        ${Fe("Kupon isabeti",e.playedResolvedCount?`%${e.playedHitRate}`:"-",d)}
        ${Fe("Ortalama güven",`%${e.avgConfidence}`,"Kaydedilen analiz güven ortalaması")}
      </div>

      <div class="backtest-inline-grid">
        <div class="mini-card backtest-inline-card">
          <strong>Kalibrasyon omurgası</strong>
          <p>${r(u)}</p>
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Güçlü marketler</strong>
          ${Ue(t,"Henüz yeterli market örneklemi yok.")}
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Güçlü ligler</strong>
          ${Ue(n.map(v=>({...v,label:v.league})),"Henüz yeterli lig örneklemi yok.")}
        </div>
      </div>

      <div class="backtest-inline-grid">
        <div class="mini-card backtest-inline-card">
          <strong>Canlı / prematch</strong>
          ${Ue(e.modeStats,"Canlı ve prematch ayrımı için veri yok.")}
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Saat aralıkları</strong>
          ${Ue(e.hourBands,"Saat bandı verisi oluşmadı.")}
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Neden kaçtı?</strong>
          ${si(e.missReasons,"Belirgin kaçış nedeni oluşmadı.")}
        </div>
      </div>

      <div class="backtest-inline-grid">
        <div class="mini-card backtest-inline-card">
          <strong>Canlı doğruluk turu</strong>
          <p>${r(`Son ${m.sample} sorguda başarı %${m.successRate}, bulunamayan veri %${m.notFoundRate}.`)}</p>
          <small class="panel-subtext">${r(m.topReasons.length?m.topReasons.map(v=>`${v.label} (${v.count})`).join(" • "):"Belirgin hata nedeni yok.")}</small>
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Sabit test seti</strong>
          <p>${r(`Set: ${h.size}/${$e} • çözülen ${h.resolved} • isabet %${h.hitRate}`)}</p>
          <small class="panel-subtext">${r(h.pending?`${h.pending} maç sonucu bekleniyor.`:"Set dolu ve aktif.")}</small>
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Lig kalite skoru</strong>
          <p>${r(i.length?`Düşük kalite uyarısı: ${i.map(v=>`${v.league} %${v.hitRate}`).join(" â€¢ ")}`:"Otomatik kara listeye girecek lig sinyali oluşmadı.")}</p>
        </div>
      </div>

      <div class="backtest-inline-grid">
        <div class="mini-card backtest-inline-card">
          <strong>Kupon performansı</strong>
          <p>${r(p.summary)}</p>
          <small class="panel-subtext">${r(p.detail)}</small>
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Oran akışı snapshot</strong>
          <p>${r(b.summary)}</p>
          <small class="panel-subtext">${r(b.detail)}</small>
        </div>
        <div class="mini-card backtest-inline-card">
          <strong>Canlı olay akışı</strong>
          <p>${r(`Gol bildirimi, devre, maç sonu ve senaryo kırılması takibe işlendi. Aktif olay sayısı ${b.liveTracked}.`)}</p>
          <small class="panel-subtext">${r("Bir sonraki turda kırmızı kart ve ana öneri bozuldu alarmı ayrı olay türü olarak sertleştirilecek.")}</small>
        </div>
      </div>
    </article>
  `}function ii(e,a,t){const n=Re(),i=Object.keys(n||{}).length,s=a.sample>=8,l=a.sample>=8&&a.successRate>=65,o=t.size>=Math.min(10,$e);return[{label:"1) Kalibrasyon",done:e.calibrationReady,status:e.calibrationReady?"aktif":`beklemede (${e.resolvedCount}/${$a})`},{label:"2) Canlı doğruluk",done:l,status:s?`%${a.successRate}`:`veri toplanıyor (${a.sample})`},{label:"3) Lig şablonu",done:i>0,status:i>0?`${i} kayıtlı`:"yok"},{label:"4) Takip sadeleşme",done:!0,status:"aktif"},{label:"5) Test seti",done:o,status:`${t.size}/${$e}`}]}function Fe(e,a,t){return`
    <article class="mini-card backtest-stat-card">
      <span>${r(e)}</span>
      <strong>${r(String(a))}</strong>
      <p>${r(t)}</p>
    </article>
  `}function Ue(e,a){return e.length?`
    <div class="backtest-list">
      ${e.map(t=>`
        <div class="backtest-row">
          <span>${r(t.label)}</span>
          <div>
            <strong>%${t.hitRate}</strong>
            <small>${t.hits}/${t.sampleSize}</small>
          </div>
        </div>
      `).join("")}
    </div>
  `:`<p class="panel-subtext backtest-empty">${r(a)}</p>`}function si(e,a){return e.length?`
    <div class="backtest-list">
      ${e.map(t=>`
        <div class="backtest-row">
          <span>${r(t.label)}</span>
          <div>
            <strong>${t.sampleSize}</strong>
            <small>kaçış</small>
          </div>
        </div>
      `).join("")}
    </div>
  `:`<p class="panel-subtext backtest-empty">${r(a)}</p>`}function li(e=[]){const a=(e||[]).filter(i=>i?.result&&i?.playedMarket);if(!a.length)return{summary:"Henüz kupon performans verisi yok.",detail:"Benim oynadığım market kaydedildikçe ayrı isabet raporu üretilecek."};const t=a.reduce((i,s)=>i+(pe(s.playedMarket,s.result,s)?.hit?1:0),0),n=J(t,a.length);return{summary:`${a.length} kupon kaydında isabet %${n}.`,detail:`${t}/${a.length} kayıt tuttu. Program ana önerisi ile senin pazarın artık ayrı takip ediliyor.`}}function ri(e=[]){const a=(e||[]).flatMap(s=>(s?.oddsSnapshots||[]).map(l=>({...l,tracked:!!s?.tracked})));if(!a.length)return{summary:"Henüz oran snapshot geçmişi yok.",detail:"Program analiz üretirken alınan oran akışı burada snapshot geçmişi olarak birikecek.",liveTracked:0};const t=new Map;let n=0;for(const s of a){const l=c(s.direction,"stabil");t.set(l,(t.get(l)||0)+1),s.tracked&&(n+=1)}const i=[...t.entries()].sort((s,l)=>l[1]-s[1]).slice(0,3).map(([s,l])=>`${s} (${l})`).join(" • ");return{summary:`${a.length} snapshot kaydı var. Baskın akış: ${i||"stabil"}.`,detail:"Steam move, fake move ve late drift katmanı bu birikim üstüne sertleştirilecek.",liveTracked:n}}function bt(e,a){try{const t=localStorage.getItem(e);return t?JSON.parse(t)??a:a}catch{return a}}function gt(e,a){try{localStorage.setItem(e,JSON.stringify(a))}catch{}}function oi(){const e=bt(g.benchmarkSet,[]);return Array.isArray(e)?e.filter(a=>typeof a=="string"&&a.trim()):[]}function ci(e){const a=[...new Set((e||[]).filter(t=>typeof t=="string"&&t.trim()))].slice(0,$e);return gt(g.benchmarkSet,a),a}function ui(e){const a=oi(),t=(e||[]).filter(i=>i?.result&&i?.topRecommendation?.market).sort((i,s)=>new Date(s.result?.savedAt||s.analyzedAt||0)-new Date(i.result?.savedAt||i.analyzedAt||0)).map(i=>i.id);if(a.length>=$e)return a;const n=[...a];for(const i of t)if(n.includes(i)||n.push(i),n.length>=$e)break;return ci(n)}function di(e){const a=ui(e),t=(e||[]).filter(i=>a.includes(i.id)&&i?.result&&i?.topRecommendation?.market);if(!t.length)return{size:a.length,resolved:0,hitRate:0,hitCount:0,pending:Math.max(0,a.length)};let n=0;for(const i of t)pe(i.topRecommendation?.market,i.result)?.hit&&(n+=1);return{size:a.length,resolved:t.length,hitRate:J(n,t.length),hitCount:n,pending:Math.max(0,a.length-t.length)}}function yt(){const e=bt(g.liveDiagnostics,[]);return Array.isArray(e)?e:[]}function mi(e){const a=(e||[]).slice(-180);return gt(g.liveDiagnostics,a),a}function fi(e){const a=c(e||"","").toLocaleLowerCase("tr-TR");return a?a.includes("eşleş")||a.includes("esles")?"not_eslesme":a.includes("saat")||a.includes("tarih")?"not_saat_tarih":a.includes("lig")?"not_lig":a.includes("kaynak")||a.includes("api")?"not_kaynak":"not_diger":"not_belirsiz"}function pi(e,a){const t=yt(),n=new Map((a||[]).map(s=>[s.id,ht(s.league)])),i=new Date().toISOString();for(const s of e||[]){const l=c(s?.state||"","unknown"),o=Number.isInteger(s?.homeGoals)&&Number.isInteger(s?.awayGoals),u=l==="not_found"?fi(s?.note):o?"ok":"score_missing";t.push({id:String(s?.id||""),at:i,league:n.get(s?.id)||"Bilinmeyen lig",source:c(s?.source||"","bilinmeyen"),state:l,reason:u})}mi(t)}function ki(){const a=yt().slice(-180);if(!a.length)return{sample:0,successRate:0,notFoundRate:0,topReasons:[]};const t=a.filter(l=>l.reason.startsWith("not_")).length,n=a.filter(l=>l.reason==="ok").length,i=new Map;for(const l of a){const o=l.reason;i.set(o,(i.get(o)||0)+1)}const s=[...i.entries()].filter(([l])=>l!=="ok").sort((l,o)=>o[1]-l[1]).slice(0,3).map(([l,o])=>({key:l,count:o,label:l.replace("not_eslesme","Eşleşme kaçırtma").replace("not_saat_tarih","Saat/Tarih uyuşmazlığı").replace("not_lig","Lig adı farklılığı").replace("not_kaynak","Kaynak yanıtı zayıf").replace("score_missing","Skor eksik").replace("not_diger","Diğer").replace("not_belirsiz","Belirsiz")}));return{sample:a.length,successRate:J(n,a.length),notFoundRate:J(t,a.length),topReasons:s}}function hi(e=""){const a=String(e||"").trim(),t=Number.parseInt(a.split(":")[0],10);return Number.isInteger(t)?t<15?"morning":t<19?"afternoon":t<22?"prime":"late":"unknown"}function vi(e){const a=M(`${e?.sourceLabel||""} ${e?.sourceStatus?.label||""}`);return a.toLowerCase().includes("canlı")||a.toLowerCase().includes("canli")||a.toLowerCase().includes("live")}function bi(e){if(!e)return e;const a={...e,topPicks:Array.isArray(e.topPicks)?[...e.topPicks]:[],avoidPicks:Array.isArray(e.avoidPicks)?[...e.avoidPicks]:[]};return ke?.checked&&(a.topPicks=a.topPicks.slice(0,3),a.avoidPicks=[],a.displayMode="top3"),a}function gi(e){if(!e)return e;const a={...e,picks:Array.isArray(e.picks)?[...e.picks]:[]};return a.picks=a.picks.filter(t=>{const n=String(t?.trackedStatus?.state||"").toLowerCase(),i=le(t?.minuteLabel||t?.trackedStatus?.statusLabel||"");return n!=="live"||i<=77}),a.picks.sort((t,n)=>(n.analysis?.confidenceScore||0)-(t.analysis?.confidenceScore||0)),he?.checked&&(a.picks=a.picks.slice(0,1),a.displayMode="best1"),a.analyzedCount=a.picks.length,a.liveCount=a.picks.length,a.summaryNote=a.picks.length?a.displayMode==="best1"?"Filtre aktif. En güvenilir canlı maç öne çıkarıldı.":"77. dakikayı geçen maçlar elendi; kalan canlı maçlar gösteriliyor.":"77. dakikaya kadar güven veren canlı maç bulunamadı.",a}function yi(){try{const e=localStorage.getItem(g.history),a=JSON.parse(e??"[]"),t=Array.isArray(a)?a:[],n=t;return JSON.stringify(t)!==JSON.stringify(n)&&localStorage.setItem(g.history,JSON.stringify(n.slice(0,Sa))),n}catch{return[]}}async function Si(e){return!1}async function $i(){return!1}function se(){if(Ie!==null)return Ie;const e=yi();return Ie=e,e}function de(e){const a=e.slice(0,Sa);Ie=a,Si().then(t=>{t?localStorage.removeItem(g.history):localStorage.setItem(g.history,JSON.stringify(a))}).catch(()=>{localStorage.setItem(g.history,JSON.stringify(a))})}function wi(){localStorage.removeItem(g.history),Ie=[],$i(),ue&&(window.clearInterval(ue),ue=null),Q([]),S("Maç takibi ve analiz geçmişi temizlendi.","ok")}function Be(e,a,t={}){const n=se(),i=a.analysisId||Lt(a.matchInfo),s=n.find(b=>b.id===i)??null,l=De(a),o=new Date().toISOString(),u=vt(a.oddsMovement,o),d=Te(t.capturedScore||s?.capturedScore||""),m=d.totalGoals>0?{homeGoals:d.homeGoals,awayGoals:d.awayGoals}:null,p=[{id:i,analyzedAt:o,url:e,homeTeam:a.matchInfo.homeTeam,awayTeam:a.matchInfo.awayTeam,homeTeamId:s?.homeTeamId??null,awayTeamId:s?.awayTeamId??null,homeLogoUrl:s?.homeLogoUrl??c(a.matchInfo?.homeLogoUrl||"",""),awayLogoUrl:s?.awayLogoUrl??c(a.matchInfo?.awayLogoUrl||"",""),league:a.matchInfo.league,matchDate:a.matchInfo.matchDate,matchTime:a.matchInfo.matchTime||"",confidenceScore:a.confidenceScore,sourceLabel:c(a.sourceLabel||s?.sourceLabel||"",s?.sourceLabel||""),sourceStatus:a.sourceStatus??s?.sourceStatus??null,topRecommendation:a.recommendations?.[0]??null,recommendations:(a.recommendations??[]).map(b=>({market:b.market,probability:b.probability})),verdict:l.verdict,analysisMode:t.analysisMode??s?.analysisMode??(vi(a)?"live":"prematch"),tracked:t.tracked??s?.tracked??!1,liveState:s?.liveState??null,liveStatusLabel:s?.liveStatusLabel??"",liveNote:s?.liveNote??"",liveSource:s?.liveSource??"",liveScore:s?.liveScore??m??null,capturedMinuteLabel:c(t.capturedMinuteLabel||s?.capturedMinuteLabel||"",s?.capturedMinuteLabel||""),capturedScore:c(t.capturedScore||s?.capturedScore||"",s?.capturedScore||""),halftimeScore:c(t.halftimeScore||s?.halftimeScore||"",s?.halftimeScore||""),lastSyncedAt:s?.lastSyncedAt??null,trackingSource:t.trackingSource??s?.trackingSource??"",playedMarket:t.playedMarket??s?.playedMarket??null,oddsSnapshots:ai(s?.oddsSnapshots??[],u),goalEvents:Array.isArray(s?.goalEvents)?s.goalEvents.slice(-24):[],autoClosedAt:s?.autoClosedAt??null,result:s?.result??null},...n.filter(b=>b.id!==i)].slice(0,Sa);de(p),Q(p)}function Q(e){const a=e.filter(s=>s.tracked),t=e.filter(s=>!s.tracked);if(ha&&(ha.disabled=!a.length),!e.length){Ce.innerHTML=`
      <div class="empty-state compact-empty">
        <p>Henüz kayıt yok. Bir maçı analiz edip Takibe Al dediğinde burada görünür.</p>
      </div>
    `,at([]),Xa([]),_(Ce),Qa([]);return}const n=Kn(e),i=[Ja("Takipteki maçlar",a.length?"Canlı skor ve maç sonu sonucu Mackolik akışıyla yenilenir.":"Henüz takibe alınan maç yok. Bir karttaki Takibe Al butonunu kullan.",a,"tracked")];n.resolvedCount&&i.push(ni(n,e)),t.length&&i.push(Ja("Son analizler","Takipte olmayan kayıtlar burada saklanır.",t.slice(0,6),"archive")),Ce.innerHTML=i.join(""),at(e),Xa(e),_(Ce),Qa(e)}function Oe(e){ze&&(ze.classList.toggle("hidden",!e),document.body.classList.toggle("live-hub-open",e))}async function Li(e){const a=c(e,"").trim();if(!a)return!1;try{return await We("open_external_url",{url:a}),!0}catch{try{return!!window.open(a,"_blank","noopener,noreferrer")}catch{return!1}}}async function Ti(e){const a=e.target.closest("[data-open-url]");if(!a)return;e.preventDefault();const t=c(a.getAttribute("data-open-url")||"","").trim();if(!t){S("Mackolik bağlantısı bu maç için henüz hazır değil.","warn");return}await Li(t)||S("Mackolik bağlantısı açılamadı.","error")}function Mi(e){const a=c(e?.url||"","").trim();if(!a)return"";try{const t=new URL(a),n=t.searchParams.get("d");if(n&&/^\d+$/.test(n))return`https://www.iddaa.com/program/canli/futbol?d=${n}`;const i=t.pathname.split("/").filter(Boolean),s=i.findIndex(l=>l==="mac-detay");if(s>=0&&/^\d+$/.test(i[s+2]||""))return`https://www.iddaa.com/program/canli/futbol?d=${i[s+2]}`}catch{return""}return""}async function Se(e){if(!me||!E)return;const a=!!e;if(me.classList.toggle("hidden",!a),document.body.classList.toggle("live-center-open",a),!a){fe=null,E.innerHTML='<div class="empty-state compact-empty"><p>Bir canlı maç seç.</p></div>';return}fe=e.id;const t=va.get(e.id)||c(e.matchcastUrl||"",""),n=t?{...e,matchcastUrl:t}:e;E.innerHTML=ya(n),_(E),Ve(E),await Ai(e)}async function Ai(e){if(!e||!e.id||!E||fe!==e.id)return;const a=va.get(e.id)||c(e.matchcastUrl||"","");if(a){fe===e.id&&(E.innerHTML=ya({...e,matchcastUrl:a}),_(E),Ve(E));return}if(!(!Number.isInteger(e.mackolikMatchPageId)||!Number.isInteger(e.matchcastId)))try{const t=await We("resolve_matchcast_url",{matchPageId:e.mackolikMatchPageId,matchcastId:e.matchcastId,homeTeam:e.homeTeam,awayTeam:e.awayTeam,width:760}),n=c(t,"").trim();if(!n||fe!==e.id)return;va.set(e.id,n),E.innerHTML=ya({...e,matchcastUrl:n}),_(E),Ve(E)}catch{}}function Ci(e){const a=L(e),t=le(e?.liveStatusLabel||""),n=Number.isInteger(a?.homeGoals)?a.homeGoals:0,i=Number.isInteger(a?.awayGoals)?a.awayGoals:0,s=n-i,l=n+i,o=c(e?.goalAlertMessage||e?.liveNote||"","").toLocaleLowerCase("tr-TR"),u=c(e?.homeTeam,"").toLocaleLowerCase("tr-TR"),d=c(e?.awayTeam,"").toLocaleLowerCase("tr-TR");let m=50;return o&&u&&o.includes(u)?m=26:o&&d&&o.includes(d)?m=74:s!==0&&(m=s>0?36:64),l>=4&&(m+=s>0?-4:s<0?4:0),t>=70&&(m+=s>0?-6:s<0?6:0),Math.max(14,Math.min(86,m))}function zi(e,a){const t=c(e.goalAlertMessage||"",""),n=c(e.homeTeam,"Ev sahibi"),i=c(e.awayTeam,"Deplasman");if(B(e)==="finished"){const o=L(e);return{team:"Maç sonu",note:`Final skor ${o?`${o.homeGoals}-${o.awayGoals}`:"-"}.`,side:"neutral"}}if(t){const o=t.toLocaleLowerCase("tr-TR");if(o.includes(n.toLocaleLowerCase("tr-TR")))return{team:n,note:t,side:"home"};if(o.includes(i.toLocaleLowerCase("tr-TR")))return{team:i,note:t,side:"away"}}const l=L(e);if(Number.isInteger(l?.homeGoals)&&Number.isInteger(l?.awayGoals)){if(l.homeGoals>l.awayGoals)return{team:n,note:`${n} şu anda oyunun yönünü belirliyor.`,side:"home"};if(l.awayGoals>l.homeGoals)return{team:i,note:`${i} şu anda oyunun yönünü belirliyor.`,side:"away"}}return{team:"Canlı akış",note:a,side:"neutral"}}function Ii(e){const a=c(e||"",""),t=a.match(/(\d+)\s*\+\s*(\d+)/);if(t)return(Number.parseInt(t[1],10)||0)+(Number.parseInt(t[2],10)||0);const n=a.match(/(\d+)/);return n?Number.parseInt(n[1],10)||0:/MS/i.test(a)?95:0}function Ni(e){const a=c(e||"","").toLocaleLowerCase("tr-TR");return a?a.includes("gol")?"goal":a.includes("sarı kart")||a.includes("sari kart")?"yellow":a.includes("kırmızı kart")||a.includes("kirmizi kart")?"red":a.includes("değişiklik")||a.includes("degisiklik")?"sub":a.includes("korner")?"corner":a.includes("devre")?"halftime":a.includes("maç sonu")||a.includes("mac sonu")||a.includes("final skor")?"fulltime":"update":"update"}function Gi(e,a,t="neutral"){const n=c(a||"","").toLocaleLowerCase("tr-TR"),i=c(e.homeTeam,"").toLocaleLowerCase("tr-TR"),s=c(e.awayTeam,"").toLocaleLowerCase("tr-TR");return n&&i&&n.includes(i)?"home":n&&s&&n.includes(s)?"away":t}function Ei(e){switch(e){case"goal":return"Gol";case"yellow":return"Sarı kart";case"red":return"Kırmızı kart";case"sub":return"Oyuncu değişikliği";case"corner":return"Korner";case"halftime":return"İlk yarı";case"fulltime":return"Maç sonu";default:return"Canlı olay"}}function xi(e){switch(e){case"goal":return"⚽";case"yellow":return"🟨";case"red":return"🟥";case"sub":return"↔";case"corner":return"⚑";case"halftime":return"HT";case"fulltime":return"MS";default:return"•"}}function _i(e){const t=(Array.isArray(e?.timelineEvents)&&e.timelineEvents.length?e.timelineEvents.slice(-24):Array.isArray(e?.goalEvents)?e.goalEvents.slice(-12):[]).map((i,s)=>{const l=c(i?.note||i?.message||"","Canlı olay"),o=c(i?.type||"","").toLowerCase(),u=["goal","yellow","red","sub","halftime","fulltime","update"].includes(o)?o:Ni(l),d=c(i?.minute||"-","-"),m=c(i?.side||"","").toLowerCase();return{id:c(i?.at||"",`event-${s}-${d}`),type:u,label:Ei(u),icon:xi(u),minute:d,minuteValue:Ii(d),score:c(i?.score||e?.liveScore||"-","-"),note:l,side:["home","away","neutral"].includes(m)?m:Gi(e,l,"neutral")}}),n=c(e?.halftimeScore||"","");if(n&&!t.some(i=>i.type==="halftime")&&t.push({id:"halftime",type:"halftime",label:"İlk yarı",icon:"HT",minute:"45+",minuteValue:45,score:n,note:`İlk yarı ${n} skoruyla kapandı.`,side:"neutral"}),B(e)==="finished"){const i=L(e);i&&!t.some(s=>s.type==="fulltime")&&t.push({id:"fulltime",type:"fulltime",label:"Maç sonu",icon:"MS",minute:"90+",minuteValue:95,score:`${i.homeGoals}-${i.awayGoals}`,note:`Maç ${i.homeGoals}-${i.awayGoals} skoruyla bitti.`,side:"neutral"})}return t.sort((i,s)=>i.minuteValue-s.minuteValue),t}function Ri(e,a){const t=L(e),n=Number(t?.homeGoals||0)+Number(t?.awayGoals||0),i=a.filter(u=>u.type==="yellow").length,s=a.filter(u=>u.type==="red").length,l=a.filter(u=>u.type==="sub").length,o=a.at(-1);return[{label:"Goller",value:String(n),note:n?`${n} gol işlendi.`:"Henüz gol yok.",tone:"goal"},{label:"Kartlar",value:`${i}/${s}`,note:i||s?`Sarı ${i} • Kırmızı ${s}`:"Kart olayı henüz yok.",tone:"card"},{label:"Değişiklik",value:String(l),note:l?`${l} oyuncu değişikliği işlendi.`:"Değişiklik verisi henüz yok.",tone:"sub"},{label:"Son olay",value:o?o.minute:"-",note:o?`${o.label}: ${o.note}`:"Henüz olay akışı oluşmadı.",tone:"summary"}]}function Bi(e){const a=_i(e),t=Ri(e,a),n=a.length?[...a].reverse().map(s=>`
        <li class="live-center-event-item ${r(s.side)} ${r(s.type)}">
          <div class="live-center-event-minute">${r(s.minute)}</div>
          <div class="live-center-event-icon ${r(s.type)}">${r(s.icon)}</div>
          <div class="live-center-event-copy">
            <strong>${r(s.label)}</strong>
            <p>${r(s.note)}</p>
          </div>
          <div class="live-center-event-score">${r(s.score)}</div>
        </li>
      `).join(""):`
      <li class="live-center-event-item neutral empty">
        <div class="live-center-event-minute">-</div>
        <div class="live-center-event-icon update">•</div>
        <div class="live-center-event-copy">
          <strong>Olay akışı bekleniyor</strong>
          <p>Bu maç için henüz zaman damgalı olay verisi yakalanmadı.</p>
        </div>
        <div class="live-center-event-score">-</div>
      </li>
    `,i=a.map(s=>{const l=Math.max(2,Math.min(98,s.minuteValue||0));return`
      <span class="live-center-event-marker ${r(s.type)} ${r(s.side)}" style="left:${l}%">
        <i>${r(s.icon)}</i>
      </span>
    `}).join("");return`
    <section class="live-center-event-board">
      <div class="live-center-event-strip">
        <div class="live-center-event-strip-head">
          <h4>Goller ve kartlar</h4>
          <span>${r(a.length?`${a.length} olay işlendi`:"Henüz olay yok")}</span>
        </div>
        <div class="live-center-event-strip-track">
          <span class="live-center-event-strip-mid"></span>
          ${i}
        </div>
        <div class="live-center-event-strip-scale">
          <span>0'</span><span>15'</span><span>30'</span><span>45'</span><span>60'</span><span>75'</span><span>90'</span>
        </div>
      </div>

      <div class="live-center-summary-grid">
        ${t.map(s=>`
          <article class="live-center-summary-card ${r(s.tone)}">
            <span>${r(s.label)}</span>
            <strong>${r(s.value)}</strong>
            <p>${r(s.note)}</p>
          </article>
        `).join("")}
      </div>

      <div class="live-center-event-feed">
        <div class="live-center-event-feed-head">
          <h4>Etkinlikler</h4>
          <span>Canlı akış</span>
        </div>
        <ul class="live-center-event-list">${n}</ul>
      </div>
    </section>
  `}function Di(e){if(B(e)==="finished"){const t=L(e);return t?`Maç sonu skoru ${t.homeGoals}-${t.awayGoals}.`:"Maç sonucu işlendi."}const a=c(e.halftimeScore||"","");return a?`İlk yarı skoru ${a}.`:"İlk yarı skoru henüz oluşmadı."}function Hi(e,a,t){const n=c(e?.matchcastUrl||"",""),i=Number.isInteger(e?.mackolikMatchPageId)?e.mackolikMatchPageId:null,s=n||(i?`https://arsiv.mackolik.com/Mac/${i}`:""),l=Mi(e),o=[];s&&o.push(`
      <button class="history-chip history-chip-link" type="button" data-open-url="${$(s)}">
        Mackolik canlı anlatımı aç
      </button>
    `),l&&o.push(`
      <button class="history-chip history-chip-link" type="button" data-open-url="${$(l)}">
        iddaa canlı anlatımı aç
      </button>
    `);const u=o.length?`
      <div class="live-center-matchcast-actions">
        ${o.join("")}
        <span class="history-chip">Uygun değilse saha animasyonu otomatik kullanılır.</span>
      </div>
    `:"";return`
      <div class="live-center-pitch">
        <div class="pitch-stripes"></div>
        <div class="pitch-lines"></div>
        <div class="pitch-ball ${r(t.side)}" style="left:${a}%; --ball-sway:${t.side==="home"?"-12px":t.side==="away"?"12px":"0px"}"></div>
        <div class="pitch-event-card ${r(t.side)}">
          <strong>${r(t.team)}</strong>
          <p>${r(t.note)}</p>
        </div>
      </div>
      ${u}
  `}function ya(e){const a=L(e),t=Number.isInteger(a?.homeGoals)?a.homeGoals:"-",n=Number.isInteger(a?.awayGoals)?a.awayGoals:"-",i=B(e),s=i==="finished"?"MS":St(e),l=i==="finished"?"Maç sonu":c(sa(e),"Takipte"),o=c(e.halftimeScore||"",""),u=c(e.goalAlertMessage||e.liveNote||e.verdict||"","Canlı akış burada görselleştirilir."),d=I(e.topRecommendation?.market||"Canlı izleme"),m=Number.isInteger(e.confidenceScore)?e.confidenceScore:0,h=Ci(e),p=zi(e,u),b=oa([e.league,la(e.matchDate,e.matchTime),xa(e.lastSyncedAt||e.analyzedAt)]),y=i==="finished"?90:Math.max(0,Math.min(le(e?.liveStatusLabel||""),90));return`
    <section class="live-center-card">
      <div class="live-center-hero">
        <div class="live-center-scoreboard">
          <div class="live-center-side home">
            ${qe(e,"home")}
            <strong>${r(e.homeTeam)}</strong>
            <small>Ev sahibi</small>
          </div>
          <div class="live-center-middle">
            <span class="live-center-minute">${r(s)}</span>
            <div class="live-center-score"><strong>${r(String(t))}</strong><span>-</span><strong>${r(String(n))}</strong></div>
            <div class="live-center-meta">
              <span class="history-chip">${r(l)}</span>
              <span class="history-chip">Ana öneri: ${r(d)}</span>
              <span class="history-chip">Güven %${r(String(m))}</span>
              ${o?`<span class="history-chip">İY ${r(o)}</span>`:""}
            </div>
          </div>
          <div class="live-center-side away">
            ${qe(e,"away")}
            <strong>${r(e.awayTeam)}</strong>
            <small>Deplasman</small>
          </div>
        </div>

        <div class="live-center-timeline">
          <div class="live-center-timeline-scale">
            <span>0</span><span>15</span><span>30</span><span>45</span><span>60</span><span>75</span><span>90</span>
          </div>
          <div class="live-center-timeline-track">
            <span class="live-center-timeline-progress" style="width:${y}%"></span>
            <span class="live-center-timeline-dot" style="left:${y}%"></span>
          </div>
        </div>
      </div>

      ${Bi(e)}
      ${Hi(e,h,p)}

      <div class="live-center-insights">
        <article class="live-center-metric">
          <span>Anlık okuma</span>
          <strong>${r(d)}</strong>
          <p>${r(u)}</p>
        </article>
        <article class="live-center-metric">
          <span>Güncelleme</span>
          <strong>${r(b)}</strong>
          <p>${r(Di(e))}</p>
        </article>
      </div>
    </section>
  `}function St(e){const a=String(B(e)||"").toLowerCase(),t=c(e?.liveStatusLabel||"","");return a==="live"?t||"Canlı":a==="halftime"?"Devre":a==="finished"?"MS":a==="scheduled"?e?.matchTime||t||"-":t||"-"}function Pi(e){const a=String(e||"").trim().split(/\s+/).filter(Boolean);return a.length?a.length===1?a[0].slice(0,2).toUpperCase():`${a[0][0]||""}${a[1][0]||""}`.toUpperCase():"TA"}function Wa(e,a="buyuk"){return!Number.isInteger(e)||e<=0?"":`https://im.mackolik.com/img/logo/${a==="kucuk"?"kucuk":"buyuk"}/${e}.gif`}function ma(e){return M(e||"").toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").trim()}function Fi(e,a="home"){const t=ma(e);if(!t)return"";const n=se();for(const i of n){const s=ma(i.homeTeam),l=ma(i.awayTeam);if(a==="home"&&s===t&&i.homeLogoUrl)return c(i.homeLogoUrl,"");if(a==="away"&&l===t&&i.awayLogoUrl)return c(i.awayLogoUrl,"");if(s===t&&i.homeLogoUrl)return c(i.homeLogoUrl,"");if(l===t&&i.awayLogoUrl)return c(i.awayLogoUrl,"")}return""}function Ui(e,a){const t=a==="home"?e.homeTeam:e.awayTeam,n=a==="home"?e.homeTeamId:e.awayTeamId,i=c(a==="home"?e.homeLogoUrl||"":e.awayLogoUrl||"","").trim(),s=Fi(t,a),l=Wa(n,"buyuk"),o=Wa(n,"kucuk");return{primary:l||i||s,fallback:o||s||i}}function qe(e,a){const t=a==="home"?e.homeTeam:e.awayTeam,n=Pi(t),i=Ui(e,a);if(!i.primary)return`<span class="live-hub-logo-fallback">${r(n)}</span>`;const s=i.fallback?` data-fallback="${$(i.fallback)}"`:"";return`
    <span class="live-hub-logo-wrap">
      <img class="live-hub-logo" src="${$(i.primary)}" alt="${r(t)} logosu"${s} loading="lazy" />
      <span class="live-hub-logo-fallback">${r(n)}</span>
    </span>
  `}function Ve(e){if(!e)return;e.querySelectorAll(".live-hub-logo").forEach(t=>{const n=()=>{t.classList.add("hidden");const s=t.nextElementSibling;s&&s.classList.contains("live-hub-logo-fallback")&&s.classList.remove("hidden")},i=()=>{const s=t.nextElementSibling;s&&s.classList.contains("live-hub-logo-fallback")&&s.classList.add("hidden"),t.classList.remove("hidden")};t.addEventListener("error",()=>{const s=t.dataset.fallback||"";if(!t.dataset.fallbackTried&&s&&t.src!==s){t.dataset.fallbackTried="1",t.src=s;return}n()}),t.addEventListener("load",i),t.complete&&t.naturalWidth>0&&t.naturalHeight>0?i():n()})}function ia(e){const a=String(e?.goalAlertAt||"").trim();if(!a)return!1;const t=Date.parse(a);return Number.isNaN(t)?!1:Date.now()-t<=Ut}function Oi(e){const a=L(e),t=Number.isInteger(a?.homeGoals)?a.homeGoals:"-",n=Number.isInteger(a?.awayGoals)?a.awayGoals:"-",i=St(e),s=ia(e),l=c(e.goalAlertMessage||"",""),o=c(sa(e),"Takipte"),u=B(e),d=u==="live"?"live":u==="halftime"?"halftime":u==="finished"?"finished":"waiting",m=c(e.halftimeScore||"","");return`
    <article class="live-hub-row ${s?"goal":""}" data-history-id="${$(e.id)}">
      <div class="live-hub-mainline">
        <div class="live-hub-team home">
          <strong>${r(e.homeTeam)}</strong>
          <small>Ev sahibi</small>
        </div>

        <div class="live-hub-center" aria-label="Skor ve dakika">
          <span class="live-hub-time-badge">${r(i)}</span>
          <div class="live-hub-logo-row">
            ${qe(e,"home")}
            <div class="live-hub-scoreline">
              <strong>${r(String(t))}</strong>
              <span>-</span>
              <strong>${r(String(n))}</strong>
            </div>
            ${qe(e,"away")}
          </div>
          <div class="live-hub-meta-row">
            <span class="live-hub-state ${d}">${r(o)}</span>
            ${m?`<span class="live-hub-half-score">İY ${r(m)}</span>`:""}
          </div>
        </div>

        <div class="live-hub-team away">
          <strong>${r(e.awayTeam)}</strong>
          <small>Deplasman</small>
        </div>

        <div class="live-hub-row-actions">
          <button class="ghost-btn tiny-btn" type="button" data-live-hub-action="focus-match">Aç</button>
          <button class="ghost-btn tiny-btn" type="button" data-live-hub-action="refresh-match">Yenile</button>
          <button class="ghost-btn tiny-btn live-remove-btn" type="button" data-live-hub-action="remove-match">Çıkar</button>
        </div>
      </div>
      ${s?`
        <div class="live-hub-goal-note">
          <span class="goal-alert-dot" aria-hidden="true"></span>
          <span>${r(l||"Gol bildirimi")}</span>
        </div>
      `:""}
    </article>
  `}function Xa(e){if(!re)return;const a=(e||[]).filter(i=>i.tracked);if(!a.length){re.innerHTML='<div class="empty-state compact-empty"><p>Takipte maç yok.</p></div>',_(re);return}const t=new Map;for(const i of a){const s=c(i.league||"","").trim()||"Diğer ligler";t.has(s)||t.set(s,[]),t.get(s).push(i)}const n=Array.from(t.entries()).map(([i,s])=>{const l=[...s].sort((o,u)=>{const d=o.liveState==="live"?0:o.liveState==="halftime"?1:2,m=u.liveState==="live"?0:u.liveState==="halftime"?1:2;return d!==m?d-m:le(u.liveStatusLabel)-le(o.liveStatusLabel)});return`
      <section class="live-hub-league-block">
        <div class="live-hub-league-head">
          <h4>${r(i)}</h4>
          <span class="source-pill strong">${l.length} maç</span>
        </div>
        <div class="live-hub-match-list">
          ${l.map(Oi).join("")}
        </div>
      </section>
    `});re.innerHTML=n.join(""),_(re),Ve(re)}function Ki(e){const a=e.target.closest("[data-live-hub-action]");if(!a)return;const t=a.dataset.liveHubAction,i=a.closest("[data-history-id]")?.dataset?.historyId;if(i){if(t==="focus-match"){const l=se().find(o=>o.id===i);l&&Se(l);return}if(t==="refresh-match"){xe(!1,[i]);return}if(t==="remove-match"){const l=se().map(o=>o.id===i?{...o,tracked:!1}:o);de(l),Q(l),S("Maç canlı takip listesinden çıkarıldı.","ok")}}}function Yi(e){const a=new Set,t=[],n=i=>{const s=I(i||"").trim();if(!s)return;const l=s.toLocaleLowerCase("tr-TR");a.has(l)||(a.add(l),t.push(s))};n(e?.topRecommendation?.market);for(const i of e?.recommendations??[])n(i?.market);return e?.playedMarket&&n(e.playedMarket),t}function qi(e){const a=Yi(e);if(!a.length)return"";const t=M(e.playedMarket||"").trim();return a.map(n=>`<option value="${$(n)}" ${n===t?"selected":""}>${r(n)}</option>`).join("")}function Ja(e,a,t,n){return`
    <section class="history-section history-section-${$(n)}">
      <div class="scan-section-head history-section-head">
        <div>
          <h3>${r(e)}</h3>
          <p>${r(a)}</p>
        </div>
        <span class="source-pill ${n==="tracked"?"strong":"limited"}">${r(n==="tracked"?`Takipte ${t.length}`:`Kayıt ${t.length}`)}</span>
      </div>
      ${t.length?`<div class="history-list">${t.map(ji).join("")}</div>`:`<div class="scan-empty">${r(n==="tracked"?"Takip listesi şu an boş.":"Arşivde gösterilecek kayıt yok.")}</div>`}
    </section>
  `}function Vi(e,a){if(a?.summary)return F(a.summary,88);const t=I(e.topRecommendation?.market||"Pazar yok"),n=Number(e.confidenceScore)||0,i=sa(e);return`${t} • Güven %${n} • ${i}`}function ji(e){const a=ps(e),t=e.sourceStatus??{label:"Kaynak yok",health:"limited"},n=e.result,i=B(e)==="finished"?e.liveScore:null,s=n??i??null,l=s?String(s.homeGoals):"",o=s?String(s.awayGoals):"",u=fs(e,a),d=a?a.summary:e.tracked?"Takipte. Canlı skor ve maç sonu sonucu geldikçe kart otomatik güncellenir.":"Bu kaydı takibe alırsan canlı skor ve maç sonu sonucu otomatik izlenir.",m=Ss(e),h=L(e),p=h?`${h.homeGoals}-${h.awayGoals}`:"-",b=ds(e),y=ms(e,a),v=e.tracked?F(y,96):y,f=e.tracked?Vi(e,a):F(a?.summary||m,110),k=I(e.playedMarket||"").trim(),w=qi(e),D=ia(e),Y=c(e.goalAlertMessage||"",""),H=sa(e),C=e.liveState==="live"||e.liveState==="halftime";return`
    <article class="history-card ${e.tracked?"tracked-card":""} ${D?"goal-alert-active":""}" data-history-id="${$(e.id)}">
      <div class="mini-top history-card-head">
        <div>
          <h4>${r(e.homeTeam)} vs ${r(e.awayTeam)}</h4>
          <p class="history-meta">${r(oa([e.league,la(e.matchDate,e.matchTime),xa(e.analyzedAt)]))}</p>
        </div>
        <div class="history-head-badges">
          <span class="source-pill ${$(t.health||"limited")}">${r(Z(t.label,t))}</span>
          ${e.tracked?'<span class="source-pill strong">Takipte</span>':""}
        </div>
      </div>

      <div class="history-tags compact-history-tags">
        <span class="history-chip">Ana öneri: ${r(I(e.topRecommendation?.market||"Yok"))}</span>
        <span class="history-chip">Güven: %${e.confidenceScore}</span>
        ${k?`<span class="history-chip">Benim kuponum: ${r(k)}</span>`:""}
        ${!e.tracked&&e.liveStatusLabel?`<span class="history-chip">Durum: ${r(e.liveStatusLabel)}</span>`:""}
      </div>

      <p class="history-summary">${r(f)}</p>

      <div class="history-live-box ${$(u)}">
        ${e.tracked?`
          <div class="tracked-live-strip">
            <div class="tracked-live-state ${C?"active":""}">
              ${C?'<span class="live-dot inline-live-dot"></span>':""}
              <span>${r(H)}</span>
            </div>
            ${D?`
              <div class="goal-alert-pill">
                <span class="goal-alert-dot" aria-hidden="true"></span>
                <span>${r(Y||"Gol bildirimi")}</span>
              </div>
            `:""}
          </div>
        `:""}
        <div class="history-live-copy">
          <span class="history-live-kicker">Maç durumu</span>
          <strong class="history-live-title">${r(b)}</strong>
          <p>${r(v)}</p>
          ${e.halftimeScore?`<p class="history-half-score">İY skoru: ${r(e.halftimeScore)}</p>`:""}
        </div>
        <div class="history-live-score compact-live-score">
          <span>${r(e.homeTeam)}</span>
          <strong>${r(p)}</strong>
          <span>${r(e.awayTeam)}</span>
        </div>
      </div>

      <div class="history-actions compact-history-actions">
        <button class="ghost-btn history-action-btn history-track-btn" type="button" data-action="toggle-track">${e.tracked?"Takipten Çıkar":"Takibe Al"}</button>
        ${e.tracked?'<button class="ghost-btn history-action-btn history-refresh-btn" type="button" data-action="refresh-live">Canlıyı Güncelle</button>':""}
        <button class="ghost-btn history-action-btn history-delete-btn danger" type="button" data-action="delete-entry">Kaydı Sil</button>
      </div>

      <div class="history-market-row">
        <label class="score-input-wrap history-market-wrap">
          <span>Benim oynadığım market</span>
          <select class="text-input select-input history-market-select" data-market-select>
            <option value="">Seçim yap</option>
            ${w}
          </select>
        </label>
        <label class="score-input-wrap history-market-wrap history-market-custom-wrap">
          <span>Serbest giriş</span>
          <input class="text-input history-market-custom-input" data-market-custom type="text" value="" placeholder="Örnek: İlk Yarı 0.5 Üst" />
        </label>
        <button class="ghost-btn history-market-btn" type="button" data-action="save-played-market">Kuponumu Kaydet</button>
      </div>

      <div class="history-score-row compact-history-score-row">
        <label class="score-input-wrap">
          <span>${r(e.homeTeam)}</span>
          <input class="history-score-input" data-score-side="home" type="number" min="0" max="20" value="${$(l)}" />
        </label>
        <span class="score-separator">-</span>
        <label class="score-input-wrap">
          <span>${r(e.awayTeam)}</span>
          <input class="history-score-input" data-score-side="away" type="number" min="0" max="20" value="${$(o)}" />
        </label>
        <button class="ghost-btn history-save-btn" type="button" data-action="save-result">${n?"Sonucu Güncelle":"Sonucu Kaydet"}</button>
      </div>

      <div class="history-outcome ${u}">${r(d)}</div>
    </article>
  `}function Wi(e){const a=e.target.closest("[data-action]");if(!a)return;const t=a.dataset.action;if(t==="track-coupon"){const n=Number.parseInt(a.dataset.couponIndex,10);if(!Number.isInteger(n))return;Zi(n);return}if(t==="track-analysis"){Xi();return}if(t==="track-scan-pick"){const n=Number.parseInt(a.dataset.rank,10),i=a.dataset.variant||"top";if(!Number.isInteger(n))return;Ji(n,i);return}if(t==="track-live-match"){const n=Number.parseInt(a.dataset.liveIndex,10);if(!Number.isInteger(n))return;Qi(n);return}if(t==="analyze-live-match"){const n=Number.parseInt(a.dataset.liveIndex,10);if(!Number.isInteger(n)||!Ye?.picks?.[n])return;const i=Ye.picks[n],s=c(i.detailUrl||"","").trim();if(!s||!/^https?:\/\//i.test(s)){S("Detay analiz bağlantısı bu maç için bulunamadı.","warn");return}R.value=s,ba();return}}function Xi(){if(!ye){S("Analiz kartı bulunamadı.","warn");return}Be(rt||R.value.trim(),ye,{tracked:!0,trackingSource:"Analiz özeti"});const e=ye.matchInfo??{};S(`${e.homeTeam||"Maç"} - ${e.awayTeam||""} takibe alındı.`,"ok"),mt(ye)}function Ji(e,a="top"){const n=(a==="avoid"?ge?.avoidPicks??[]:ge?.topPicks??[]).find(s=>s.rank===e);if(!n?.analysis){S("Tarama kartı bulunamadı.","warn");return}Be(n.detailUrl,n.analysis,{tracked:!0,trackingSource:a==="avoid"?"Tarama özeti - uzak dur":"Tarama özeti"});const i=n.analysis.matchInfo??{};S(`${i.homeTeam||"Maç"} - ${i.awayTeam||""} takibe alındı.`,"ok"),ge&&dt(ge)}function Qi(e,a=Ye){const t=a?.picks?.[e];if(!t?.analysis){S("Canlı maç kartı bulunamadı.","warn");return}Be(t.detailUrl,t.analysis,{tracked:!0,trackingSource:"Canlı maç sorgusu",analysisMode:"live",capturedMinuteLabel:c(t.minuteLabel||t.trackedStatus?.statusLabel||"",""),capturedScore:c(t.liveScore||"",""),halftimeScore:c(t.halftimeScore||t.trackedStatus?.halftimeScore||"","")}),S(`${t.analysis.matchInfo?.homeTeam||"Maç"} - ${t.analysis.matchInfo?.awayTeam||""} takibe alındı.`,"ok")}function Zi(e,a=ge,t=!1){if(!a?.couponPackages?.[e]){t||S("Kupon paketi bulunamadı.","warn");return}const n=a.couponPackages[e],i=[...a.topPicks??[],...a.avoidPicks??[]];let s=0;for(const l of n.legs??[]){const o=Ne(l.matchLabel||""),u=i.find(d=>{const m=`${d.analysis?.matchInfo?.homeTeam||""} - ${d.analysis?.matchInfo?.awayTeam||""}`;return Ne(m)===o});u?.analysis&&(Be(u.detailUrl,u.analysis,{tracked:!0,trackingSource:n.title}),s+=1)}t||S(s?`${n.title} takibe alındı. ${s} ayak canlı izlenecek.`:"Kupon için izlenecek ayak bulunamadı.",s?"ok":"warn")}async function es(e){const a=e.target.closest("[data-action]");if(!a)return;const t=a.dataset.action,n=a.closest("[data-history-id]");if(!n)return;const i=n.dataset.historyId,s=se(),l=s.find(p=>p.id===i);if(!l)return;if(t==="delete-entry"){const p=s.filter(b=>b.id!==i);de(p),Q(p),S("Kayıt geçmişten kaldırıldı.","ok");return}if(t==="save-played-market"){const p=n.querySelector("[data-market-select]"),b=n.querySelector("[data-market-custom]"),y=M(b?.value||p?.value||"").trim(),v=s.map(f=>f.id===i?{...f,playedMarket:y||null}:f);de(v),Q(v),S(y?"Benim oynadığım market kaydedildi.":"Kayıtlı kupon marketi temizlendi.","ok");return}if(t==="toggle-track"){const p=!l.tracked,b=s.map(y=>y.id===i?{...y,tracked:p,...p?{autoClosedAt:null,matchcastUrl:"",...y.result?.source!=="manual"?{result:null}:{},...y.liveState==="finished"?{liveState:"scheduled",liveStatusLabel:y.matchTime||"Başlama bekleniyor",liveScore:null,halftimeScore:""}:{}}:{}}:y);de(b),Q(b),S(p?"Maç takibe alındı. Canlı skor ve maç sonu sonucu güncellenecek.":"Maç takip listesinden çıkarıldı.","ok"),p&&await xe(!0,[i]);return}if(t==="refresh-live"){await xe(!1,[i]);return}if(t!=="save-result")return;const o=n.querySelector('[data-score-side="home"]'),u=n.querySelector('[data-score-side="away"]'),d=Number.parseInt(o.value,10),m=Number.parseInt(u.value,10);if(!Number.isInteger(d)||!Number.isInteger(m)||d<0||m<0){S("Final skor için iki tarafa da geçerli sayı girmelisin.","warn");return}const h=s.map(p=>p.id===i?{...p,result:{homeGoals:d,awayGoals:m,savedAt:new Date().toISOString(),source:"manual"}}:p);de(h),Q(h),S("Final skor kaydedildi. Tahmin isabeti güncellendi.","ok")}function as(e,a){const t=new Map((e||[]).map(n=>[n.id,n]));return(a||[]).filter(n=>!n?.tracked||!n.goalAlertAt||!ia(n)?!1:t.get(n.id)?.goalAlertAt!==n.goalAlertAt).map(n=>({id:n.id,homeTeam:n.homeTeam,awayTeam:n.awayTeam,score:L(n),minuteLabel:c(n.liveStatusLabel||"",""),message:c(n.goalAlertMessage||"Gol bildirimi","Gol bildirimi")}))}function ts(e){e?.length&&e.forEach((a,t)=>{window.setTimeout(()=>{ns(a),is()},t*220)})}function ns(e){if(!He)return;const a=Number.isInteger(e?.score?.homeGoals)&&Number.isInteger(e?.score?.awayGoals)?`${e.score.homeGoals}-${e.score.awayGoals}`:"-",t=`${c(e.homeTeam,"Ev sahibi")} vs ${c(e.awayTeam,"Deplasman")}`,n=c(e?.message||"Gol bildirimi","Gol bildirimi"),i=n.match(/^Gol:\s*(.+?)(?:\s*[\u2022\uFFFD]\s*|$)/i),s=i?i[1]:"Gol oldu",l=i?n.replace(/^Gol:\s*.+?(?:\s*[\u2022\uFFFD]\s*)?/i,""):n,o=c(e?.minuteLabel||"",""),u=document.createElement("div");for(u.className="goal-toast",u.innerHTML=`
    <span class="goal-toast-kicker">CANLI GOL</span>
    <strong>${r(s)}</strong>
    <p class="goal-toast-match">${r(t)}</p>
    <p class="goal-toast-meta">${r(l)}${o?` • ${r(o)}`:""} • Skor ${r(a)}</p>
  `,He.appendChild(u);He.childElementCount>5;)He.firstElementChild?.remove();window.setTimeout(()=>u.classList.add("hide"),9200),window.setTimeout(()=>u.remove(),1e4)}function is(){if(typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;if(e)try{ee||(ee=new e),ee.state==="suspended"&&ee.resume().catch(()=>{});const a=ee.currentTime,t=ee.createGain();t.gain.setValueAtTime(1e-4,a),t.connect(ee.destination),[740,988].forEach((i,s)=>{const l=ee.createOscillator(),o=a+s*.12,u=o+.1;l.type="triangle",l.frequency.setValueAtTime(i,o),l.connect(t),t.gain.setValueAtTime(1e-4,o),t.gain.linearRampToValueAtTime(.14,o+.02),t.gain.exponentialRampToValueAtTime(1e-4,u),l.start(o),l.stop(u+.02)})}catch(a){console.debug("Sesli gol bildirimi devreye alınamadı:",a)}}async function xe(e=!1,a=null){const t=se(),n=t.filter(i=>i.tracked&&(!a||a.includes(i.id)));if(!n.length){e||S("Takipte güncellenecek maç yok.","warn");return}e||S("Takipteki maçların canlı skoru güncelleniyor...","normal");try{const i=await We("refresh_tracked_matches",{matches:n.map(u=>({id:u.id,homeTeam:u.homeTeam,awayTeam:u.awayTeam,matchDate:u.matchDate,matchTime:u.matchTime||"",league:u.league,url:u.url||"",mackolikMatchPageId:Number.isInteger(u.mackolikMatchPageId)?u.mackolikMatchPageId:null,matchcastId:Number.isInteger(u.matchcastId)?u.matchcastId:null})),data:ea()}),s=i;pi(s,n);const l=os(t,s),o=as(t,l);de(l),Q(l),o.length&&ts(o),e||S("Takipteki maçların canlı skor bilgisi güncellendi.","ok")}catch(i){console.error(i),e||S(`Canlı skor güncellenemedi: ${ra(i,"Canlı skor akışı yanıt vermedi")}`,"error")}}function Qa(e){if(!fe||!me||me.classList.contains("hidden"))return;const a=e.find(t=>t.id===fe);if(!a){Se(null);return}Se(a)}function le(e){const a=String(e||"").match(/(\d{1,3})/);return a?Number.parseInt(a[1],10):0}function sa(e){const a=c(e?.liveStatusLabel||"","");switch(B(e)){case"live":return a?`Canlı ${a}`:"Canlı";case"halftime":return a?`Devre arası • ${a}`:"Devre arası";case"scheduled":return a?`Başlama • ${a}`:"Başlama bekleniyor";case"finished":return"Maç sonu";case"not_found":return L(e)?"Son bilinen veri":"Canlı veri bekleniyor";default:return a||"Takip beklemede"}}function ss(e,a,t){const n=t.homeGoals-a.homeGoals,i=t.awayGoals-a.awayGoals,s=`${t.homeGoals}-${t.awayGoals}`;return n>0&&i>0?`Gol: Her iki taraf • peş peşe goller geldi • ${s}`:n>0?`Gol: ${e.homeTeam} • golü buldu • ${s}`:i>0?`Gol: ${e.awayTeam} • golü buldu • ${s}`:`Skor güncellendi • ${s}`}function ls(e,a){const t=le(e);if(Number.isInteger(t)&&t>0)return`${t}'`;const n=String(a||"").toLowerCase();return n==="halftime"?"45+":n==="finished"?"90+":"-"}function Za(e,a,t,n,i){const s=Array.isArray(e?.goalEvents)?e.goalEvents:[],l=ls(a?.statusLabel||e?.liveStatusLabel||"",a?.state||e?.liveState||""),o={at:new Date().toISOString(),minute:l,score:`${n.homeGoals}-${n.awayGoals}`,note:c(i||"Gol bildirimi","Gol bildirimi")};return[...s,o].slice(-24)}function rs(e){const a=String(e||"").toLowerCase();return a.includes("mackolik_canli_sonuclar")||a.includes("iddaa_statistics_api")||a.includes("manual")}function et(e,a){return String(a?.source||"").toLowerCase().includes("iddaa_statistics_api")?a?.state==="finished"?wt(e,a)||Me(e):!1:!0}function os(e,a){const t=new Map((a??[]).map(n=>[n.id,n]));return e.map(n=>{if(!n.tracked)return n;const i=t.get(n.id);if(!i)return n;const s=String(i.state||"").toLowerCase(),l=wt(n,i);if(Me(n)&&s!=="finished"){const m=L(n);return{...n,tracked:!1,liveState:"finished",liveStatusLabel:"MS",liveScore:m||n.liveScore||null,lastSyncedAt:new Date().toISOString(),liveNote:c("Maç sonucu sabitlendi; canlı akış bu kartta yeniden açılmadı.","Maç sonucu sabitlendi.")}}if(s==="not_found"&&!l&&(n.liveState==="live"||n.liveState==="halftime"||n.liveScore&&Number.isInteger(n.liveScore.homeGoals)&&Number.isInteger(n.liveScore.awayGoals)&&(n.liveState==="live"||n.liveState==="halftime")))return{...n,liveState:n.liveState||"not_found",liveStatusLabel:n.liveStatusLabel||"Doğrulanamadı",liveNote:c("Kaynak bu turda eşleşmedi; son bilinen skor korunuyor.","Kaynak bu turda eşleşmedi."),lastSyncedAt:n.lastSyncedAt||new Date().toISOString(),halftimeScore:c(i.halftimeScore||n.halftimeScore||"",n.halftimeScore||""),goalEvents:Array.isArray(n.goalEvents)?n.goalEvents.slice(-24):[],timelineEvents:Array.isArray(n.timelineEvents)?n.timelineEvents.slice(-32):[]};const d={...n,liveState:s||n.liveState||null,liveStatusLabel:c(i.statusLabel||n.liveStatusLabel||"",n.liveStatusLabel||""),liveNote:c(i.note||n.liveNote||"",n.liveNote||""),liveSource:c(i.source||n.liveSource||"",n.liveSource||""),homeTeamId:Number.isInteger(i.homeTeamId)?i.homeTeamId:n.homeTeamId??null,awayTeamId:Number.isInteger(i.awayTeamId)?i.awayTeamId:n.awayTeamId??null,homeLogoUrl:c(i.homeLogoUrl||n.homeLogoUrl||"",n.homeLogoUrl||""),awayLogoUrl:c(i.awayLogoUrl||n.awayLogoUrl||"",n.awayLogoUrl||""),mackolikMatchPageId:Number.isInteger(i.mackolikMatchPageId)?i.mackolikMatchPageId:n.mackolikMatchPageId??null,matchcastId:Number.isInteger(i.matchcastId)?i.matchcastId:n.matchcastId??null,matchcastUrl:c(n.matchcastUrl||"",""),lastSyncedAt:s==="not_found"?n.lastSyncedAt||new Date().toISOString():new Date().toISOString(),halftimeScore:c(i.halftimeScore||n.halftimeScore||"",n.halftimeScore||""),goalEvents:Array.isArray(n.goalEvents)?n.goalEvents.slice(-24):[],timelineEvents:Array.isArray(i.timelineEvents)?i.timelineEvents.slice(-32):Array.isArray(n.timelineEvents)?n.timelineEvents.slice(-32):[]};if(!Number.isInteger(i.homeGoals)||!Number.isInteger(i.awayGoals)){const m=s==="not_found"&&!l&&(n.liveState==="live"||n.liveState==="halftime");["scheduled","not_found","unknown","suspended"].includes(s)&&!m&&!l&&(d.liveScore=null,d.goalAlertAt=null,d.goalAlertMessage=""),s==="scheduled"&&(d.halftimeScore="")}if(Number.isInteger(i.homeGoals)&&Number.isInteger(i.awayGoals)&&et(n,i)){s==="halftime"&&!d.halftimeScore&&(d.halftimeScore=`${i.homeGoals}-${i.awayGoals}`);const m=L(n);d.liveScore={homeGoals:i.homeGoals,awayGoals:i.awayGoals};const h=i.homeGoals+i.awayGoals;if(m&&Number.isInteger(m.homeGoals)&&Number.isInteger(m.awayGoals)){const p=m.homeGoals+m.awayGoals;if(h>p){const b=c(ss(n,m,d.liveScore),"Gol bildirimi");d.goalAlertAt=new Date().toISOString(),d.goalAlertMessage=b,d.goalEvents=Za(n,i,m,d.liveScore,b)}}else if(h>0&&(!Array.isArray(d.goalEvents)||!d.goalEvents.length)){const p=c(`İlk yakalanan skor ${i.homeGoals}-${i.awayGoals}. Önceki gol dakikaları kaynaktan alınamadı.`,"İlk yakalanan skor.");d.goalEvents=Za(n,i,{},d.liveScore,p)}}if(s==="finished"&&Number.isInteger(i.homeGoals)&&Number.isInteger(i.awayGoals)&&(!n.result||n.result.source!=="manual")&&rs(i.source)&&et(n,i)&&(d.result={homeGoals:i.homeGoals,awayGoals:i.awayGoals,savedAt:new Date().toISOString(),source:i.source||"live_feed"},d.autoClosedAt=new Date().toISOString(),d.tracked=!1,d.liveNote=c(`${i.note||"Maç sonucu işlendi."} • Takip otomatik kapatıldı.`,"Maç sonucu işlendi.")),l){const m=Number.isInteger(i.homeGoals)&&Number.isInteger(i.awayGoals)?{homeGoals:i.homeGoals,awayGoals:i.awayGoals}:L(n)||L(d);m&&(d.liveState="finished",d.liveStatusLabel="MS",d.liveScore=m,d.result={homeGoals:m.homeGoals,awayGoals:m.awayGoals,savedAt:new Date().toISOString(),source:"stale_live_freeze"},d.autoClosedAt=new Date().toISOString(),d.tracked=!1,d.liveNote=c("Canlı kaynak kapanmadı; son bilinen skor maç sonu olarak sabitlendi.","Maç sonu sabitlendi."))}return ia(d)||(delete d.goalAlertAt,delete d.goalAlertMessage),d})}function cs(e){const a=e.filter(t=>t.tracked&&t.liveState!=="finished");return a.length?a.reduce((t,n)=>{const i=n.liveState==="live"?Pt:n.liveState==="halftime"?Ft:Ba;return Math.min(t,i)},Ba):null}function at(e){ue&&(window.clearInterval(ue),ue=null);const a=cs(e);a&&(ue=window.setInterval(()=>{xe(!0)},a))}function Me(e){const a=!!(e?.result&&Number.isInteger(e.result.homeGoals)&&Number.isInteger(e.result.awayGoals));return!(!e?.autoClosedAt&&!a||e?.result?.source==="manual"&&!e?.autoClosedAt&&e?.tracked&&e?.liveState&&e.liveState!=="finished")}function us(e){if(Me(e))return!0;const a=$t(e);if(!a)return!1;const t=L({...e,autoClosedAt:null,result:null})||e?.result||null;return!t||!Number.isInteger(t.homeGoals)||!Number.isInteger(t.awayGoals)?!1:new Date().getTime()-a.getTime()>=8100*1e3}function B(e){return e?.tracked&&e?.liveState&&e.liveState!=="finished"?e.liveState:Me(e)||us(e)?"finished":e?.liveState||null}function $t(e){const a=c(e?.matchDate||"","");if(!/^\d{4}-\d{2}-\d{2}$/.test(a))return null;const[t,n,i]=a.split("-").map(Number),s=c(e?.matchTime||"","00:00"),[l,o]=s.split(":").map(Number),u=new Date(t,(n||1)-1,i||1,l||0,o||0,0,0);return Number.isNaN(u.getTime())?null:u}function wt(e,a){if(Me(e))return!1;const t=String(a?.state||e?.liveState||"").toLowerCase();if(!t||t==="finished"||t==="scheduled"||!(Number.isInteger(a?.homeGoals)&&Number.isInteger(a?.awayGoals)?{homeGoals:a.homeGoals,awayGoals:a.awayGoals}:L(e)))return!1;const i=$t(e);if(!i)return!1;const s=new Date;if(s.getTime()-i.getTime()<8100*1e3)return!1;const o=new Date(a?.syncedAt||e?.lastSyncedAt||0);return!(Number.isFinite(o.getTime())&&s.getTime()-o.getTime()<720*1e3)}function L(e){return e?.tracked&&e?.liveState&&e.liveState!=="finished"?e.liveScore&&Number.isInteger(e.liveScore.homeGoals)&&Number.isInteger(e.liveScore.awayGoals)?e.liveScore:e.result?.source==="manual"&&Number.isInteger(e.result.homeGoals)&&Number.isInteger(e.result.awayGoals)?e.result:null:Me(e)?e.result||e.liveScore||null:e.liveScore&&Number.isInteger(e.liveScore.homeGoals)&&Number.isInteger(e.liveScore.awayGoals)?e.liveScore:e.result&&Number.isInteger(e.result.homeGoals)&&Number.isInteger(e.result.awayGoals)?e.result:null}function ds(e){switch(B(e)){case"live":return`Canlı • ${c(e.liveStatusLabel||"-","-")}`;case"halftime":return"Devre arası";case"finished":return"Maç sonucu kesinleşti";case"scheduled":return`Başlama bilgisi • ${c(e.liveStatusLabel||"-","-")}`;case"suspended":return c(e.liveStatusLabel||"Maç askıda","Maç askıda");case"not_found":return L(e)?"Son bilinen canlı veri":"Canlı veri bulunamadı";default:return e.tracked?"Takip beklemede":"Takibe alınmadı"}}function ms(e,a){const t=[];return B(e)==="finished"?t.push("Maç sonucu işlendi ve takip otomatik kapatıldı."):e.liveNote&&t.push(c(e.liveNote,"")),e.lastSyncedAt&&t.push(`Son güncelleme ${xa(e.lastSyncedAt)}`),a?.summary&&e.result&&t.push(c(a.summary,"")),t.join(" • ")||(e.liveState==="not_found"&&L(e)?"Kaynak bu turda eşleşemedi; son bilinen skor gösteriliyor.":"Canlı skor henüz çekilemedi.")}function fs(e,a){if(a?.topHit===!0)return"hit";if(a?.topHit===!1)return"miss";const t=B(e);return t==="live"||t==="halftime"?"live":B(e)==="finished"?"neutral":"pending"}function ps(e){if(!e?.result)return null;const a=(e.recommendations??[]).map(o=>pe(o.market,e.result)).filter(Boolean);if(!a.length)return{topHit:null,playedHit:null,summary:"Bu kayıt için otomatik karşılaştırma yapılamadı."};const t=a.filter(o=>o.hit).length,n=pe(e.topRecommendation?.market,e.result),i=pe(e.playedMarket,e.result),s=n?.hit===!0?"Ana öneri tuttu":n?.hit===!1?"Ana öneri tutmadı":"Ana öneri ölçülemedi",l=e.playedMarket?i?.hit===!0?`Senin kuponun tuttu (${e.playedMarket})`:i?.hit===!1?`Senin kuponun tutmadı (${e.playedMarket})`:`Senin kuponun ölçülemedi (${e.playedMarket})`:"";return{topHit:n?.hit??null,playedHit:i?.hit??null,summary:`${s}${l?` • ${l}`:""} • ${t}/${a.length} öneri isabetli. Final skor: ${e.result.homeGoals}-${e.result.awayGoals}`}}function pe(e,a,t=null){if(!e||!a)return null;const n=I(String(e)),i=Number(a.homeGoals||0)+Number(a.awayGoals||0),s=Number(a.homeGoals||0)>Number(a.awayGoals||0),l=Number(a.homeGoals||0)===Number(a.awayGoals||0),o=Number(a.awayGoals||0)>Number(a.homeGoals||0),u=Number(a.homeGoals||0)>0&&Number(a.awayGoals||0)>0,d=Te(t?.halftimeScore||""),m=d.totalGoals||i,h=d.totalGoals?Math.max(0,i-d.totalGoals):null;if(n.startsWith("1X"))return{market:e,hit:s||l};if(n.startsWith("X2"))return{market:e,hit:o||l};if(n.startsWith("1 (")||n==="1")return{market:e,hit:s};if(n.startsWith("2 (")||n==="2")return{market:e,hit:o};if(n==="Beraberlik")return{market:e,hit:l};if(n==="2.5 Üst")return{market:e,hit:i>=3};if(n==="2.5 Alt")return{market:e,hit:i<=2};if(n==="3.5 Üst")return{market:e,hit:i>=4};if(n==="3.5 Alt")return{market:e,hit:i<=3};if(n==="KG Var")return{market:e,hit:u};if(n==="KG Yok")return{market:e,hit:!u};const p=n.match(/^(?:\u0130lk Yar\u0131|\u0130Y)\s*(\d+)\.5\s*(\u00dcst|Alt)$/i);if(p){const v=(Number(p[1])||0)+1,f=/\u00dcst/i.test(p[2]);return{market:e,hit:f?m>=v:m<v}}const b=n.match(/^2Y\s*(\d+)\.5\s*(\u00dcst|Alt)$/i);if(b&&h!==null){const v=(Number(b[1])||0)+1,f=/\u00dcst/i.test(b[2]);return{market:e,hit:f?h>=v:h<v}}const y=n.match(/^Ma\u00e7 Sonu\s*(\d+)\.5\s*(\u00dcst|Alt)$/i);if(y){const v=(Number(y[1])||0)+1,f=/\u00dcst/i.test(y[2]);return{market:e,hit:f?i>=v:i<v}}return null}function Lt(e){const a=t=>String(t??"").toLowerCase().replaceAll(/[^a-z0-9]+/g,"-").replaceAll(/^-+|-+$/g,"");return[e.homeTeam,e.awayTeam,e.matchDate].map(a).join("__")}function la(e,a=""){const t=c(e,"-"),n=c(a,"");return n&&n!=="-"?`${t} • ${n}`:t}function xa(e){const a=e?new Date(e):null;return!a||Number.isNaN(a.getTime())?"-":a.toLocaleString("tr-TR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}function ks(e){const a=Array.isArray(e.topPicks)?e.topPicks.length:0,t=Array.isArray(e.avoidPicks)?e.avoidPicks.length:0;return`${e.scannedCount} maç incelendi. Eşik üstünde kalan havuzdan en güvenilir ${a} seçim ve uzak durulacak ${t} maç ayrıldı.`}function Tt(e,a=0){const t=String(e??"").replace(",",".").replace(/[^\d.+-]/g,""),n=Number.parseFloat(t);return Number.isFinite(n)?n:a}function hs(e={},a={}){return[{code:"1",label:`${a.homeTeam||"Ev sahibi"} kazanır`,probability:Number(e.homeWin)||0,team:a.homeTeam||"Ev sahibi"},{code:"X",label:"Beraberlik",probability:Number(e.draw)||0,team:null},{code:"2",label:`${a.awayTeam||"Deplasman"} kazanır`,probability:Number(e.awayWin)||0,team:a.awayTeam||"Deplasman"}].sort((t,n)=>n.probability-t.probability)}function Mt(e){const a=Array.isArray(e.recentMatches)?e.recentMatches.map(i=>ft(i)).slice(0,2):[];if(a.length<2)return{formLine:"",goalLine:""};const[t,n]=a;return{formLine:`Son maç formu: ${t.team} ${t.formLine}, ${n.team} ${n.formLine}.`,goalLine:`Gol ritmi: ${t.team} ${t.goalLine}; ${n.team} ${n.goalLine}.`}}function Ne(e){return M(e).toLowerCase().replaceAll(/[^a-z0-9]+/g," ").trim()}function _a(e){const a=Array.isArray(e.leagueStandings)?e.leagueStandings:[],t=Ne(e.matchInfo?.homeTeam||""),n=Ne(e.matchInfo?.awayTeam||""),i=f=>a.find(k=>{const w=Ne(k.team);return w&&f&&(w.includes(f)||f.includes(w))})??null,s=i(t),l=i(n),o=c(e.standingsSummary,"");if(!s||!l)return{score:Math.max(40,Math.min(92,Number(e.confidenceScore)||0)),shortLine:o,reasonLine:o||"Puan tablosu verisi sınırlı kaldı."};const u=Number(s.points)||0,d=Number(l.points)||0,m=Number(s.position)||0,h=Number(l.position)||0,p=Math.abs(u-d),b=Math.abs(m-h),y=u===d&&m===h?"denge":u>d||m<h?"home":"away",v=y==="home"?e.matchInfo?.homeTeam||s.team:y==="away"?e.matchInfo?.awayTeam||l.team:"iki taraf";return{score:Math.max(42,Math.min(94,48+p*3+b*2)),shortLine:y==="denge"?`Puan tablosu dengede: ${s.team} ${s.position}. sıra ${s.points} puan, ${l.team} ${l.position}. sıra ${l.points} puan.`:`Puan tablosunda ${v} tarafı önde: ${p} puan ve ${b} sıra farkı var.`,reasonLine:o||(y==="denge"?`Puan tablosunda net kopuş görünmüyor; ${s.team} ${s.points}, ${l.team} ${l.points} puanda.`:`${v} puan tablosunda daha sağlam konumda. ${p} puan ve ${b} sıra farkı karar tarafını destekliyor.`)}}function De(e,a="analysis"){const t=e.matchInfo??{},n=e.probabilities??{},i=e.markets??{},s=e.recommendations?.[0]??null,l=hs(n,t),o=l[0]??{label:"taraf pazarı",probability:0,team:t.homeTeam||"Ev sahibi"},u=l[1]??{probability:0},d=Math.max(0,o.probability-u.probability),m=Number.isFinite(i.over25)?i.over25:50,h=Math.max(0,Math.min(100,100-m)),p=Tt(i.projectedGoals,2.6),b=e.sourceStatus?.fallbackUsed||e.sourceStatus?.health==="limited",y=Number(e.confidenceScore)||0,v=Number(n.draw)||0,f=Number(n.bttsYes)||0,k=I(s?.market||o.label||""),w=c(e.decisionFactors?.[0]?.value,"veri sınırlı"),D=c(e.decisionFactors?.[2]?.value,"veri sınırlı"),Y=k.startsWith("1 (")||k.startsWith("2 ("),H=Mt(e),C=_a(e);let T=`${I(o.label)} tarafı bir adım önde görünüyor.`;a==="avoid"||k.includes("Uzak Dur")?T="Bu maçta net avantaj yok; kupona zorla eklemek doğru görünmüyor.":k.includes("1X")?T=`${t.homeTeam||o.team} tarafında doğrudan sonuç yerine yenilmez çizgi daha güvenli duruyor.`:k.includes("X2")?T=`${t.awayTeam||o.team} tarafında doğrudan sonuç yerine yenilmez çizgi daha güvenli duruyor.`:k.includes("2.5 Alt")?T="Maçın kontrollü tempoda kalma ihtimali daha yüksek; ana yön 2.5 Alt.":k.includes("3.5 Alt")?T="Skor yükselebilir ama 4 gole çıkacak kadar sert bir tempo görünmüyor.":k.includes("2.5 Üst")||k.includes("2.5 Ust")?T="Maç açık oyuna daha yakın; ana yön 2.5 Üst.":k.includes("KG Var")?T="İki takımın da gol bulma ihtimali canlı görünüyor.":k.includes("KG Yok")?T="Skor akışı tek tarafa sıkışabilir; karşılıklı gol zor görünüyor.":Y&&(T=`${o.team} doğrudan sonuç tarafında bir adım önde.`);let P=`Model ilk senaryoyu %${o.probability}, ikinci senaryoyu %${u.probability} görüyor.`;k.includes("Alt")?P=`Beklenen gol ${p.toFixed(2)} seviyesinde. ${H.goalLine||""} ${C.reasonLine||""} Alt tarafını %${h} destekliyor.`:k.includes("Üst")||k.includes("Ust")||k.includes("KG Var")?P=`Beklenen gol ${p.toFixed(2)} seviyesinde. ${H.goalLine||""} ${C.reasonLine||""} Üst tarafını %${m}, KG Var tarafını %${f} destekliyor.`:k.includes("1X")||k.includes("X2")||Y?P=`Taraf ayrışması %${d} seviyesinde. ${H.formLine||""} ${C.reasonLine||""} Ağırlıklı form ${w}.`:k.includes("Uzak Dur")&&(P=`Taraf ayrışması yalnızca %${d}. ${H.formLine||""} ${C.reasonLine||""} Temiz fiyat avantajı oluşmuyor.`);let N=`Beraberlik oranı hâlâ %${v}. Erken gol veya kırmızı kart mevcut planı hızlı bozar.`;return b?N="Veri yedek akıştan geldiği için maç ritmi değişirse bu yorum daha hızlı bozulabilir.":a==="avoid"||k.includes("Uzak Dur")?N=`Model güveni %${y} olsa da maçın kırılma eşiği düşük. Savunma dengesi ${D}.`:k.includes("Alt")?N="Erken gol gelirse maç açılır ve alt senaryosu hızla değer kaybeder.":(k.includes("Üst")||k.includes("Ust")||k.includes("KG Var"))&&(N="Taraflardan biri üretimde kilitlenirse açık oyun senaryosu beklenenden erken söner."),{verdict:c(T),reason:c(P),risk:c(N),marketLabel:k||o.label,primary:o,edge:d,projectedGoals:p,over25:m,under25:h}}function vs(e,a){const t=De(e),n=e.probabilities??{},i=c(e.decisionFactors?.[2]?.value,"-"),s=c(e.decisionFactors?.[3]?.value,`${t.projectedGoals.toFixed(2)} gol`),l=_a(e),o=e.aiLayerUsed?`${Z(a.label,a)} ve AI teyidi aktif.`:`${Z(a.label,a)} kullanıldı. AI teyidi devrede değil.`;return[{label:"Kaynak ve güven",score:Number(e.confidenceScore)||0,detail:`${o} Genel model güveni %${e.confidenceScore}.`},{label:"Taraf ayrışması",score:Math.max(t.primary.probability,t.edge+45),detail:`1 %${n.homeWin??0} • X %${n.draw??0} • 2 %${n.awayWin??0}.`},{label:"Gol profili",score:Math.max(t.over25,t.under25),detail:`Gol beklentisi ${t.projectedGoals.toFixed(2)}. Tempo profili ${s}. Savunma dengesi ${i}.`},{label:"Puan tablosu",score:l.score,detail:l.reasonLine||`Ana öneri ${t.marketLabel}. Puan tablosu taraf gücünü destekliyor.`}]}function bs(e){const a=c(e.standingsSummary,"");return a||"Puan tablosu verisi çıkmadı. Bu analiz son maç formu ve skor ritmi üzerinden kuruldu."}function gs(e){const a=e.matchInfo?.homeTeam||"Ev sahibi",t=e.matchInfo?.awayTeam||"Deplasman",n=c(e.decisionFactors?.[0]?.value,"");return n?`${a} ve ${t} için son form ritmi ${n} bandında okunuyor. Tablo, kısa vade form yönünü gösterir.`:"Tablo, iki tarafın son form ritmini ve skor üretim düzeyini birlikte gösterir."}function ys(e){const a=Array.isArray(e.h2hMatches)?e.h2hMatches.length:0;return a?`${a} H2H kaydı bulundu. Bu tablo tek başına karar vermez; yalnız eşleşme hafızasını gösterir.`:"Bu eşleşme için okunabilir H2H verisi çıkmadı. Karar yalnız güncel forma dayanıyor."}function Ss(e){const a=I(e.topRecommendation?.market||"");return a?a.includes("1X")?`${e.homeTeam} yenilmez çizgisi öne çıktı. Model güveni %${e.confidenceScore}.`:a.includes("X2")?`${e.awayTeam} yenilmez çizgisi öne çıktı. Model güveni %${e.confidenceScore}.`:a.includes("Uzak Dur")?`Bu eşleşme için uzak dur sinyali üretildi. Model güveni %${e.confidenceScore}.`:`Ana öneri ${a}. Model güveni %${e.confidenceScore}.`:`Ana öneri kaydı yok. Model güveni %${e.confidenceScore}.`}function Ra(e){const a=String(e??"");if(!a.trim())return!1;const t=(a.match(/[\u00C3\u00C2\u00C5\u00C4\u00E2\uFFFD]/g)??[]).length,n=(a.match(/\uFFFD/g)??[]).length,i=(a.match(/[\u0080-\u009F]/g)??[]).length,s=(a.match(/\?{3,}/g)??[]).length*2;return t+n+i+s>=6}function ra(e,a="Beklenmeyen hata"){const t=String(e??"").replace(/^Error:\s*/i,"").trim(),n=c(t,"");return!n||Ra(n)?a:n}function c(e,a="-"){const t=M(e??""),n=String(t).replaceAll("Â","").replaceAll("�","").replaceAll("â€¢","•").replaceAll("Ã¢‚¬¢","•").replaceAll("â€","-").replaceAll("â€","-").replaceAll("â€™","'").replaceAll("â€œ",'"').replaceAll("â€",'"').replace(/\s*\u2022\s*/g," • ").replace(/\s+/g," ").trim();return Ra(n)?a:n||a}function F(e,a=170){const t=c(e,"");if(t.length<=a)return t;const n=t.slice(0,a),i=Math.max(n.lastIndexOf(". "),n.lastIndexOf(", "),n.lastIndexOf(" ")),s=i>=Math.floor(a*.55)?i:a;return`${n.slice(0,s).trimEnd()}...`}function oa(e){return e.map(a=>c(a,"")).filter(Boolean).join(" • ")}function Z(e,a=null,t=!1){if(t)return"Demo veri";const n=c(a?.mode,"").toLowerCase();if(n==="statistics_api")return"İstatistik API";if(n==="html_fallback")return"HTML yedek akış";if(n==="html_direct")return"HTML çözümleme";if(n==="html_source")return"Harici sayfa";const i=c(e,""),s=i.toLocaleLowerCase("tr-TR");if(s.includes("statistics")||s.includes("istatistik"))return"İstatistik API";if(s.includes("günlük program")||s.includes("gunluk program")){const o=i.split("-").map(u=>c(u,"")).filter(Boolean).at(-1);return o?"İddaa günlük programı • "+o:"İddaa günlük programı"}return s.includes("yedek")?"HTML yedek akış":s.includes("html")?"HTML çözümleme":s.includes("harici")?"Harici sayfa":c(a?.label,"")||i||"Veri kaynağı"}function $s(e,a){const t=c(e,"");if(!t)return Z(a?.label,a);const n=t.replace(/^iddaa(?:\.com)?\s+istatistik servisi\s*/i,"").trim();if(n&&n!==t&&/(stad|stadyum|arena|park)/i.test(n))return n;const i=t.split(/\s(?:\u2022|-)\s/g).map(l=>c(l,"")).filter(Boolean);return i.find(l=>/(stad|stadyum|arena|park)/i.test(l))||i.at(-1)||t}function r(e){return $(c(e))}function ws(){st.textContent="AI Ayarları",lt.textContent="Temizle",oe&&(oe.textContent="Analiz Et"),ce&&(ce.textContent="Maçları Tara"),j&&(j.textContent="Canlı Maçları Sorgula"),R.placeholder="Geçmiş skor, maç detay, günlük program veya canlı program bağlantısını yapıştır",_e.placeholder="Örnek: Süper Lig, Premier League, Serie A",O&&(O.placeholder="Örnek: Premier League, Süper Lig"),K&&(K.placeholder="Örnek: U19, Kadın, Gençler"),G&&(G.placeholder="Örnek: Avrupa üst ligler");const e=document.querySelector('label[for="scanPresetSelect"] span');e&&(e.textContent="Lig şablonu");const a=document.querySelector('label[for="scanPresetName"] span');if(a&&(a.textContent="Şablon adı"),x){const t=x.querySelector('option[value=""]');t&&(t.textContent="Bir şablon seç")}}function _(e){if(!e)return;const a=i=>{if(!i||!i.nodeValue)return;const s=i.nodeValue,l=M(s);l!==s&&(i.nodeValue=l)};if(e.nodeType===Node.TEXT_NODE){a(e);return}e.querySelectorAll&&e.querySelectorAll("[placeholder],[title]").forEach(i=>{i.hasAttribute("placeholder")&&i.setAttribute("placeholder",M(i.getAttribute("placeholder"))),i.hasAttribute("title")&&i.setAttribute("title",M(i.getAttribute("title")))});const t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(i){if(!i.nodeValue||!i.nodeValue.trim()||!pa.test(i.nodeValue)&&!/[-�ýÝþÞðÐ]/.test(i.nodeValue)&&!/\b(?:Sst|SST|sst|Ma Sonu|Canli|Ilk Yari|Ilk Yar|UzakDur|1Y|1lk)\b/.test(i.nodeValue))return NodeFilter.FILTER_REJECT;const s=i.parentElement?.tagName||"";return s==="SCRIPT"||s==="STYLE"?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});let n=0;for(;t.nextNode()&&n<2500;)a(t.currentNode),n+=1}function je(e){return(String(e??"").match(/[\u00C3\u00C2\u00C5\u00C4\u00E2\uFFFD]/g)??[]).length}const Ls=Object.freeze({8364:128,8218:130,402:131,8222:132,8230:133,8224:134,8225:135,710:136,8240:137,352:138,8249:139,338:140,381:142,8216:145,8217:146,8220:147,8221:148,8226:149,8211:150,8212:151,732:152,8482:153,353:154,8250:155,339:156,382:158,376:159});function At(e){const a=String(e??""),t=[];for(const n of a){const i=n.charCodeAt(0);if(i<=255){t.push(i);continue}const s=Ls[i];if(s==null)return a;t.push(s)}try{return new TextDecoder("utf-8",{fatal:!1}).decode(new Uint8Array(t))}catch{return a}}function Ts(e){let a=String(e??"");for(let t=0;t<8;t+=1){let n=a;for(const[s,l]of Kt)n=n.replaceAll(s,l);const i=At(n);if(i&&i!==n){const s=je(n),l=je(i);(l<s||l===s&&i.length>=n.length-2)&&(n=i)}if(n===a)break;a=n}return a.normalize("NFC")}function Ms(e){return At(e)}function M(e){let a=String(e??"");const t=pa.test(a)||/[-�]/.test(a),n=/\b(?:Sst|SST|sst|Ma Sonu|Canli|Ilk Yari|Ilk Yar|UzakDur|1Y|1lk)\b/.test(a)||/[ýÝþÞðÐ]/.test(a);if(!t&&!n)return a;if(t&&(a=Ts(a),pa.test(a))){const i=Ms(a);i!==a&&je(i)<=je(a)+1&&(a=i)}a=a.replaceAll("â€¢","•").replaceAll("Ã¢‚¬¢","•").replaceAll("â€","-").replaceAll("â€—","-").replaceAll("â€™","'").replaceAll("â€œ",'"').replaceAll("â€",'"').replaceAll("Â","").replaceAll(" "," ").replaceAll(""," • ").replaceAll("ý","ı").replaceAll("Ý","İ").replaceAll("þ","ş").replaceAll("Þ","Ş").replaceAll("ð","ğ").replaceAll("Ð","Ğ").replaceAll("�","").replaceAll("ı","ı").replaceAll("İ","İ").replaceAll("ğ","ğ").replaceAll("Äž","Ğ").replaceAll("ş","ş").replaceAll("ÅŽ","Ş").replaceAll("ü","ü").replaceAll("Ü","Ü").replaceAll("ö","ö").replaceAll("Ö","Ö").replaceAll("ç","ç").replaceAll("Ç","Ç").replaceAll("Å","ş").replaceAll("Åž","Ş").replace(/\bSst\b/g,"Üst").replace(/\bSST\b/g,"ÜST").replace(/\bsst\b/g,"üst").replace(/\bMa Sonu\b/g,"Maç Sonu").replace(/\bCanli\b/g,"Canlı").replace(/\bCanlÃ[^ ]*\b/g,"Canlı").replace(/Canl[^A-Za-zÇĞİÖŞÜçğıöşü0-9]{1,10} futbol/gi,"Canlı futbol").replace(/\bIlk Yari\b/gi,"İlk Yarı").replace(/\bIlk Yar\b/gi,"İlk Yar").replace(/\bUzakDur\b/g,"Uzak Dur").replace(/\b1Y\b/g,"İY").replace(/\b1lk\b/gi,"İlk").replace(/([A-Za-zÇĞİÖŞÜçğıöşü])1(?=\b)/g,"$1ı");for(const[i,s]of Yt)a=a.replaceAll(i,s);return a.normalize("NFC")}function $(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}
