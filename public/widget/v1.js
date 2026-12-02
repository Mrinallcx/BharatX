"use strict";var LCXWidget=(()=>{var A=Object.defineProperty;var G=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var R=Object.prototype.hasOwnProperty;var $=(e,t)=>{for(var n in t)A(e,n,{get:t[n],enumerable:!0})},j=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of O(t))!R.call(e,r)&&r!==n&&A(e,r,{get:()=>t[r],enumerable:!(o=G(t,r))||o.enumerable});return e};var q=e=>j(A({},"__esModule",{value:!0}),e);var Z={};$(Z,{init:()=>J,summarize:()=>Q});var K=["What is this page about?","Summarize in 3 bullets","What assets are mentioned?"],X=document.currentScript?.getAttribute("data-api-base")?.trim()??"";function T(e){return e.replace(/\/+$/,"")}function U(e){if(e&&e.trim())return T(e.trim());if(X)return T(X);let n=document.currentScript?.getAttribute("data-api-base");return n?.trim()?T(n.trim()):""}function W(e){let t=null;if(e)try{t=document.querySelector(e)}catch{t=null}return t||(t=document.querySelector("main")||document.querySelector('[role="main"]')||document.querySelector("article")||document.body),t?(t.innerText||"").replace(/\s+/g," ").trim().slice(0,24e3):""}var _=0,g=null;function P(e,t=20){return new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,"image/svg+xml").documentElement}function F(e){let t=document.createElement("style");t.textContent=`
    :host { all: initial; }

    /* \u2500\u2500\u2500\u2500\u2500 Foundation \u2500\u2500\u2500\u2500\u2500 */
    .bxw-wrap {
      position: relative;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.5;
      color: #1a1a1a;
      pointer-events: none;
    }

    /* \u2500\u2500\u2500\u2500\u2500 Launcher pill \u2500\u2500\u2500\u2500\u2500 */
    .bxw-launcher {
      pointer-events: auto;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 999px;
      border: none;
      background: #1a56ff;
      color: #fff;
      font-weight: 600;
      font-size: 14px;
      box-shadow: 0 4px 20px rgba(26, 86, 255, 0.35), 0 1px 3px rgba(0,0,0,0.08);
      outline: none;
      transition: background 0.15s, box-shadow 0.15s;
    }
    .bxw-launcher:hover { background: #1547e6; }
    .bxw-launcher:focus-visible { box-shadow: 0 0 0 3px rgba(26, 86, 255, 0.4); }
    .bxw-launcher-icon { display: flex; }

    /* \u2500\u2500\u2500\u2500\u2500 Panel \u2500\u2500\u2500\u2500\u2500 */
    .bxw-panel {
      pointer-events: auto;
      position: absolute;
      bottom: 58px;
      width: min(420px, calc(100vw - 24px));
      max-height: min(85vh, 600px);
      display: flex;
      flex-direction: column;
      background: #f9f9f9;
      border: 1px solid #e5e5e5;
      border-radius: 16px;
      box-shadow: 0 24px 48px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.06);
      overflow: hidden;
    }
    .bxw-panel.bxw-right { right: 0; left: auto; }
    .bxw-panel.bxw-left  { left: 0;  right: auto; }
    .bxw-hidden { display: none !important; }

    /* \u2500\u2500\u2500\u2500\u2500 Header (matches LCX navbar bg) \u2500\u2500\u2500\u2500\u2500 */
    .bxw-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: #f9f9f9;
      border-bottom: 1px solid #ebebeb;
      flex-shrink: 0;
    }
    .bxw-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .bxw-brand-logo {
      width: 28px;
      height: 28px;
      border-radius: 8px;
    }
    .bxw-brand-text {
      font-weight: 700;
      font-size: 15px;
      color: #1a1a1a;
      letter-spacing: -0.01em;
    }
    .bxw-close-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: #888;
      cursor: pointer;
    }
    .bxw-close-btn:hover { background: #ebebeb; color: #333; }
    .bxw-close-btn:focus-visible { outline: 2px solid #1a56ff; outline-offset: 2px; }

    /* \u2500\u2500\u2500\u2500\u2500 Status \u2500\u2500\u2500\u2500\u2500 */
    .bxw-status {
      font-size: 12px;
      color: #888;
      padding: 8px 16px 0;
      flex-shrink: 0;
    }
    .bxw-status.bxw-err { color: #dc2626; }

    /* \u2500\u2500\u2500\u2500\u2500 Message scroll area \u2500\u2500\u2500\u2500\u2500 */
    .bxw-scroll {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 16px;
      min-height: 0;
    }
    .bxw-scroll::-webkit-scrollbar { width: 5px; }
    .bxw-scroll::-webkit-scrollbar-thumb { background: #d4d4d4; border-radius: 5px; }
    .bxw-scroll::-webkit-scrollbar-track { background: transparent; }

    .bxw-thread {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* \u2500\u2500\u2500\u2500\u2500 User bubble (orange-tinted like LCX bg-accent/80) \u2500\u2500\u2500\u2500\u2500 */
    .bxw-row { display: flex; width: 100%; }
    .bxw-row-user { justify-content: flex-end; }
    .bxw-row-assistant { justify-content: flex-start; }

    .bxw-bubble {
      font-size: 14px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .bxw-bubble-user {
      max-width: 85%;
      padding: 10px 16px;
      border-radius: 16px;
      border-bottom-right-radius: 4px;
      background: rgba(26, 86, 255, 0.12);
      color: #1a1a1a;
    }

    /* \u2500\u2500\u2500\u2500\u2500 Assistant (full-width prose \u2014 no box, like LCX main chat) \u2500\u2500\u2500\u2500\u2500 */
    .bxw-bubble-assistant {
      width: 100%;
      padding: 0;
      color: #333;
    }

    /* Separator between assistant blocks in a long thread */
    .bxw-row-assistant + .bxw-row-user { margin-top: 4px; }
    .bxw-row-user + .bxw-row-assistant {
      padding-top: 8px;
      border-top: 1px solid #ebebeb;
    }

    /* \u2500\u2500\u2500\u2500\u2500 Loading dots (LCX bounce pattern) \u2500\u2500\u2500\u2500\u2500 */
    .bxw-dots {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 0;
    }
    .bxw-dots span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #999;
      animation: bxwBounce 1.4s ease-in-out infinite both;
    }
    .bxw-dots span:nth-child(2) { animation-delay: 0.16s; }
    .bxw-dots span:nth-child(3) { animation-delay: 0.32s; }
    @keyframes bxwBounce {
      0%, 80%, 100% { transform: translateY(0); opacity: 0.3; }
      40% { transform: translateY(-6px); opacity: 1; }
    }

    /* \u2500\u2500\u2500\u2500\u2500 Suggestion chips \u2500\u2500\u2500\u2500\u2500 */
    .bxw-suggestions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 0 16px 12px;
      flex-shrink: 0;
    }
    .bxw-chip {
      font: inherit;
      font-size: 12px;
      line-height: 1.4;
      color: #555;
      background: #fff;
      border: 1px solid #e5e5e5;
      border-radius: 999px;
      padding: 6px 14px;
      cursor: pointer;
      text-align: left;
      transition: border-color 0.12s, background 0.12s;
    }
    .bxw-chip:hover { background: #fafafa; border-color: #1a56ff; color: #1a56ff; }
    .bxw-chip:focus-visible { outline: 2px solid #1a56ff; outline-offset: 2px; }
    .bxw-chip:disabled { opacity: 0.4; cursor: not-allowed; }

    /* \u2500\u2500\u2500\u2500\u2500 Composer (matches LCX muted input + orange glow) \u2500\u2500\u2500\u2500\u2500 */
    .bxw-composer-area {
      padding: 0 16px 12px;
      flex-shrink: 0;
    }
    .bxw-composer {
      position: relative;
      display: flex;
      align-items: flex-end;
      gap: 10px;
      padding: 6px 6px 6px 14px;
      background: #ebebeb;
      border: 1px solid transparent;
      border-radius: 16px;
      transition: background 0.15s, border-color 0.15s, box-shadow 0.15s;
    }
    .bxw-composer:focus-within {
      background: #fff;
      border-color: rgba(26, 86, 255, 0.5);
      box-shadow: 0 0 0 3px rgba(26, 86, 255, 0.08);
    }
    .bxw-input {
      flex: 1;
      min-height: 40px;
      max-height: 110px;
      resize: none;
      border: none;
      background: transparent;
      padding: 8px 0;
      font: inherit;
      font-size: 14px;
      color: #1a1a1a;
      outline: none;
    }
    .bxw-input::placeholder { color: #999; }
    .bxw-send {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background: #1a56ff;
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.12s;
    }
    .bxw-send:hover:not(:disabled) { background: #e65500; }
    .bxw-send:focus-visible { outline: 2px solid #1a56ff; outline-offset: 2px; }
    .bxw-send:disabled { opacity: 0.3; cursor: not-allowed; background: #ccc; }

    /* \u2500\u2500\u2500\u2500\u2500 Footer \u2500\u2500\u2500\u2500\u2500 */
    .bxw-foot {
      font-size: 11px;
      color: #aaa;
      padding: 8px 16px 10px;
      border-top: 1px solid #ebebeb;
      flex-shrink: 0;
      text-align: center;
    }
    .bxw-foot a { color: #1a56ff; font-weight: 500; text-decoration: none; }
    .bxw-foot a:hover { text-decoration: underline; }
  `,e.appendChild(t)}function k(e,t,n){let o=t.getAttribute("data-bxw-loading")==="1",r=e.value.trim().length>0;t.disabled=o||!r;for(let i of n)i.disabled=o}function V(e,t){let n=document.createElement("div");n.className=`bxw-panel ${e==="bottom-left"?"bxw-left":"bxw-right"} bxw-hidden`,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","LCX AI Labs page assistant");let o=document.createElement("div");o.className="bxw-header";let r=document.createElement("div");r.className="bxw-brand";let i=document.createElement("img");i.className="bxw-brand-logo",i.alt="LCX",i.src=`${t}/lcx-icon.png`;let a=document.createElement("span");a.className="bxw-brand-text",a.textContent="LCX",r.appendChild(i),r.appendChild(a);let d=document.createElement("button");d.type="button",d.className="bxw-close-btn",d.setAttribute("aria-label","Close"),d.appendChild(P('<path d="M18 6L6 18M6 6l12 12"/>',18)),o.appendChild(r),o.appendChild(d);let u=document.createElement("div");u.className="bxw-status bxw-hidden";let l=document.createElement("div");l.className="bxw-scroll";let f=document.createElement("div");f.className="bxw-thread",l.appendChild(f);let b=document.createElement("div");b.className="bxw-suggestions",b.setAttribute("aria-label","Suggested questions");let h=[];for(let m of K){let w=document.createElement("button");w.type="button",w.className="bxw-chip",w.textContent=m,b.appendChild(w),h.push(w)}let v=document.createElement("div");v.className="bxw-composer-area";let y=document.createElement("div");y.className="bxw-composer";let s=document.createElement("textarea");s.className="bxw-input",s.rows=1,s.setAttribute("aria-label","Your question"),s.placeholder="Ask about this page\u2026";let c=document.createElement("button");c.type="button",c.className="bxw-send",c.setAttribute("aria-label","Send"),c.appendChild(P('<path d="M12 19V5M5 12l7-7 7 7"/>',18)),y.appendChild(s),y.appendChild(c),v.appendChild(y);let x=document.createElement("div");x.className="bxw-foot",x.innerHTML='Answers based on this page only &middot; <a href="https://lcx.ai" target="_blank" rel="noopener noreferrer">Powered by LCX AI Labs</a>',n.appendChild(o),n.appendChild(u),n.appendChild(l),n.appendChild(b),n.appendChild(v),n.appendChild(x);let E=m=>{c.setAttribute("data-bxw-loading",m?"1":"0"),k(s,c,h)};s.addEventListener("input",()=>k(s,c,h));for(let m of h)m.addEventListener("click",()=>{s.value=m.textContent??"",s.focus(),k(s,c,h)});k(s,c,h);let C=()=>{g&&(g.abort(),g=null),E(!1),n.classList.add("bxw-hidden"),u.classList.add("bxw-hidden"),u.textContent="",u.classList.remove("bxw-err")},M=()=>{n.classList.remove("bxw-hidden"),s.focus()};return d.addEventListener("click",C),n.__bxwSetLoading=E,{panel:n,status:u,messagesScroll:l,messagesInner:f,input:s,sendBtn:c,closePanel:C,openPanel:M}}function N(e){e.scrollTop=e.scrollHeight}function Y(e){e.textContent="";let t=document.createElement("span");t.className="bxw-dots",t.setAttribute("role","status"),t.setAttribute("aria-label","Generating");for(let n=0;n<3;n++)t.appendChild(document.createElement("span"));e.appendChild(t)}function D(e,t,n,o){let r=document.createElement("div");r.className=`bxw-row bxw-row-${n}`;let i=document.createElement("div");return i.className=`bxw-bubble bxw-bubble-${n}`,i.textContent=o,r.appendChild(i),e.appendChild(r),N(t),i}var p=null;function S(e){return e.length<=20?e:e.slice(-20)}function z(e,t){let n=e.__bxwSetLoading;n&&n(t)}async function H(e){if(!p)return;let{siteKey:t,apiBase:n,selector:o,panelEls:r}=p,{panel:i,status:a,messagesScroll:d,messagesInner:u,input:l}=r,f=Date.now();if(f-_<750)return;_=f;let b=e.trim();if(!b)return;g&&(g.abort(),g=null),a.classList.add("bxw-hidden"),a.classList.remove("bxw-err");let h=W(o),v=window.location.href,y=document.title||"";if(h.length<80){a.classList.remove("bxw-hidden"),a.classList.add("bxw-err"),a.textContent="Not enough text on this page to provide answers.";return}D(u,d,"user",b),p.history=S([...p.history,{role:"user",content:b}]),l.value="",z(i,!0),l.disabled=!0;let s=D(u,d,"assistant","");Y(s),N(d);let c=new AbortController;g=c;try{let x=await fetch(`${n}/api/widget/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({siteKey:t,pageUrl:v,title:y,pageContent:h,messages:p.history}),credentials:"omit",signal:c.signal}),E=x.headers.get("content-type")||"";if(!x.ok){let L=await x.json().catch(()=>({}));s.parentElement?.remove(),p.history=S(p.history.slice(0,-1)),a.classList.remove("bxw-hidden"),a.classList.add("bxw-err"),a.textContent=L.message||L.error||`Request failed (${x.status})`;return}if(!x.body||!E.includes("text/plain")){s.textContent="Unexpected response from server.";return}let C=x.body.getReader(),M=new TextDecoder,m="",w=!1;for(;;){let{done:L,value:I}=await C.read();if(L)break;m+=M.decode(I,{stream:!0}),!w&&m.length>0&&(w=!0,s.textContent=""),s.textContent=m,N(d)}let B=m.trim();B?p.history=S([...p.history,{role:"assistant",content:B}]):s.textContent="(No reply)"}catch(x){if(x.name==="AbortError"){s.textContent="(Stopped)";return}s.parentElement?.remove(),p.history=S(p.history.slice(0,-1)),a.classList.remove("bxw-hidden"),a.classList.add("bxw-err"),a.textContent="Network error. Try again."}finally{l.disabled=!1,z(i,!1),g===c&&(g=null),l.focus()}}function J(e){if(!e.siteKey){console.error("[LCXWidget] siteKey is required");return}let t=U(e.apiBase);if(!t){console.error("[LCXWidget] apiBase is required (pass init({ apiBase }) or data-api-base on the script tag)");return}let n=e.position==="bottom-left"?"bottom-left":"bottom-right",o=document.createElement("div");o.style.setProperty("position","fixed","important"),o.style.setProperty("z-index","2147483647","important"),o.style.setProperty("isolation","isolate","important"),o.style.setProperty("pointer-events","none","important"),n==="bottom-left"?(o.style.setProperty("left","16px","important"),o.style.setProperty("right","auto","important")):(o.style.setProperty("right","16px","important"),o.style.setProperty("left","auto","important")),o.style.setProperty("bottom","16px","important");let r=o.attachShadow({mode:"open"});F(r);let i=document.createElement("div");i.className="bxw-wrap";let a=document.createElement("button");a.type="button",a.className="bxw-launcher",a.setAttribute("aria-label","Open LCX AI Labs page assistant");let d=document.createElement("span");d.className="bxw-launcher-icon",d.appendChild(P('<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>',18)),a.appendChild(d);let u=document.createElement("span");u.textContent="Ask AI",a.appendChild(u);let l=V(n,t);i.appendChild(a),i.appendChild(l.panel),r.appendChild(i);let f=[];a.addEventListener("click",()=>l.openPanel()),l.sendBtn.addEventListener("click",()=>void H(l.input.value)),l.input.addEventListener("keydown",b=>{b.key==="Enter"&&!b.shiftKey&&(b.preventDefault(),H(l.input.value))}),document.body.appendChild(o),p={siteKey:e.siteKey,apiBase:t,selector:e.selector,panelEls:l,history:f},document.addEventListener("keydown",b=>{b.key==="Escape"&&!l.panel.classList.contains("bxw-hidden")&&l.closePanel()})}function Q(e){if(!p){console.warn("[LCXWidget] init() must be called first");return}e?.selector!==void 0&&(p.selector=e.selector),p.panelEls.openPanel(),H("Please summarize this page in plain text for a general reader (a few short paragraphs).")}return q(Z);})();
