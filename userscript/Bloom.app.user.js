// ==UserScript==
// @name         Bloom++ (ChatGPT app)
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.122
// @description  Bloom++ host for the official ChatGPT macOS app. Injected over loopback CDP; not a web userscript.
// @author       0-V-linuxdo & Bloom contributors
// @homepageURL  https://github.com/0-V-linuxdo/Bloom
// @supportURL   https://github.com/0-V-linuxdo/Bloom/issues
// @match        app://*/*
// @run-at       document-start
// @grant        none
// @license      GPL-3.0-or-later
// ==/UserScript==

/* Bloom++ v2.0.122 ChatGPT app host. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var Ou=Object.defineProperty;var Ru=(t,e)=>{for(var o in e)Ou(t,o,{get:e[o],enumerable:!0})};var q=class{constructor(e){this.tag=e}log(e,o){console[e](`[Bloom++] [${this.tag}]`,...o)}debug(...e){this.log("debug",e)}info(...e){this.log("info",e)}warn(...e){this.log("warn",e)}error(...e){this.log("error",e)}};var ot=(t,e,o)=>Math.min(o,Math.max(e,t)),B=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),mr=t=>`${t}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,yt=(t,e)=>t.length>e?`${t.slice(0,e-1)}\u2026`:t,b=t=>t.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function ya(t,e){return`${t} ${e}${t===1?"":"s"}`}async function jo(t){if(typeof GM_setClipboard=="function"){GM_setClipboard(t,"text");return}await navigator.clipboard.writeText(t)}function Qo(t){try{return JSON.parse(t)}catch{return}}var pt=typeof unsafeWindow>"u"?window:unsafeWindow,Hu=200,Du=300;function zo(t){return new Promise((e,o)=>GM_xmlhttpRequest({url:t,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=Hu&&n<Du?e(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var Nu=new q("Styles"),Nt=new Map,to=new Set,ne=new Map,pr=!0,va=t=>t.replaceAll(/[^A-Za-z0-9_-]/g,"_"),Uu=t=>`:where(:root){--bloom-sheet-${va(t)}:1}`,Fu=(t,e)=>`${Uu(t)}${e}`,Aa=t=>`bloom-style-${t}`;function wa(t){try{return[...t.cssRules].map(e=>e.cssText).join(`
`)}catch{return""}}function Ku(t,e){let o=wa(t);return o?o.includes(`--bloom-sheet-${va(e)}`)?!0:e==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):e==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):e==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function xa(t){let e=wa(t);return e?!!(e.includes("--bloom-")||e.includes(".bloom-")||e.includes("[data-bloom")||e.includes("--bloom-sheet-")||e.includes("blur(6px)")&&e.includes("data-app-action-sidebar-thread-title")||e.includes("--composer-adjacent-max-width")&&e.includes("--thread-content-max-width")||e.includes("--composer-layout-surface-backdrop-filter")):!1}function Sa(){let t=document.adoptedStyleSheets.filter(e=>!to.has(e)&&!xa(e));document.adoptedStyleSheets=[...t,...Nt.values()]}function qa(t){document.readyState==="loading"||t.parentNode===document.head||document.head.append(t)}function Yu(t,e){let o=ne.get(t);o||(o=document.createElement("style"),o.id=Aa(t),ne.set(t,o)),o.textContent!==e&&(o.textContent=e),qa(o)}function Wo(t,e){let o=Fu(t,e);if(pr)try{let n=Nt.get(t);n||(n=new pt.CSSStyleSheet,Nt.set(t,n),to.add(n)),n.replaceSync(o),Sa();return}catch(n){Nu.warn("Constructed style sheets unavailable, using <style> after parsing",n),pr=!1;let r=Nt.get(t);r&&to.delete(r),Nt.delete(t)}Yu(t,o)}function eo(t){let e=Nt.get(t);e&&(to.delete(e),Nt.delete(t)),ne.get(t)?.remove(),ne.delete(t);for(let o of document.querySelectorAll(`style[id="${Aa(t)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==e&&!Ku(o,t)),pr&&Sa()}catch{}}function oo(){Nt.clear(),to.clear();for(let t of ne.values())t.remove();ne.clear();for(let t of document.querySelectorAll("style[id^='bloom-style-']"))t.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(t=>!xa(t))}catch{}}function Ea(){for(let t of ne.values())qa(t)}var O=t=>(...e)=>e.map(o=>t+o).join(" "),Vo=(...t)=>t.filter(Boolean).join(" "),Ut=t=>t.length?`${t.map(e=>`${e}:not([data-bloom])`).join(",")}{display:none!important}`:"";var Ta="__bloomHost",fr=new q("Boot"),Gu=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),ju=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function Jo(){if(!(typeof document>"u"||!document.documentElement)){for(let t of document.querySelectorAll(Gu))t.remove();for(let t of ju)for(let e of document.querySelectorAll(`[${t}]`))e.removeAttribute(t);for(let t of document.querySelectorAll("[data-bloom-text]"))t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text")}}function Qu(t){if(fr.warn("Replacing another Bloom++ instance",t.VERSION),t.destroy){t.destroy();return}for(let e of t.plugins?.values()??[]){try{e.stop?.()}catch(o){fr.error("Failed to stop previous plugin",o)}e.styles="",e.start=void 0}oo()}function Ma(t){let e=pt,o=new Set;for(let n of[t,e.Bloom,e[Ta]])if(!(!n||o.has(n))){o.add(n);try{Qu(n)}catch(r){fr.error("Failed to retire Bloom++",r)}}Jo()}function Ca(t){let e=pt;try{delete e.Bloom}catch{}Object.defineProperty(e,"Bloom",{value:t,configurable:!0,writable:!0}),Object.defineProperty(e,Ta,{value:t,configurable:!0,writable:!0})}var ha={};Ru(ha,{VERSION:()=>Bu,destroy:()=>Mh,init:()=>ga,plugins:()=>Z});var zu=new q("Dom");function s(t,e={},...o){let n=document.createElement(t);e.class&&(n.className=e.class),e.text!=null&&(n.textContent=e.text),e.title&&(n.title=e.title);for(let[r,i]of Object.entries(e.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(e.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var ka=document.createElement("template");function La(t){return ka.innerHTML=t.trim(),ka.content.firstElementChild.cloneNode(!0)}var nt=t=>t instanceof HTMLElement&&t.isConnected&&t.getClientRects().length>0&&!t.closest("[inert]"),vt=(t,e=document)=>[...e.querySelectorAll(t)].find(nt)??null,Wu=16,Vu="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function Xo(t,e){let o=setInterval(t,e),n;try{n=new Worker(URL.createObjectURL(new Blob([Vu],{type:"text/javascript"}))),n.addEventListener("message",t),n.postMessage(e)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function gr(t){document.hidden?setTimeout(t,Wu):requestAnimationFrame(t)}function Ft(t){let e=!1;return()=>{e||(e=!0,gr(()=>{e=!1;try{t()}catch(o){zu.error("Scheduled task failed",o)}}))}}var Zo=new Set,$o=[],no,Ju=Ft(()=>{let t=$o;$o=[];for(let e of Zo)e(t)});function k(t){return Zo.add(t),no||(no=new MutationObserver(e=>{$o.push(...e),Ju()}),no.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),t([]),()=>{Zo.delete(t),!Zo.size&&(no?.disconnect(),no=void 0,$o=[])}}var Zu=t=>t instanceof Element&&(t.hasAttribute("data-bloom")||!!t.closest("[data-bloom]")),W=t=>!t.length||t.some(e=>!Zu(e.target)),$u=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function re(t,e){if(e==null){t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text");return}t.style.setProperty("--bloom-text",$u(e)),t.getAttribute("data-bloom-text")!==e&&t.setAttribute("data-bloom-text",e)}function h(t){return t}var Xu=new q("Storage");function _o(t){try{return localStorage.getItem(t)??void 0}catch{return}}function tn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch(o){Xu.warn("localStorage write failed",o)}}function Ia(t,e){addEventListener("storage",o=>{o.key===t&&e(o.newValue)})}var hr="BloomSettings",_u=100,Kt={plugins:{}},en=new Set,br=new Set,Ee;function Ba(t){let e=t;for(let o=0;typeof e=="string"&&o<2;o++)e=Qo(e);return!B(e)||!B(e.plugins)||!Object.keys(e.plugins).length?null:e}function Pa(){let t=Ba(_o(hr));t&&(Kt.plugins=t.plugins)}var Oa=(t,e)=>`${t}
${e}`;function yr(){Ee=void 0,br.clear(),tn(hr,Kt)}function td(t){let e=Ba(t);if(!e)return;let o=[];for(let n of new Set([...Object.keys(Kt.plugins),...Object.keys(e.plugins)])){let r=Kt.plugins[n]??={},i=B(e.plugins[n])?e.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))br.has(Oa(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of en)i(n,r)}function vr(){Ee&&(clearTimeout(Ee),yr())}function Ra(t){let e=Object.keys(Kt.plugins).filter(o=>!t.has(o));if(!e.length)return e;for(let o of e)delete Kt.plugins[o];return clearTimeout(Ee),yr(),e}var rt=(t,e)=>Kt.plugins[t]?.[e];function ft(t,e,o){let n=Kt.plugins[t]??={};o===void 0?delete n[e]:n[e]=o,br.add(Oa(t,e)),clearTimeout(Ee),Ee=setTimeout(yr,_u);for(let r of en)r(t,e)}function Te(t){return en.add(t),()=>void en.delete(t)}function Ar(t){return t.type==="component"?void 0:t.default}function y(t){let e={def:t,pluginName:"",store:new Proxy({},{get:(o,n)=>rt(e.pluginName,n)??(t[n]&&Ar(t[n])),set:(o,n,r)=>(ft(e.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(t))t[o].type!=="custom"&&rt(e.pluginName,o)!==void 0&&ft(e.pluginName,o)}};return e}var Ha=t=>{let e=()=>{let o=rt("Settings",t);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>e().includes(o),list:e,toggle(o){let n=e();ft("Settings",t,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},on=Ha("pinnedPlugins"),nn=Ha("starredPlugins");addEventListener("pagehide",vr);Ia(hr,td);var ao=new q("PluginManager"),Z=new Map,Yt=new Set,an=new Set,wr=new Set,ro=new Map,ed=2880*60*1e3;function Da(t){for(let e of t)e.settings&&(e.settings.pluginName=e.name),Z.set(e.name,e)}var Na=()=>{let t=rt("Settings","knownPlugins");return B(t)?t:null};function Ua(){let t=Ra(new Set(Z.keys()));t.length&&ao.info(`Dropped settings of removed plugins: ${t.join(", ")}`);let e=Na(),o=Date.now(),n={...e},r=[...Z.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=e?o:0;for(let i of Object.keys(n))Z.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(e)&&ft("Settings","knownPlugins",n)}var Fa=t=>{let e=Na()?.[t];return!!e&&Date.now()-e<ed},Ka=t=>ro.get(t);function Ya(){for(let t of wr)t()}function xr(t,e){let o=ro.get(t);(e?o?.join(`
`)===e.join(`
`):!o)||(e?ro.set(t,e):ro.delete(t),Ya())}var Ct=t=>!!t.required||(rt(t.name,"enabled")??!!t.enabledByDefault),Sr=t=>Yt.has(t),io=t=>`plugin-${t.name}`;function Ga(t){if(!t.styles)return;let e=typeof t.styles=="function"?t.styles():t.styles;e?Wo(io(t),e):eo(io(t))}function ja(t){if(!Yt.has(t.name))try{Ga(t),t.start?.(),Yt.add(t.name)}catch(e){eo(io(t)),ao.error(`Failed to start ${t.name}`,e)}}function sn(t){Yt.delete(t.name),eo(io(t));try{t.stop?.()}catch(e){ao.error(`Failed to stop ${t.name}`,e)}}var qr=t=>t.startAt??"HostReady";function Qa(t){if(Ct(t)){an.has(qr(t))&&ja(t);return}sn(t)}function ln(t){an.add(t);for(let e of Z.values())qr(e)===t&&Qa(e);ao.info(`${t}: ${[...Yt].join(", ")}`)}function za(t){sn(t)}function Wa(t){Ct(t)&&an.has(qr(t))&&ja(t)}function Va(t,e){ft(t.name,"enabled",e),vr()}function od(){for(let t of Z.values())t.required||Ct(t)||(Yt.has(t.name)?sn(t):eo(io(t)))}var rn;function Ja(){rn?.(),rn=k(()=>od())}function Za(){rn?.(),rn=void 0;for(let t of Z.values())sn(t);Yt.clear(),an.clear(),ro.clear()}function $a(t){return wr.add(t),()=>void wr.delete(t)}Te((t,e)=>{let o=Z.get(t);if(o){if(e==="enabled"){typeof rt(t,"enabled")=="boolean"&&Qa(o),Ya();return}if(Yt.has(t))try{Ga(o),o.onSettingsChange?.(e)}catch(n){ao.error(`Settings change failed for ${t}`,n)}}});var Xa=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

html {
    --bloom-fg: var(--color-text-primary, var(--text-primary, var(--app-color-text-foreground, #0d0d0d)));
    --bloom-fg-2: var(--color-text-secondary, var(--text-secondary, var(--app-color-text-foreground-secondary, #5d5d5d)));
    --bloom-fg-3: var(--color-text-tertiary, var(--text-tertiary, var(--app-color-text-foreground-tertiary, #8f8f8f)));
    --bloom-border: var(--color-token-border-default, var(--border-medium, #0000001a));
    --bloom-border-light: var(--color-token-border-light, var(--border-light, #0000000d));
    --bloom-hover: var(--color-token-list-hover-background, var(--color-background-primary-soft-hover, var(--app-color-background-button-secondary-hover, #0000000d)));
    --bloom-accent: var(--color-chart-blue, #3a83f7);
    --bloom-surface: #fff;
    --bloom-surface-2: #f3f3f3;
    --bloom-input: #fafafa;
    --bloom-card: #fff;
    --bloom-shadow: 0 1rem 3rem #00000026, 0 0 0 1px #0000000d;
    --bloom-danger: #ef4444;
    --bloom-z-chrome: 30;
    --bloom-z-tray: 50;
    --bloom-z-float: 80;
    --bloom-z-overlay: 2147483000;
    --bloom-z-tooltip: 2147483647;
}

:is(.dark, [data-theme="dark"]) {
    --bloom-fg: var(--color-text-primary, var(--text-primary, var(--app-color-text-foreground, #ededed)));
    --bloom-fg-2: var(--color-text-secondary, var(--text-secondary, var(--app-color-text-foreground-secondary, #cdcdcd)));
    --bloom-fg-3: var(--color-text-tertiary, var(--text-tertiary, var(--app-color-text-foreground-tertiary, #afafaf)));
    --bloom-border: var(--color-token-border-default, var(--border-medium, #ffffff26));
    --bloom-border-light: var(--color-token-border-light, var(--border-light, #ffffff0d));
    --bloom-hover: var(--color-token-list-hover-background, var(--color-background-primary-soft-hover, var(--app-color-background-button-secondary-hover, #ffffff1a)));
    --bloom-surface: #2a2a2a;
    --bloom-surface-2: #212121;
    --bloom-input: #2f2f2f;
    --bloom-card: #ffffff0d;
    --bloom-shadow: 0 1rem 3rem #00000080, 0 0 0 1px #ffffff1a;
}

:where(.bloom-root, .bloom-root *, .bloom-root ::before, .bloom-root ::after) {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: 0 solid;
}

:where(.bloom-root) {
    color: var(--bloom-fg);
    font-family: inherit;
    font-size: 0.875rem;
    line-height: 1.4;
}

:where(.bloom-root :is(button, input, select, textarea)) {
    font: inherit;
    color: inherit;
}

:where(.bloom-root :is(button, input:not([type="range"]), select, textarea)) {
    background-color: transparent;
}

:where(.bloom-root :is(button, select, [role="button"])) {
    cursor: pointer;
}

:where(.bloom-root svg) {
    display: block;
    flex-shrink: 0;
}

:where(.bloom-root [hidden]) {
    display: none;
}

.bloom-root[popover] {
    inset: auto;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    overflow: visible;
    border: none;
    color: inherit;
    background-color: transparent;
}

html:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"],
html:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] *,
html:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"]::after,
html:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] *::after {
    pointer-events: none;
}

html:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] {
    visibility: hidden;
}

.bloom-icon {
    width: 1rem;
    height: 1rem;
}

button.bloom-switch {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    width: 2rem;
    height: 1.25rem;
    border-radius: 9999px;
    background-color: color-mix(in srgb, var(--bloom-fg) 22%, var(--bloom-card));
    transition: background-color 0.15s ease-out;
}

button.bloom-switch[aria-checked="true"] {
    background-color: var(--bloom-accent);
}

button.bloom-switch[aria-disabled="true"] {
    cursor: default;
}

.bloom-switch:focus-visible,
.bloom-button:focus-visible,
.bloom-icon-button:focus-visible {
    outline: 2px solid var(--bloom-accent);
    outline-offset: 1px;
}

button.bloom-switch::after {
    content: "";
    width: 1rem;
    height: 1rem;
    border-radius: 9999px;
    background: #fff;
    box-shadow: 0 1px 2px #00000029;
    transform: translateX(0.125rem);
    transition: transform 0.15s ease-out;
}

button.bloom-switch[aria-checked="true"]::after {
    transform: translateX(0.875rem);
}

.bloom-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    min-height: 2rem;
    padding: 0 0.75rem;
    border: 1px solid var(--bloom-border);
    border-radius: 9999px;
    font-weight: 500;
    white-space: nowrap;
}

.bloom-button:hover {
    background-color: var(--bloom-hover);
}

.bloom-button:disabled {
    opacity: 0.5;
    cursor: default;
}

.bloom-button-danger {
    border-color: color-mix(in srgb, var(--bloom-danger) 50%, transparent);
    color: var(--bloom-danger);
}

.bloom-icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 0.5rem;
    color: var(--bloom-fg-2);
}

.bloom-icon-button:hover {
    background-color: var(--bloom-hover);
    color: var(--bloom-fg);
}

.bloom-icon-button[aria-pressed="true"] {
    color: var(--bloom-accent);
}

.bloom-input,
.bloom-select {
    width: 100%;
    min-height: 2.25rem;
    padding: 0.375rem 0.75rem;
    border: 1px solid var(--bloom-border);
    border-radius: 0.625rem;
    background-color: var(--bloom-input);
}

.bloom-input:focus,
.bloom-select:focus {
    outline: none;
    border-color: var(--bloom-accent);
}

.bloom-select {
    appearance: auto;
}

.bloom-select option {
    background-color: var(--bloom-surface);
    color: var(--bloom-fg);
}

.bloom-slider {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.bloom-slider input[type="range"] {
    flex: 1;
    appearance: auto;
    accent-color: var(--bloom-accent);
}

.bloom-slider output {
    min-width: 3rem;
    color: var(--bloom-fg-2);
    font-variant-numeric: tabular-nums;
    text-align: right;
}

.bloom-tooltip {
    position: fixed;
    z-index: var(--bloom-z-tooltip);
    max-width: 18rem;
    padding: 0.375rem 0.625rem;
    border-radius: 0.5rem;
    background: var(--bloom-fg);
    color: var(--bloom-surface);
    font-size: 0.75rem;
    pointer-events: none;
    animation: bloom-fade-in 0.1s ease-out;
}

.bloom-muted {
    color: var(--bloom-fg-2);
}

.bloom-truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

@keyframes bloom-fade-in {
    from {
        opacity: 0;
        transform: translateY(0.25rem);
    }
}

[data-bloom-greeting][data-bloom-text] {
    display: block !important;
    text-align: center;
}

[data-bloom-text] > * {
    display: none !important;
}

[data-bloom-text]::before {
    content: var(--bloom-text);
    font: inherit;
    letter-spacing: inherit;
    white-space: pre-wrap;
    word-spacing: normal;
}
`;var rd=new q("Events");function Me(){let t=new Map;return{on(e,o){let n=t.get(e);return n||t.set(e,n=new Set),n.add(o),()=>void n.delete(o)},emit(e,o){for(let n of t.get(e)??[])try{n(o)}catch(r){rd.error(`Listener for ${String(e)} failed`,r)}}}}function _a(t,e){let o=t instanceof Element?[t,...t.querySelectorAll("*")]:[...t.querySelectorAll("*")];for(let n of o){let r=n.shadowRoot;r&&(e(r),_a(r,e))}}function Gt(t,e=document){let o=[...e.querySelectorAll(t)];return _a(e,n=>o.push(...n.querySelectorAll(t))),o}var kt=(t,e=document)=>Gt(t,e).find(nt)??null;var c={rail:"[data-app-navigation-rail]",sidebarScroll:"[data-app-action-sidebar-scroll]",sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"[data-app-action-sidebar-scroll]",oldRail:"[data-app-navigation-rail]",oldProfile:'button[aria-label="Open profile menu" i]',threadRow:"[data-app-action-sidebar-thread-row]",threadSelected:"[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected='true']",threadTitle:"[data-app-action-sidebar-thread-title]",projectRow:"[data-app-action-sidebar-project-row]",projectLabel:"[data-app-action-sidebar-project-label]",destination:"[data-sidebar-destination]",conversationLink:"[data-app-action-sidebar-thread-row]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:"[data-turn-key]",turn:"[data-turn-key]",messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",userBubble:'[class~="group/user-message"]',assistantReply:"[data-response-annotation-target]",assistantSentTime:"[data-assistant-message-sent-time]",oldThread:"[data-app-action-timeline-scroll]",turnActions:'.turn-action-controls, [class*="turn-action-controls"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery, [class*='recovery']",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composer:"[data-chatgpt-composer], [data-composer-input]",composerInput:'[data-composer-input] [contenteditable="true"].ProseMirror, [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:"[data-chatgpt-composer]",sendButton:'button[aria-label="Send" i], button[aria-label="Send prompt" i], button[aria-label="Send message" i]',stopButton:'button[aria-label="Stop" i], button[aria-label^="Stop " i], button[aria-label="\u505C\u6B62" i], button[aria-label^="\u505C\u6B62"]',composerFooter:"[data-chatgpt-composer]",modelTrigger:'button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i], [data-chatgpt-composer] button[aria-haspopup="menu"]',modelItem:'[role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitem"]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [role="main"] h1:not([aria-hidden="true"]), [data-testid="home-heading"], [data-homepage-takeover] h1, .heading-xl, [class~="heading-xl"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',headerTitle:"[data-thread-title], [data-thread-title-trigger]",profile:'button[aria-label="Open profile menu" i]',rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var ts=/[​-‍﻿]/g,at=()=>kt(c.composerInput),so=t=>t instanceof HTMLElement&&t.matches(c.composerInput),st=(t=at())=>t?.closest("form")??t?.closest(c.composer)??kt(c.composer);function V(t=at()){if(!t)return"";if(t instanceof HTMLTextAreaElement)return t.value.replace(ts,"").trim();let e=t.cloneNode(!0);for(let n of e.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...e.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:e.textContent??"").replace(ts,"").trim()}var id=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function es(t,e){let o=e?"insertText":"deleteContentBackward";t.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:o,data:e||null})),t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:o,data:e||null}))}function Lt(t,e=at()){if(!e)return!1;if(e.focus(),e instanceof HTMLTextAreaElement)return id?.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0})),e.setSelectionRange(t.length,t.length),!0;let o=getSelection();return o?.selectAllChildren(e),typeof document.execCommand=="function"?t?document.execCommand("insertText",!1,t):document.execCommand("delete"):es(e,t),V(e)!==t.trim()&&es(e,t),o?.selectAllChildren(e),o?.collapseToEnd(),!0}function os(t,e){let o=t;for(;o&&o!==e;){if(o instanceof HTMLElement&&o.parentElement===e)return o;o=o.parentNode}return null}function ns(t,e,o){let n=document.createRange();return n.selectNodeContents(t),o?n.setEnd(e.startContainer,e.startOffset):n.setStart(e.endContainer,e.endOffset),n.toString().includes(`
`)?!0:!!n.cloneContents().querySelector("br")}function rs(t){if(t instanceof HTMLTextAreaElement){let{selectionStart:p,selectionEnd:T,value:f}=t;return{first:!f.slice(0,p).includes(`
`),last:!f.slice(T).includes(`
`)}}let e=getSelection();if(!e?.rangeCount||!t.contains(e.anchorNode))return{first:!0,last:!0};let o=e.getRangeAt(0),n=[...t.children].filter(p=>p instanceof HTMLElement),r=os(o.startContainer,t),i=os(o.endContainer,t),a=!r||r===n[0],d=!i||i===n[n.length-1],l=o.getBoundingClientRect(),u=(r??t).getBoundingClientRect(),m=Number.parseFloat(getComputedStyle(r??t).lineHeight)||24;return l.height?{first:a&&l.top-u.top<m,last:d&&u.bottom-l.bottom<m}:{first:a&&!ns(r??t,o,!0),last:d&&!ns(i??t,o,!1)}}var is=t=>{let e=st();return(e&&kt(t,e))??kt(t)},Er=()=>is(c.stopButton),ad=()=>{let t=is(c.sendButton);return t&&!t.matches(c.stopButton)?t:null};function as(){let t=ad();if(t){t.disabled||t.click();return}at()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var ss=()=>nt(Er());var cn=new q("AppProtocol"),lo=Me();function sd(t){let e=t;if(typeof e=="string")try{e=JSON.parse(e)}catch{return null}if(Array.isArray(e)||!e||typeof e!="object")return null;let o=e,n=o.notification&&typeof o.notification=="object"?o.notification:o;if(typeof n.method!="string")return null;let r=n.params&&typeof n.params=="object"?n.params:void 0;return{method:n.method,params:r}}function co(t){if(Array.isArray(t)){for(let o of t)co(o);return}let e=sd(t);e&&lo.emit("note",e)}var Mr=new WeakMap,Tr=new WeakMap;function ld(t,e){let o=Mr.get(t);if(o)return o;let n=r=>{co(r.data),typeof t=="function"?t.call(e,r):t.handleEvent(r)};return Mr.set(t,n),n}function cd(){let t=MessagePort.prototype,e=t.addEventListener,o=t.removeEventListener;t.addEventListener=function(r,i,a){return r!=="message"?e.call(this,r,i,a):e.call(this,r,ld(i,this),a)},t.removeEventListener=function(r,i,a){return r!=="message"?o.call(this,r,i,a):o.call(this,r,Mr.get(i)??i,a)};let n=Object.getOwnPropertyDescriptor(t,"onmessage");n?.set&&Object.defineProperty(t,"onmessage",{configurable:!0,enumerable:n.enumerable,get(){return Tr.has(this)?Tr.get(this):n.get?.call(this)},set(r){Tr.set(this,r),n.set.call(this,function(a){co(a.data),r?.call(this,a)})}})}function ud(){let t=window.electronBridge,e=t?.subscribeToWorkerMessages;if(!(!t||typeof e!="function"))try{t.subscribeToWorkerMessages=(o,n)=>e.call(t,o,r=>{co(r),n(r)})}catch(o){cn.warn("electronBridge.subscribeToWorkerMessages is not writable",o)}}function dd(){addEventListener("message",t=>co(t.data));try{cd()}catch(t){cn.warn("MessagePort wrap failed",t)}try{ud()}catch(t){cn.warn("electronBridge wrap failed",t)}cn.info("Listening for app-server notifications")}dd();var md=new q("AppRoute"),pd=500,dn=new Set,mn=null,un;function v(){return Gt(c.threadRow).find(e=>{let o=e.getAttribute("data-app-action-sidebar-thread-selected"),n=e.getAttribute("data-app-action-sidebar-thread-active"),r=e.getAttribute("aria-current");return o==="true"||n==="true"||r==="page"||r==="true"})?.getAttribute("data-app-action-sidebar-thread-id")??null}var Ce=()=>!v(),cs=()=>!1,ie=()=>!1;function ls(){let t=v();if(t===mn)return;let{href:e}=location,o={prevHref:e,href:e,prevId:mn,id:t};mn=t;for(let n of dn)try{n(o)}catch(r){md.error("Route listener failed",r)}}function fd(){let t=new MutationObserver(ls);(()=>{document.body&&t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-app-action-sidebar-thread-selected","data-app-action-sidebar-thread-id"]})})();let o=setInterval(ls,pd);return()=>{t.disconnect(),clearInterval(o)}}function At(t){return dn.add(t),un||(mn=v(),un=fd()),()=>{dn.delete(t),!dn.size&&(un?.(),un=void 0)}}var gd=250,hd=400,J=Me(),ae=!1,ke=null,ce=!1,se="done",le=!1,us=!1,lt=()=>({generating:ae,conversationId:v()}),bd=t=>{if(!t)return!0;let e=v();return e?e===t||e.endsWith(t)||t.endsWith(e.replace(/^local:/,"")):!0};function yd(t){return t==="interrupted"||t==="aborted"||t==="cancelled"?"stopped":t==="failed"||t==="error"?"error":"done"}function vd(){return le||ss()}function Ad(t){ke=null,ae=!1,le=!1,J.emit("fall",{conversationId:v(),outcome:t}),ce=!1,se="done"}function wd(){let t=vd();t&&!ae&&(ae=!0,ce=!1,se="done",J.emit("rise",{conversationId:v()})),t||!ae?ke=null:ke==null?ke=Date.now():Date.now()-ke>=hd&&Ad(ce?"stopped":se)}function uo(){wd(),J.emit("tick",lt())}function xd({prevId:t,id:e}){t!==e&&(ae&&(le=!1,ke=null,ae=!1,ce=!1,se="done",J.emit("fall",{conversationId:t,outcome:"left"})),J.emit("context",{prevId:t,id:e,migrated:!t&&!!e}),uo())}function Sd(t){if(bd(t.params?.threadId)){if(t.method==="turn/started"){le=!0,uo();return}if(t.method==="turn/interrupt"){le=!1,se="stopped",ce=!0,uo();return}t.method==="turn/completed"&&(le=!1,se=yd(t.params?.turn?.status),se==="stopped"&&(ce=!0),uo())}}function qd(t){t.target instanceof Element&&t.target.closest(c.stopButton)&&(ce=!0,le=!1)}function ds(){us||(us=!0,lo.on("note",Sd),At(xd),document.addEventListener("click",qd,!0),Xo(uo,gd))}var Ed="__reactContainer$",ms="__reactFiber$";function kr(){return document.readyState!=="loading"?Promise.resolve():new Promise(t=>document.addEventListener("DOMContentLoaded",()=>t(),{once:!0}))}var Cr=(t,e)=>Object.keys(t.wrappedJSObject??t).some(o=>o.startsWith(e)),jt=t=>!Cr(document,Ed)||Cr(t,ms);function Qt(){return document.body?Promise.resolve():new Promise(t=>{let e=new MutationObserver(()=>{document.body&&(e.disconnect(),t())});e.observe(document,{childList:!0,subtree:!0})})}async function Lr(){await Qt();let t=Date.now()+8e3;for(;!Cr(document.body,ms)&&Date.now()<t;)await new Promise(e=>setTimeout(e,100))}var ps={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1793448244e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795872392e3,StreamerMode:1793344667e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var E=t=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,Td="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",Md={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${Td}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:E('<path d="M18 6 6 18M6 6l12 12"/>'),gear:E('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:E('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:E('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:E('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:E('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:E('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:E('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:E('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:E('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:E('<path d="m6 9 6 6 6-6"/>'),play:E('<path d="M7 4v16l13-8z"/>'),plus:E('<path d="M12 5v14M5 12h14"/>'),check:E('<path d="m5 12 5 5 9-10"/>'),alert:E('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:E('<path d="M4 5h16v11H9l-5 4z"/>'),layout:E('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:E('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:E('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:E('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:E('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:E('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:E('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:E('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:E('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:E('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:E('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:E('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:E('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:E('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:E('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:E('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:E('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:E('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},H=t=>La(Md[t]);function Ir(t){if(typeof t.showPopover=="function"){t.setAttribute("popover","manual");try{t.showPopover()}catch{t.matches(":popover-open")||t.removeAttribute("popover")}}}function wt(t,e=document.body){e.append(t),Ir(t)}var gt="data-bloom-tip",Br=6,Pr=8,ue,fs=null;function Le(t){if(t===fs)return;if(fs=t,!t){ue?.remove();return}ue??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),ue.textContent=t.getAttribute(gt),wt(ue);let e=t.getBoundingClientRect(),{width:o,height:n}=ue.getBoundingClientRect(),r=e.bottom+Br+n<=innerHeight-Pr;ue.style.left=`${ot(e.left+e.width/2-o/2,Pr,innerWidth-o-Pr)}px`,ue.style.top=`${r?e.bottom+Br:e.top-Br-n}px`}var gs=t=>t instanceof Element?t.closest(`[${gt}]`):null;function hs(){let t=new AbortController,e={passive:!0,signal:t.signal};return document.addEventListener("pointerover",o=>Le(gs(o.target)),e),document.addEventListener("pointerout",o=>o.relatedTarget||Le(null),e),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&Le(gs(o.target)),e),document.addEventListener("focusout",()=>Le(null),e),document.addEventListener("pointerdown",()=>Le(null),e),()=>{t.abort(),Le(null)}}function zt(t,e,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(t),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),e(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function U(t,e,o){return s("button",{class:Vo("bloom-button",o&&`bloom-button-${o}`),text:t,attrs:{type:"button","data-bloom":"control"},on:{click:e}})}function Q(t,e,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":e,"data-bloom":"control",[gt]:e},on:{click:o}},H(t));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function pn(t,e,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(e),max:String(o),step:String(n)}});a.value=String(t);let d=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{d.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,d)}function Or(t,e,o){let n=s("select",{class:"bloom-select"},...e.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=t,n.addEventListener("change",()=>o(n.value)),n}function mo(t,e,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=t,r.addEventListener("change",()=>e(r.value)),r}var fn=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],bs=1,Ie={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Rr=t=>Object.hasOwn(Ie,t),Hr=t=>rt("Settings",t)??Ie[t],ys=(t,e)=>!Rr(t)||e!==!1||fn.some(o=>o!==t&&Hr(o));function vs(){if(rt("Settings","entryRevision")!==bs){for(let t of fn)ft("Settings",t);ft("Settings","entryRevision",bs)}}var Cd=new q("Themes"),kd=/^https:\/\/\S+\.css(?:[?#]|$)/i,Ld=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,Y=y({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function As(t){let e=new TextDecoder().decode(await zo(t));if(!e.trim())throw new Error("Theme file is empty.");return e}var gn=(t,e)=>{Y.store.themes=Y.store.themes.map(o=>o.id===t?{...o,...e}:o)},ws=t=>{Y.store.themes=Y.store.themes.filter(e=>e.id!==t)};async function xs(t){if(!kd.test(t))throw new Error("Enter an https URL that ends in .css.");if(Y.store.themes.some(n=>n.url===t))throw new Error("This theme is already added.");let e=await As(t),o=e.match(Ld)?.[1]?.trim()||decodeURIComponent(new URL(t).pathname.split("/").pop()??t).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");Y.store.themes=[...Y.store.themes,{id:mr("theme"),name:o,url:t,css:e,enabled:!0}]}function Ss(t,e,o){if(!e.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");t?gn(t,{name:e.trim(),css:o}):Y.store.themes=[...Y.store.themes,{id:mr("theme"),name:e.trim(),css:o,enabled:!0}]}async function Id(){await Promise.all(Y.store.themes.filter(t=>t.url&&t.enabled).map(async({id:t,url:e,name:o})=>{try{let n=await As(e??"");Y.store.themes.find(r=>r.id===t)?.css!==n&&gn(t,{css:n})}catch(n){Cd.warn(`Failed to refresh theme "${o}"`,n)}}))}var qs=h({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:Y,styles:()=>[...Y.store.themes.filter(t=>t.enabled).map(t=>t.css),Y.store.quickCssEnabled?Y.store.quickCss:""].join(`
`),start(){Id()}});var G=O("bloom-settings-"),Bd=3e3,Es=(t,e)=>{let o=s("textarea",{class:`bloom-input ${G("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":e}});return o.value=t,o},Dr=(t,e)=>s("div",{class:G("section-header")},s("div",{class:G("field-label"),text:t}),s("div",{class:G("field-desc"),text:e}));function Ts(){let{quickCss:t,quickCssEnabled:e}=Y.store,o=Es(t,"Quick CSS");return o.disabled=!e,o.addEventListener("input",()=>{Y.store.quickCss=o.value}),s("div",{class:G("section")},s("div",{class:G("field","field-inline")},Dr("Quick CSS","Your own CSS, applied on every page as you type."),zt(e,n=>{Y.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function Ms(){let t=s("div",{class:G("section")}),e=null,o=()=>s("div",{class:G("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),u=o(),m=U("Add",async()=>{m.disabled=!0,u.textContent="";try{await xs(l.value.trim()),d()}catch(p){u.textContent=p instanceof Error?p.message:String(p),m.disabled=!1}});return s("div",{class:G("section-block")},Dr("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:G("section-row")},l,m),u)}function r(){let l=e==="new"?null:e,u=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});u.value=l?.name??"";let m=Es(l?.css??"","Theme CSS"),p=o();return s("div",{class:G("section-block")},u,m,p,s("div",{class:G("section-row")},U("Save",()=>{try{Ss(l?.id??null,u.value,m.value),e=null,d()}catch(T){p.textContent=T instanceof Error?T.message:String(T)}}),U("Cancel",()=>{e=null,d()})))}function i(){return s("div",{class:G("section-block")},s("div",{class:G("field","field-inline")},Dr("Local themes","CSS stored only on this device."),!e&&U("New local theme",()=>{e="new",d()})),e&&r())}function a(l){let u,m=Q("trash","Remove",()=>{if(u){clearTimeout(u),ws(l.id),d();return}m.setAttribute("aria-pressed","true"),m.setAttribute(gt,"Click again to remove"),u=setTimeout(()=>{u=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(gt,"Remove")},Bd)});return s("div",{class:G("theme")},s("div",{class:G("theme-text")},s("div",{class:`${G("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${G("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?Q("copy","Copy URL",()=>void jo(l.url??"")):Q("edit","Edit",()=>{e=l,d()}),m,zt(l.enabled,p=>gn(l.id,{enabled:p}),`Enable ${l.name}`))}function d(){let{themes:l}=Y.store;t.replaceChildren(n(),i(),l.length?s("div",{class:G("themes")},...l.map(a)):s("div",{class:G("empty"),text:"No themes yet."}))}return d(),t}var Pd=new q("SettingsPanel"),g=O("bloom-settings-"),Od=10080*60*1e3,Rd=3e3,Cs="Toggle features. Some need a reload. Click the sliders icon to configure.",Hd="Paused: can't find its place on this page.",Dd=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],Nd=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],Ud=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],Fd={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},Ls=new Set(["chat","ui","privacy"]),j=null,po="plugins",me="all",Nr="all",hn="",Ur=[],Is=()=>[...Z.values()].filter(t=>!t.hidden),Kd=t=>!!t.updatedAt&&Date.now()-t.updatedAt<Od;function Yd(t){switch(me){case"favorites":return nn.has(t.name);case"recent":return Kd(t);case"all":return!0;case"other":return!t.tags.some(e=>Ls.has(e));case"chat":case"ui":case"privacy":return t.tags.includes(me)}}function Gd(t){switch(Nr){case"all":return!0;case"enabled":return Ct(t);case"disabled":return!Ct(t)}}function jd(t){let e=hn.trim().toLowerCase();return!e||[t.name,t.description,...t.tags].some(o=>o.toLowerCase().includes(e))}function Qd(t){let e=on.list(),o=n=>e.includes(n.name)?e.indexOf(n.name):e.length;return me==="recent"?t.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):t.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var Bs=t=>t.settings?.def??{},Yr=t=>Object.values(Bs(t)).some(e=>e.type!=="custom");function zd(t,e,o){let n=rt(t.name,e)??Ar(o),r=i=>{if(t.name==="Settings"&&!ys(e,i))return!1;ft(t.name,e,i)};switch(o.type){case"boolean":return zt(n,r,o.description??e);case"slider":return pn(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Or(n,o.options,r);case"string":return mo(n,r,o.placeholder);case"number":return mo(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:g("component")});return Ur.push(o.render(i)),i}case"custom":return null}}var Wd=t=>t.replaceAll(/([A-Z])/g," $1").replace(/^./,e=>e.toUpperCase());function Gr(t){if(!j)return;let e=Object.entries(Bs(t)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let d=zd(t,i,a),l=a.type==="boolean",u=a.type!=="component"&&s("div",{class:g("field-label"),text:Wd(i)}),m=a.description&&s("div",{class:g("field-desc"),text:a.description});return s("div",{class:g("field",l?"field-inline":"field-stacked")},(u||m)&&s("div",{class:g("field-text")},u,m),d)}),o,n=U("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},Rd);return}clearTimeout(o),t.settings?.reset(),Be(),Gr(t)},"danger"),r=s("div",{class:g("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&Be()}},s("div",{class:g("popup"),attrs:{role:"dialog","aria-label":`${t.name} settings`}},s("div",{class:g("popup-header")},s("div",{class:g("card-icon")},H(t.icon)),s("div",{class:g("popup-title")},s("div",{class:g("card-name"),text:t.name}),s("div",{class:g("popup-authors"),text:t.authors.join(", ")})),Q("close","Close",Be)),s("p",{class:g("popup-desc"),text:t.description}),s("div",{class:g("fields")},...e),s("div",{class:g("popup-footer")},n)));j.querySelector(`.${g("modal")}`)?.append(r)}function Be(){for(let t of Ur)t();Ur=[],j?.querySelector(`.${g("popup-backdrop")}`)?.remove()}function ks(t){let e=Ct(t),o=nn.has(t.name),n=on.has(t.name),r=!!t.required,i=Ka(t.name);return s("div",{class:[g("card",e?"card-on":"card-off"),r?g("card-required"):""].filter(Boolean).join(" ")},s("div",{class:g("card-top")},s("div",{class:g("card-icon")},H(t.icon)),s("div",{class:g("card-actions")},Q("star",o?"Unstar":"Star",()=>{nn.toggle(t.name),de()},o),r?null:Q("pin",n?"Unpin":"Pin to top",()=>{on.toggle(t.name),de()},n),r?s("span",{class:g("required-mark"),attrs:{"aria-label":"Required",[gt]:"This plugin is required for Bloom++ to work"}},H("alert")):null,Yr(t)&&Q("gear","Settings",()=>Gr(t)),zt(e,a=>Va(t,a),r?`${t.name} is required`:`Enable ${t.name}`,r))),s("div",{class:g("card-name")},t.name,Fa(t.name)&&s("span",{class:g("new-badge"),text:"New"})),s("div",{class:g("card-desc"),text:t.description,title:t.description}),i&&s("div",{class:g("card-issue"),attrs:{[gt]:`Missing: ${i.join(", ")}`}},H("alert"),s("span",{text:Hd})),s("div",{class:g("card-footer"),text:t.authors.join(", ")}))}function Ps(){let t=Is().some(o=>!o.tags.some(n=>Ls.has(n)));j?.querySelector(`.${g("tabs")}`)?.replaceChildren(...Dd.filter(o=>o.id!=="other"||t).map(o=>s("button",{class:g("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===me)},on:{click:()=>{me=o.id,Ps(),de()}}})))}function de(){if(!j)return;let t=Is().filter(Yd),e=j.querySelector(`.${g("search")} input`);e&&(e.placeholder=`Search ${ya(t.length,"plugin")}...`);let o=Qd(t.filter(u=>jd(u)&&Gd(u))),n=me==="all",r=n?o.filter(u=>!u.required):o,i=n?o.filter(u=>u.required):[],a=[...r.map(ks),...i.length?[s("div",{class:g("required-break"),attrs:{role:"separator"}}),...i.map(ks)]:[]],d=hn.trim()?"No plugins match your search.":Fd[me]??"No plugins available.";j.querySelector(`.${g("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:g("empty"),text:d})])}function Vd(t){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),j?.querySelector(`.${g("popup-backdrop")}`)?Be():Wt())}var Os,Fr;function Kr(){let t=j?.querySelector(`.${g("body")}`);if(!j||!t)return;for(let o of j.querySelectorAll(`.${g("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===po));if(Be(),po==="themes"){t.replaceChildren(Ms());return}if(po==="css"){t.replaceChildren(Ts());return}let e=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});e.value=hn,e.addEventListener("input",()=>{hn=e.value,de()}),t.replaceChildren(s("div",{class:g("tabs"),attrs:{role:"tablist"}}),s("div",{class:g("toolbar")},s("label",{class:g("search")},H("search"),e),Or(Nr,Ud,o=>{Nr=o,de()})),s("div",{class:g("grid")})),Ps(),de(),e.focus()}function Pe(t,e){t&&(po=t),j?(Kr(),Ir(j)):Jd();let o=e&&Z.get(e);o&&Gr(o)}function Jd(){j=s("div",{class:`bloom-root ${g("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:t=>t.target===t.currentTarget&&Wt()}},s("div",{class:g("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:g("header")},s("div",{class:g("logo")},H("bloom")),s("h2",{class:g("title"),text:"Bloom++"}),s("span",{class:g("hint"),attrs:{"aria-label":Cs,tabindex:"0",[gt]:Cs}},H("info")),s("div",{class:g("nav"),attrs:{role:"tablist"}},...Nd.map(t=>s("button",{class:g("nav-item"),text:t.label,attrs:{type:"button",role:"tab","data-section":t.id},on:{click:()=>{po=t.id,Kr()}}}))),s("span",{class:g("version"),text:"v2.0.122"}),Q("close","Close",Wt)),s("div",{class:g("body")}))),j.addEventListener("keydown",t=>t.stopPropagation()),Fr=new AbortController,document.addEventListener("keydown",Vd,{capture:!0,signal:Fr.signal}),wt(j),Kr(),Os=$a(de),Pd.debug("Opened")}function Wt(){Be(),Fr?.abort(),Os?.(),j?.remove(),j=null}var Oe=()=>j?Wt():Pe(),Rs=()=>!!j;var Hs=new q("AppLandmarks"),Zd={Settings:[c.rail],WiderChat:[":root"],StreamerMode:[c.sidebarScroll,c.rail],ComposerOpacity:[c.composer,c.composerInput],ResponseNotification:[c.composerInput],InputHistory:[c.composerInput],Continue:[c.composerInput],StarChats:[c.turn],BetterNavigator:[c.timelineScroll,c.turn],BetterQuotes:[c.turn],MessageTimestamps:[c.turn],RecentTopics:[c.sidebarScroll]};function Ds(){let t=Ce();for(let[e,o]of Object.entries(Zd)){let n=Z.get(e);if(!n||n.required||!Ct(n)){xr(e,null);continue}let r=o.some(i=>kt(i));if(xr(e,r||t&&o.includes(c.turn)?null:o),!r){if(!Sr(n.name))continue;za(n),Hs.warn(`${e} paused; missing ${o.join(", ")}`);continue}Sr(n.name)||(Wa(n),Hs.info(`${e} resumed`))}}function Ns(){return Ds(),k(()=>Ds())}var qy=new q("Route"),$d=/\/c\/(?!local-)([\w-]+)/;var Xd=()=>location.pathname.match($d)?.[1]??null;var Ey=location.href,Ty=Xd();var _d=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,tm=/\S+@\S+\.\S+/,em=3;var om=t=>!!t.closest(".sr-only");function nm(t){return[...t.querySelectorAll("*")].filter(e=>!e.children.length&&!e.closest("[data-bloom]")&&!!b(e.textContent??"")&&!(e instanceof SVGElement))}var rm=t=>{if(/rounded-full/.test(t.getAttribute("class")??""))return!0;if(!t.clientWidth)return!1;let{borderRadius:e}=getComputedStyle(t);return e.includes("%")||Number.parseFloat(e)>=t.clientWidth/2};function bn(t,e,o){for(let n of t.querySelectorAll(`[${e}]`))n!==o&&n.removeAttribute(e);o&&!o.hasAttribute(e)&&o.setAttribute(e,"")}function im(t,e){if(b(t.textContent??"").length>em)return null;let o=t.closest("button");for(let n=t;n&&n!==e&&n!==o;n=n.parentElement)if(rm(n))return n;return null}function yn(t,e){t.hasAttribute(`data-bloom-${e}`)||t.setAttribute(`data-bloom-${e}`,"");let o=t.querySelector("img:not([data-bloom] img)"),n=nm(t),r=o?null:n.map(m=>im(m,t)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==t&&t.contains(i)?i:o??r)??t.querySelector("[class*=rounded-full]:not([data-bloom] *)");bn(t,`data-bloom-${e}-avatar`,a);let d=n.filter(m=>!a?.contains(m)&&!om(m)),l=d.find(m=>_d.test(b(m.textContent??""))),u=d.find(m=>tm.test(m.textContent??""));bn(t,`data-bloom-${e}-plan`,l),bn(t,`data-bloom-${e}-email`,u),bn(t,`data-bloom-${e}-name`,d.find(m=>m!==l&&m!==u))}var Us=()=>Gt(c.rail).filter(nt);function Fs(t){return kt(c.profile,t)??[...t.querySelectorAll(c.menuButton)].findLast(nt)??null}function am(t,e){return[...t.children].find(n=>n instanceof HTMLElement&&n!==e&&n.contains(e))??e}function Ks(){return Us().flatMap(t=>{let e=Fs(t);if(!e)return[{kind:"rail",anchor:t,insert:n=>t.append(n)}];let o=am(t,e);return[{kind:"rail",anchor:o,insert:n=>{if(o.parentElement===t){(n.parentElement!==t||n.nextElementSibling!==o)&&o.before(n);return}n.parentElement!==t&&t.append(n)}}]})}var jr=()=>Us().map(Fs).filter(t=>t!=null);function sm(t){let e=t.getAttribute("aria-expanded")==="true"&&t.getAttribute("aria-controls"),o=e?document.getElementById(e):null;return o?.matches('[role="menu"]')?o:null}function vn(){return jr().map(sm).find(t=>t!=null)??Gt('[role="menu"]').find(t=>!t.closest("[data-bloom]")&&/log ?out|sign out|退出/i.test(t.textContent??""))??null}var Qr=t=>Gt(c.threadRow).filter(e=>e.getAttribute("data-app-action-sidebar-thread-id")===t);function fo(t){let e=Qr(t)[0]??Gt(c.threadRow).find(n=>{let r=n.getAttribute("data-app-action-sidebar-thread-id")??"";return r.endsWith(t)||t.endsWith(r.replace(/^local:/,""))});return(e?.getAttribute("data-app-action-sidebar-thread-title")??b(e?.textContent??""))||null}function Ys(t){return null}var zr=0,An;function lm(t){if(!W(t))return;for(let o of jr())yn(o,"profile");let e=vn();e&&yn(e,"menu")}function xt(){zr++;let t=!0;return Qt().then(()=>{t&&zr&&!An&&(An=k(lm))}),()=>{t&&(t=!1,!--zr&&(An?.(),An=void 0))}}var Gs=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-entry-wrap {
    padding-inline: var(--padding-row-x, 0.5rem);
}

.bloom-entry-expanded {
    padding-top: 0.5rem;
}

.bloom-entry-rail {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    padding-block: 0.25rem;
    pointer-events: auto;
}

.bloom-entry-expanded.bloom-entry-hover:not(:hover > *),
.bloom-entry-hover:not(.bloom-entry-expanded, :hover, :has(~ :hover)) {
    display: none;
    transition: display 0s 0.2s allow-discrete;
}

.bloom-entry-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    min-height: 2.25rem;
    padding: 0 0.5rem;
    border-radius: 0.625rem;
    color: var(--bloom-fg);
    font-size: 0.875rem;
    text-align: start;
}

.bloom-entry-button:hover {
    background-color: var(--bloom-hover);
}

.bloom-entry-button .bloom-icon {
    width: 1.25rem;
    height: 1.25rem;
}

.bloom-entry-rail .bloom-entry-button {
    justify-content: center;
    width: 2.25rem;
    padding: 0;
    color: var(--bloom-fg-3);
}

.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button {
    position: relative;
    border-radius: var(--radius-md, 0.5rem);
    background-color: transparent;
    transition: opacity 0.15s, color 0.15s;
}

.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--bloom-hover);
    opacity: 0;
    transition: opacity 0.15s, background-color 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s;
    pointer-events: none;
}

.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button:hover {
    color: var(--color-text-emphasis, var(--bloom-fg));
    background-color: transparent;
}

.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button:hover::before {
    opacity: 1;
}

:has(> .bloom-entry-hover) {
    anchor-scope: --bloom-account;
}

:has(> .bloom-entry-hover):has(button[aria-haspopup="menu"][aria-expanded="true"]) > .bloom-entry-hover {
    display: none;
}

:has(> .bloom-entry-hover) :is([data-bloom-profile]:is(button), :has(> [data-bloom-profile]) > button[aria-haspopup="menu"]) {
    anchor-name: --bloom-account;
}

.bloom-entry-hover {
    position: absolute;
    position-anchor: --bloom-account;
    inset: auto anchor(right) anchor(top) anchor(left);
    z-index: var(--bloom-z-chrome);
    display: block;
    padding: 0;
    pointer-events: none;
}

.bloom-entry-hover:is(:hover, :has(~ :hover)) {
    pointer-events: auto;
}

.bloom-entry-rail.bloom-entry-hover {
    --bloom-entry-x: 0.5;
}

.bloom-entry-hover .bloom-entry-button {
    position: relative;
    left: calc(var(--bloom-entry-x) * 100%);
    width: max-content;
    min-width: 2.25rem;
    background-color: var(--bloom-surface);
    box-shadow: 0 0 0 1px var(--bloom-border-light), 0 0.25rem 0.75rem #0000001a;
    transform: translateX(calc(var(--bloom-entry-x) * -100%));
    pointer-events: auto;
    touch-action: none;
}

.bloom-entry-hover .bloom-entry-button::after {
    content: "";
    position: absolute;
    inset-inline: 0;
    top: 100%;
    height: 0.35rem;
}

.bloom-entry-hover .bloom-entry-button:hover {
    background-image: linear-gradient(var(--bloom-hover), var(--bloom-hover));
}

.bloom-entry-menu-item {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    min-height: 2.25rem;
    margin: 0.25rem;
    padding: 0 0.625rem;
    border-radius: 0.5rem;
    cursor: pointer;
}

.bloom-entry-menu-item:hover,
.bloom-entry-menu-item:focus {
    outline: none;
    background-color: var(--bloom-hover);
}

.bloom-entry-menu-chevron {
    display: flex;
    margin-inline-start: auto;
    color: var(--bloom-fg-3);
    transform: rotate(-90deg);
}

.bloom-entry-flyout {
    position: fixed;
    z-index: var(--bloom-z-overlay);
    display: flex;
    flex-direction: column;
    width: max-content;
    min-width: 11rem;
    max-width: 16rem;
    max-height: calc(100vh - 1rem);
    padding: 0.25rem;
    overflow-y: auto;
    border: 1px solid var(--bloom-border-light);
    border-radius: 1rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    pointer-events: auto;
    contain: content;
    animation: bloom-fade-in 0.1s ease-out;
}

.bloom-entry-flyout-item {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    min-height: 2.25rem;
    padding: 0 0.625rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    cursor: pointer;
}

.bloom-entry-flyout-item:hover {
    background-color: var(--bloom-hover);
}

.bloom-entry-flyout-item svg {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
}

.bloom-entry-flyout-break {
    margin: 0.25rem 0.5rem;
    border-top: 1px solid var(--bloom-border-light);
}

.bloom-entry-menu-pick {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.25rem 0;
}

.bloom-entry-menu-pick svg {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
    color: var(--bloom-fg-2);
}

.bloom-entry-menu-pick > span {
    flex: 1;
    min-width: 0;
}

.bloom-root.bloom-settings-backdrop {
    position: fixed;
    inset: 0;
    z-index: var(--bloom-z-overlay);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: #0006;
    pointer-events: auto;
    contain: content;
    animation: bloom-fade-in 0.15s ease-out;
}

.bloom-settings-modal {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: min(56rem, 100%);
    height: min(44rem, 100%);
    padding: 1.25rem 1.25rem 0;
    border-radius: 1.25rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    overflow: hidden;
}

.bloom-settings-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
}

.bloom-settings-logo .bloom-icon {
    width: 1.5rem;
    height: 1.5rem;
}

.bloom-settings-title {
    font-size: 1.125rem;
    font-weight: 600;
}

.bloom-settings-hint {
    color: var(--bloom-fg-3);
    cursor: help;
}

.bloom-settings-logo,
.bloom-settings-title,
.bloom-settings-hint,
.bloom-settings-version,
.bloom-settings-header > .bloom-icon-button {
    flex-shrink: 0;
}

.bloom-settings-version {
    margin-inline-start: auto;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
}

.bloom-settings-tabs {
    display: flex;
    gap: 1rem;
    margin-inline-end: -1.25rem;
    border-bottom: 1px solid var(--bloom-border-light);
    overflow-x: auto;
}

.bloom-settings-tab {
    padding: 0.375rem 0.125rem;
    border-bottom: 2px solid transparent;
    color: var(--bloom-fg-2);
    font-weight: 500;
    white-space: nowrap;
}

.bloom-settings-tab:hover {
    color: var(--bloom-fg);
}

.bloom-settings-tab[aria-selected="true"] {
    border-bottom-color: var(--bloom-fg);
    color: var(--bloom-fg);
}

.bloom-settings-toolbar {
    display: flex;
    gap: 0.5rem;
    margin-inline-end: -1.25rem;
    overflow: hidden;
    scrollbar-gutter: stable;
}

.bloom-settings-toolbar .bloom-select {
    width: 8rem;
}

.bloom-settings-search {
    position: relative;
    flex: 1;
    color: var(--bloom-fg-3);
}

.bloom-settings-search .bloom-icon {
    position: absolute;
    top: 50%;
    left: 0.75rem;
    transform: translateY(-50%);
}

.bloom-settings-search .bloom-input {
    padding-left: 2.25rem;
    color: var(--bloom-fg);
}

.bloom-settings-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    align-content: start;
    gap: 0.75rem;
    flex: 1;
    min-height: 0;
    margin-inline-end: -1.25rem;
    padding-block-end: 1.25rem;
    overflow: hidden auto;
    scrollbar-gutter: auto;
}

.bloom-settings-card {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    padding: 0.875rem;
    border: 1px solid var(--bloom-border-light);
    border-radius: 0.875rem;
    background: var(--bloom-card);
}

.bloom-settings-card-off .bloom-settings-card-icon,
.bloom-settings-card-off .bloom-settings-card-name {
    opacity: 0.6;
}

.bloom-settings-card-required {
    opacity: 0.4;
}

.bloom-settings-required-break {
    grid-column: 1 / -1;
    height: 1px;
    margin-block: 0.25rem;
    background: var(--bloom-border);
}

.bloom-settings-required-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    color: var(--bloom-fg-3);
}

.bloom-settings-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.bloom-settings-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 0.625rem;
    background: var(--bloom-hover);
}

.bloom-settings-card-icon .bloom-icon {
    width: 1.125rem;
    height: 1.125rem;
}

.bloom-settings-card-actions {
    display: flex;
    align-items: center;
    gap: 0.125rem;
}

.bloom-settings-card-actions .bloom-switch {
    margin-inline-start: 0.375rem;
}

.bloom-settings-card-name {
    font-weight: 600;
}

.bloom-settings-card-desc {
    display: -webkit-box;
    overflow: hidden;
    color: var(--bloom-fg-2);
    font-size: 0.8125rem;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
}

.bloom-settings-new-badge {
    margin-left: 0.375rem;
    padding: 0.0625rem 0.375rem;
    border-radius: 999px;
    background: var(--bloom-accent);
    color: #fff;
    font-size: 0.6875rem;
    font-weight: 600;
    vertical-align: 0.0625rem;
}

.bloom-settings-card-issue {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    color: #d97706;
    font-size: 0.75rem;
}

.bloom-settings-card-issue .bloom-icon {
    width: 0.875rem;
    height: 0.875rem;
}

.bloom-settings-card-footer,
.bloom-settings-popup-authors {
    margin-top: auto;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
}

.bloom-settings-empty {
    grid-column: 1 / -1;
    padding: 3rem 1rem;
    color: var(--bloom-fg-2);
    text-align: center;
}

.bloom-settings-popup-backdrop {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: #0000004d;
}

.bloom-settings-popup {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: min(32rem, 100%);
    max-height: 100%;
    padding: 1.25rem;
    border-radius: 1rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    overflow-y: auto;
    scrollbar-gutter: auto;
    animation: bloom-fade-in 0.15s ease-out;
}

.bloom-settings-popup-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.bloom-settings-popup-title {
    flex: 1;
}

.bloom-settings-popup-desc {
    color: var(--bloom-fg-2);
}

.bloom-settings-fields {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.bloom-settings-field {
    display: flex;
    gap: 0.5rem;
}

.bloom-settings-field-inline {
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
}

.bloom-settings-field-stacked {
    flex-direction: column;
}

.bloom-settings-field-label {
    font-weight: 500;
}

.bloom-settings-field-desc {
    color: var(--bloom-fg-2);
    font-size: 0.8125rem;
}

.bloom-settings-popup-footer {
    display: flex;
    justify-content: flex-end;
    padding-top: 0.5rem;
    border-top: 1px solid var(--bloom-border-light);
}

.bloom-settings-nav {
    display: flex;
    gap: 0.25rem;
    min-width: 0;
    margin-inline-start: 2rem;
    padding: 0.1875rem;
    overflow-x: auto;
    border-radius: 0.75rem;
    background: var(--bloom-surface-2);
}

.bloom-settings-nav-item {
    padding: 0.3125rem 0.875rem;
    border-radius: 0.5625rem;
    color: var(--bloom-fg-2);
    font-weight: 500;
    white-space: nowrap;
}

.bloom-settings-nav-item:hover {
    color: var(--bloom-fg);
}

.bloom-settings-nav-item[aria-selected="true"] {
    background: var(--bloom-surface);
    box-shadow: 0 1px 2px #0000001f;
    color: var(--bloom-fg);
}

.bloom-settings-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.375rem;
    min-height: 0;
}

.bloom-settings-section {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
    margin-inline-end: -1.25rem;
    overflow: hidden auto;
    scrollbar-gutter: auto;
}

.bloom-settings-section-block {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bloom-settings-section-header {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
}

.bloom-settings-section-row {
    display: flex;
    gap: 0.5rem;
}

.bloom-settings-section-error:empty {
    display: none;
}

.bloom-settings-section-error {
    color: var(--bloom-danger);
    font-size: 0.8125rem;
}

.bloom-settings-css {
    flex: 1;
    min-height: 14rem;
    scrollbar-gutter: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.8125rem;
    line-height: 1.5;
    resize: vertical;
    tab-size: 4;
}

.bloom-settings-css:disabled {
    opacity: 0.6;
}

.bloom-settings-themes {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bloom-settings-theme {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 0.75rem;
    border: 1px solid var(--bloom-border-light);
    border-radius: 0.75rem;
    background: var(--bloom-card);
}

.bloom-settings-theme-text {
    flex: 1;
    min-width: 0;
}
`;var tt=O("bloom-entry-"),um=4,Vr="--bloom-entry-x",Jr=1,js=4,Qs=8,dm=150,ct=y({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:Ie.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:Ie.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:Ie.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:t=>(t.append(U("Reset position",()=>{ct.store.entryPosition=Jr})),()=>t.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:t=>(t.append(...Vs().map(e=>s("div",{class:tt("menu-pick")},H(e.icon),s("span",{class:"bloom-truncate",text:e.name}),zt(Js(e),o=>{ct.store.menuPicks={...ct.store.menuPicks,[e.name]:o}},`List ${e.name} in the menu`)))),()=>t.replaceChildren())},entryPosition:{type:"custom",default:Jr},menuPicks:{type:"custom",default:{}}}),pe=new Map,Vt=null,go,Vs=()=>[...Z.values()].filter(t=>!t.hidden).toSorted((t,e)=>t.name.localeCompare(e.name)),Js=t=>ct.store.menuPicks[t.name]??Yr(t),zs=!1,Wr=[];function mm(t,e,o){let n=t.currentTarget,r=e.clientWidth-n.offsetWidth;if(t.button!==0||r<=0||!e.classList.contains(tt("hover")))return;let i=ct.store.entryPosition,a=i,d=!1,l=new AbortController;n.setPointerCapture(t.pointerId),n.addEventListener("pointermove",m=>{!d&&Math.abs(m.clientX-t.clientX)<um||(d=!0,o(),a=ot(i+(m.clientX-t.clientX)/r,0,Jr),e.style.setProperty(Vr,String(a)))},{signal:l.signal});let u=()=>{l.abort(),d&&(ct.store.entryPosition=a,e.style.removeProperty(Vr))};n.addEventListener("pointerup",u,{signal:l.signal}),n.addEventListener("lostpointercapture",u,{signal:l.signal})}function pm(t){let e=!1,o=s("button",{class:tt("button"),title:"Bloom++ settings",attrs:{type:"button","aria-label":"Bloom++ settings"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),e||Oe(),e=!1},pointerdown:r=>{e=!1,t!=="rail"&&mm(r,n,()=>{e=!0})}}},H("bloom"),t!=="rail"&&s("span",{class:tt("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${tt("wrap")} ${tt(t)}`,attrs:{"data-bloom":"entry"}},o);return n}function ho(){clearTimeout(go),Vt?.remove(),Vt=null}function Zs(){clearTimeout(go),go=setTimeout(ho,dm)}var $s=t=>t.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function fm(t,e){if(clearTimeout(go),Vt?.isConnected||!ct.store.showBloomMenu)return;let o=(l,u,m)=>s("div",{class:tt("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:p=>{p.button===0&&(p.preventDefault(),p.stopPropagation(),ho(),$s(e),m())}}},H(u),s("span",{class:"bloom-truncate",text:l})),n=Vs().filter(Js);Vt=s("div",{class:`bloom-root ${tt("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(go),pointerleave:Zs}},o("Plugins","bloom",()=>Pe("plugins")),o("Themes","spark",()=>Pe("themes")),o("Quick CSS","edit",()=>Pe("css")),n.length>0&&s("div",{class:tt("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>Pe("plugins",l.name)))),wt(Vt);let r=e.getBoundingClientRect(),{width:i,height:a}=Vt.getBoundingClientRect(),d=r.right+js;Vt.style.left=`${d+i>innerWidth?r.left-i-js:d}px`,Vt.style.top=`${ot(t.getBoundingClientRect().top,Qs,innerHeight-a-Qs)}px`}function gm(t){let e=s("div",{class:`bloom-root ${tt("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),ho(),$s(t),Oe()},pointerenter:()=>fm(e,t),pointerleave:Zs}},H("bloom"),s("span",{text:"Bloom++"}),ct.store.showBloomMenu&&s("span",{class:tt("menu-chevron")},H("chevron"))),o=t.querySelector('[role="menuitem"]');o?.parentElement?o.before(e):t.prepend(e)}function Ws(){ho();for(let t of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))t.remove();pe.clear()}function hm(){for(let t of document.querySelectorAll('[data-bloom="menu-entry"]'))t.remove()}function Xs(){let{showSidebarEntry:t,showSidebarEntryOnHover:e,showAccountMenuEntry:o}=ct.store,n=t||e?Ks():[],r=new Set(n.map(a=>a.anchor));for(let[a,d]of pe)a.isConnected&&r.has(a)||(d.remove(),pe.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...pe.values()].includes(a)||a.remove();for(let a of n){let d=pe.get(a.anchor);if(d?.isConnected||!jt(a.anchor))continue;let l=d??pm(a.kind);pe.set(a.anchor,l),a.insert(l)}for(let a of pe.values())a.classList.toggle(tt("hover"),!t);if(!o){hm();return}let i=vn();i&&!i.querySelector('[data-bloom="menu-entry"]')&&gm(i),i||ho()}function bm(t){fn.some(Hr)||(ct.store[Rr(t??"")?t:"showSidebarEntry"]=!0),Xs()}var _s=h({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:ct,styles:()=>`${Gs}[data-app-navigation-rail] [data-bloom=entry]{position:absolute;inset:auto;left:50%;bottom:100%;transform:translateX(-50%);width:max-content;margin:0;padding-block:0.25rem;pointer-events:none;z-index:5;display:flex;justify-content:center}[data-app-navigation-rail]>[data-bloom=entry]{bottom:2.75rem}[data-app-navigation-rail] [data-bloom=entry] .bloom-entry-button{pointer-events:auto}[data-app-navigation-rail]>[data-bloom=entry].bloom-entry-hover:not(:hover, :has(~ :hover)){display:none;transition:display 0s 0.2s allow-discrete}.${tt("hover")}{${Vr}:${ct.store.entryPosition}}`,start(){vs(),Ws(),Wr=[k(Xs),hs(),xt()],!zs&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",Oe),zs=!0)},stop(){for(let t of Wr)t();Wr=[],Ws(),Wt()},onSettingsChange:bm});var ym=["data-turn","data-message-author-role"],vm=/:(user|assistant)$/,Zr=`${c.messageUnit}, ${c.oldMessage}`,xn=t=>t==="user"||t==="assistant",nl=()=>!!document.querySelector(c.timelineScroll),rl=()=>!!vt(c.timelineScroll),$r=()=>v()??"",Sn=()=>nl()?vt(c.timelineScroll):document;function bo(){if(nl())return vt(c.timelineScroll);let t=document.querySelector(c.turn);for(let e=t?.parentElement;e;e=e.parentElement){let{overflowY:o}=getComputedStyle(e);if((o==="auto"||o==="scroll")&&e.scrollHeight>e.clientHeight)return e}return document.scrollingElement}var St=t=>{let e=t.getAttribute("data-chatgpt-search-unit-key")?.match(vm)?.[1];return xn(e)?e:t.matches(c.userBubble)?"user":t.matches(c.assistantReply)||t.matches(c.assistantMarkdown)?"assistant":null},il=t=>{let e=[...t.querySelectorAll(c.searchUnit)].filter(n=>St(n)&&!n.parentElement?.closest(c.searchUnit));return e.length?e:[...t.querySelectorAll(`${c.userBubble}, ${c.assistantReply}`)].filter(n=>St(n)&&!n.parentElement?.closest(`${c.userBubble}, ${c.assistantReply}`))},tl=t=>(t.getAttribute("data-chatgpt-search-message-ids")??t.getAttribute("data-message-id")??t.getAttribute("data-response-annotation-target"))?.split(/\s+/).filter(Boolean)??[];function fe(t){let e=tl(t);if(e.length)return e;let o=[...new Set([...t.querySelectorAll(Zr)].flatMap(tl))];if(o.length)return o;let n=t.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/,"");return n&&St(t)==="user"?[n]:[]}function yo(t=Sn()){if(!t)return[];let e=il(t);return e.length?e:[...t.querySelectorAll(Zr)].filter(o=>!o.parentElement?.closest(Zr))}function Am(t,e){for(let o=t.length-1;o>=0;o--){let n=e.find(r=>r.id===t[o]);if(n)return n.role}return null}function wm(t){for(let e of ym){let o=t.getAttribute(e)??t.querySelector(`[${e}]`)?.getAttribute(e);if(xn(o))return o}return t.querySelector(c.markdown)||t.querySelector(c.generatedImage)?"assistant":null}var xm=t=>!t.parentElement?.closest(c.turn);function Jt(){let t=It(v())?.chain??[];return[...Sn()?.querySelectorAll(c.turn)??[]].filter(xm).flatMap(o=>{let n=il(o),r=n.length?n.map(i=>({el:i,known:St(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=u=>!n.some(m=>m.contains(u))&&b(u.textContent??""),a=[...o.querySelectorAll(c.assistantMarkdown)].find(u=>i(u)&&!wn.test(b(u.textContent??""))),d=[...o.querySelectorAll(c.activityHeader)].findLast(i),l=a??d;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?fe(o):yo(o).flatMap(fe),a=n??wm(o)??Am(i,t)??(r%2?"assistant":"user"),d=o.closest(c.turn)??o,l=!o.closest(c.searchUnit)&&!!d.querySelector(c.turnBusy),u=a==="assistant"&&(o.matches(c.turnBusy)||!!o.querySelector(c.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:u}})}var Sm="[data-bloom], .sr-only",al=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,wn=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,el=new WeakMap;function Re(t){let o=(t.el.closest(c.turn)??t.el).textContent?.length??0,n=el.get(t.el);if(n?.length===o)return n.summary;let r=qm(t);return el.set(t.el,{length:o,summary:r}),r}function ol(t){let e=new Set,o=[];for(let n of t.querySelectorAll(c.assistantMarkdown)){if(n.closest(c.searchUnit))continue;let r=b(n.textContent??"");!r||wn.test(r)||al.test(r)||e.has(r)||(e.add(r),o.push(r))}return o}function qm(t){let e=t.el.querySelectorAll(c.generatedImage).length;if(t.role==="assistant"&&e)return e>1?`Image \xD7${e}`:"Image";let o=t.el.closest(c.turn);if(t.role==="assistant"&&o&&t.el.matches(c.assistantMarkdown)&&!t.el.closest(c.searchUnit)){let l=ol(o);if(l.length)return l.join(" \xB7 ")}let n=t.el.querySelector(t.role==="assistant"?`${c.markdown}, ${c.assistantMarkdown}`:".whitespace-pre-wrap")??t.el,i=[...n.querySelectorAll(Sm)].map(l=>b(l.textContent??"")).filter(Boolean).reduce((l,u)=>l.replace(u,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(b).filter(l=>l&&!al.test(l)&&!wn.test(l));if(a.length)return a.join(" ");if(t.role==="assistant"&&o){let l=ol(o);if(l.length)return l.join(" \xB7 ")}let d=i.split(`
`).map(b).filter(l=>wn.test(l));return d.length?d.at(-1)??"":t.role==="user"&&t.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function qn(t){return t.text?b(t.text):t.imageCount?t.imageCount>1?`Image \xD7${t.imageCount}`:"Image":t.hasFiles?"File":""}var Xr=t=>t.matches(c.timelineScroll)&&getComputedStyle(t).flexDirection==="column-reverse";var ii=new q("AppNetwork"),qt=Me(),En=new Map,sl=new Map,He=new Map,ll=new Map,ei=new Map,ge=new Map,cl=new Map,hl=new Set,vo=new Set,Em=800,ai=6e3,Tm=200,Mm=3,Cm=/\d{1,2}:\d{2}/,ul=new WeakMap,dl;var km=t=>t==="user"||t==="assistant";function Ao(t){let e=t.replace(/^local:/,"");return[...new Set([t,e,`local:${e}`])]}function bl(t){let e=Ao(t);for(let n of e){let r=En.get(n);if(r)return r}let o={id:e[0]??t,title:null,chain:[],times:new Map};for(let n of e)En.set(n,o);return o}function Tn(t){return Ao(t)[0]??t}function Mn(t){if(!t)return!1;let e=Tn(t);if(!hl.has(e))return!1;let o=ge.get(e);if(o==null||Date.now()-o<ai)return!1;if(vo.has(e))return!0;let n=He.get(e);return n==null||Date.now()-n<Em?!1:(vo.add(e),!0)}function Lm(){dl||(dl=Xo(()=>{let t=v();if(!t)return;let e=Tn(t);vo.has(e)&&Date.now()-(ge.get(e)??0)>=ai||Al(t)},Tm))}function Im(t){let e=cl.get(t);return e||(e=new Set,cl.set(t,e)),e}function Bm(t,e){let o=Tn(t.id);hl.add(o),ge.has(o)||ge.set(o,Date.now());let{length:n}=t.chain;n>(ll.get(o)??0)&&(ll.set(o,n),He.set(o,Date.now()),vo.delete(o)),e>(ei.get(o)??0)&&(ei.set(o,e),vo.has(o)||He.set(o,Date.now())),He.has(o)||He.set(o,Date.now())}function It(t){if(!t)return null;Lm(),Al(t);let e=Ao(t);return e.map(o=>En.get(o)).find(o=>o&&(o.chain.length||o.title))??En.get(e[0]??t)??null}function oi(t,e,o,n=null){return{id:t,role:e,createTime:n,text:b(o),hasFiles:!1,imageCount:0}}function ni(t,e){let o=t.chain.find(r=>r.id===e.id);if(o){e.text&&(o.text=e.text),e.createTime!=null&&(o.createTime=e.createTime);return}if(t.chain.find(r=>r.role===e.role&&r.text&&r.text===e.text)){!t.times.has(e.id)&&e.createTime!=null&&t.times.set(e.id,e.createTime);return}t.chain.push(e)}function yl(t){let e=t.chain.map(o=>`${o.id}	${o.role}	${o.text}`).join(`
`);sl.get(t.id)!==e&&(sl.set(t.id,e),qt.emit("conversation",t))}function ml(t){if(typeof t=="function")try{return b(String(t()??""))}catch(e){return ii.warn("Turn label failed",e),""}return typeof t=="string"?b(t):""}function pl(t){if(typeof t!="function")return"";try{let e=t();return typeof e=="string"?b(e):B(e)&&typeof e.response=="string"?b(e.response):""}catch(e){return ii.warn("Turn preview failed",e),""}}function vl(t){let e=Object.keys(t).find(o=>o.startsWith("__reactFiber$")||o.startsWith("__reactInternalInstance$"));return e?t[e]??null:null}function fl(t){if(!t)return null;let e=ul.get(t);if(e)return e;for(let o of t.querySelectorAll("span"))if(!(o.childElementCount||!Cm.test(o.textContent??"")))for(let n=vl(o),r=0;n&&r<Mm;n=n.return,r++){let i=B(n.memoizedProps)?n.memoizedProps.sentAtMs:null;if(typeof i=="number")return ul.set(t,i),i}return null}function Pm(t,e){for(let o of e.querySelectorAll(c.turn)){let n=o.getAttribute("data-turn-key")?.replace(/^.*turn:/,"");if(!n)continue;let r=fl(o.querySelector(c.userBubble)),i=fl([...o.querySelectorAll(c.assistantSentTime)].at(-1));r&&t.times.set(`turn:${n}`,r),i&&t.times.set(`${n}:assistant`,i);for(let a of o.querySelectorAll(c.searchUnit)){let d=St(a)==="user"?r:i;if(d)for(let l of fe(a))t.times.set(l,d)}if(i)for(let a of o.querySelectorAll(c.assistantReply))t.times.set(a.getAttribute("data-response-annotation-target"),i)}}function ri(t,e,o,n){if(!t||e>24)return;let r=(B(t.memoizedProps)?t.memoizedProps:null)??(B(t.pendingProps)?t.pendingProps:null);if(r){if(Array.isArray(r.items)&&B(r.items[0])&&typeof r.items[0].turnKey=="string"){let i=r.items.filter(B);i.length>o.length&&(o.length=0,o.push(...i))}if(Array.isArray(r.entries)&&B(r.entries[0])&&typeof(r.entries[0].historyEntityKey??r.entries[0].turnId)=="string"){let i=r.entries.filter(B);i.length>n.length&&(n.length=0,n.push(...i))}}ri(t.child??null,e+1,o,n),ri(t.sibling??null,e,o,n)}function Om(t,e){let o=typeof e.turnId=="string"?e.turnId:"",n=typeof e.turnKey=="string"?e.turnKey:"";return t.find(r=>{let i=typeof r.turnKey=="string"?r.turnKey:"";return!!i&&(o===i||n.endsWith(i)||n.includes(i))})??null}function gl(t,e){return Ao(t).some(o=>Ao(e).includes(o))}function si(t){let e=t.replace(/^history-content:/,"").replace(/^turn:/,"").replace(/:assistant$/,"");return e?[...new Set([t,e,`turn:${e}`,`${e}:assistant`,`local:${e}`])]:[]}function Rm(t){let e=new Set;for(let o of t.querySelectorAll("[data-turn-key], [data-response-annotation-target], [data-chatgpt-search-message-ids]"))for(let n of[o.getAttribute("data-turn-key"),o.getAttribute("data-response-annotation-target"),...(o.getAttribute("data-chatgpt-search-message-ids")??"").split(/\s+/)])if(n)for(let r of si(n))e.add(r);return e}function Hm(t){let e=new Set;for(let o of t.chain)for(let n of si(o.id))e.add(n);return e}function Dm(t){return t.getAttribute("data-response-annotation-conversation")??t.querySelector("[data-response-annotation-conversation]")?.getAttribute("data-response-annotation-conversation")??null}function Nm(){return[...document.querySelectorAll(`${c.conversationTarget}, ${c.timelineScroll}`)].filter(nt)}var _r=(t,e)=>e.length>t.length?e:t;function Al(t){let e=Nm();if(!e.length)return;let o,n=[],r=[];for(let S of e){let C=Dm(S);if(C&&!gl(t,C))continue;let I=[],$=[];try{ri(vl(S),0,I,$)}catch(qe){ii.warn("Fiber walk failed",qe);continue}let N=_r(I,$),mt=typeof N[0]?.conversationId=="string"?N[0].conversationId:"";if(mt&&!gl(t,mt))continue;let dr=_r(n,r);N.length>dr.length&&(o=S,n=I,r=$)}if(!o)return;let i=_r(n,r);if(!i.length)return;let a=typeof i[0]?.conversationId=="string"?i[0].conversationId:"",d=bl(t);d.title=fo(t)??fo(a||t)??d.title,Pm(d,o);let l=Tn(t);ge.has(l)||ge.set(l,Date.now());let u=i.filter(S=>ml(S.getLabel)||pl(S.getPreview)).length,m=Mn(t);!m&&u>(ei.get(l)??0)&&He.delete(l);let p=Rm(o),T=Hm(d),f=Im(l),x=Date.now()-(ge.get(l)??0)<ai;for(let S of i){let C="";typeof S.turnId=="string"?C=S.turnId:typeof S.turnKey=="string"&&(C=S.turnKey.replace(/^.*turn:/,""));let I=typeof S.historyEntityKey=="string"?S.historyEntityKey:C?`turn:${C}`:"",$=Om(n,S),N=ml($?.getLabel??S.getLabel),mt=pl($?.getPreview??S.getPreview);C&&!N&&!mt&&f.add(C);let dr=[I,C].some(Pu=>si(Pu).some(ba=>T.has(ba)||p.has(ba)));if(m&&!dr&&!(x&&C&&f.has(C)))continue;let qe=typeof S.timestampSeparatorAtMs=="number"?S.timestampSeparatorAtMs:null;I&&N&&(ni(d,oi(I,"user",N,qe)),qe&&d.times.set(I,qe)),C&&mt&&ni(d,oi(`${C}:assistant`,"assistant",mt,qe)),C&&(N||mt)&&f.delete(C)}Bm(d,u),yl(d)}function Um(t){if(km(t.role))return t.role;let e=typeof t.type=="string"?t.type:typeof t.itemType=="string"?t.itemType:"";return/user/i.test(e)?"user":/agent|assistant/i.test(e)?"assistant":null}function Fm(t){return typeof t.text=="string"?t.text:typeof t.content=="string"?t.content:B(t.content)&&typeof t.content.text=="string"?t.content.text:""}function ti(t,e){if(!t||!B(e))return;let o=typeof e.id=="string"?e.id:typeof e.itemId=="string"?e.itemId:"",n=Um(e),r=Fm(e);if(!o||!n)return;let i=bl(t);ni(i,oi(o,n,r)),yl(i)}function Km(t){let e=t.params?.thread,o=t.params?.threadId??(B(e)&&typeof e.id=="string"?e.id:void 0);t.params?.item&&ti(o,t.params.item);for(let n of t.params?.items??[])ti(o,n);if(B(e)&&Array.isArray(e.items))for(let n of e.items)ti(o,n)}lo.on("note",Km);var Ym=80,Gm=420;function li(t,e,o){return(t.x-o.x)*(e.y-o.y)-(e.x-o.x)*(t.y-o.y)}function jm(t,e,o,n){let r=li(t,e,o),i=li(t,o,n),a=li(t,n,e);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function Qm(t,e){let o=(e.left+e.right)/2-(t.left+t.right)/2,n=(e.top+e.bottom)/2-(t.top+t.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?e.right:e.left;return[{x:i,y:e.top},{x:i,y:e.bottom}]}let r=n<0?e.bottom:e.top;return[{x:e.left,y:r},{x:e.right,y:r}]}function wl(t,e){let o=ot(t.x,e.left,e.right),n=ot(t.y,e.top,e.bottom);return Math.hypot(t.x-o,t.y-n)}function Cn(t){let e=t.closeDelay??Ym,o=t.towardDelay??Gm,n=0,r=!1,i=null,a=null,d=()=>{document.removeEventListener("pointermove",f,!0)},l=()=>{n&&window.clearTimeout(n),n=0,d(),i=null,a=null},u=()=>{l(),r&&(r=!1,t.setHeld(!1))},m=()=>{r||(r=!0,t.setHeld(!0))},p=x=>{n&&window.clearTimeout(n),n=window.setTimeout(u,x)},T=x=>{let S=t.panel(),C=t.trigger();if(!S||!i)return!1;let I=S.getBoundingClientRect();if(I.width<=0&&I.height<=0)return!1;let $=C?.getBoundingClientRect(),[N,mt]=$&&($.width||$.height)?Qm($,I):[{x:I.left,y:I.top},{x:I.right,y:I.bottom}];return jm(x,i,N,mt)?!0:a!=null&&wl(x,I)<wl(a,I)-.25},f=x=>{let S={x:x.clientX,y:x.clientY};if(t.over(x.target)){l();return}T(S)?p(o):u(),a=S};return{enter(){l()},leave(x){if(t.over(x.relatedTarget)){l();return}i={x:x.clientX,y:x.clientY},a=i,m(),document.addEventListener("pointermove",f,!0),p(e)},dispose(){l(),r=!1}}}var xl=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-nav-root {
    position: fixed;
    z-index: var(--bloom-z-chrome);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    pointer-events: none;
    contain: layout style;
}

.bloom-nav-rail {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    max-height: 100%;
    padding: 0.5rem 0;
    overflow-y: auto;
    scrollbar-width: none;
}

.bloom-nav-tick {
    --bloom-nav-tick: color-mix(in srgb, var(--bloom-fg) 40%, transparent);

    width: 1.25rem;
    height: 0.5rem;
    flex: none;
    background: linear-gradient(var(--bloom-nav-tick), var(--bloom-nav-tick)) center / 100% 2px no-repeat;
    pointer-events: auto;
    transition: width 0.15s ease;
}

.bloom-nav-tick-assistant {
    width: 0.875rem;
}

.bloom-nav-tick-current {
    --bloom-nav-tick: color-mix(in srgb, var(--bloom-fg) 83%, transparent);

    width: 1.75rem;
    filter: drop-shadow(0 0 0.25rem color-mix(in srgb, var(--bloom-fg) 40%, transparent));
}

.bloom-nav-tick-streaming {
    background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--bloom-fg) 60%, transparent) 0 3px, transparent 3px 5px) center / 100% 2px no-repeat;
}

.bloom-nav-bridge {
    position: absolute;
    inset-block: 0;
    right: 100%;
    width: 0.5rem;
}

.bloom-nav-toc {
    position: absolute;
    top: 50%;
    right: calc(100% + 0.25rem);
    display: none;
    flex-direction: column;
    gap: 0.25rem;
    width: min(18rem, 70vw);
    max-height: 100%;
    overflow: auto;
    padding: 0.5rem;
    border: 1px solid var(--bloom-border);
    border-radius: 1rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    pointer-events: auto;
    transform: translateY(-50%);
}

.bloom-nav-root:is(:hover, .bloom-nav-open) .bloom-nav-toc {
    display: flex;
}

.bloom-nav-root:is(:hover, .bloom-nav-open) .bloom-nav-bridge {
    pointer-events: auto;
}

.bloom-nav-toc-head {
    padding: 0 0.5rem;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
}

.bloom-nav-toc-list {
    display: flex;
    flex-direction: column;
    overflow-y: auto;
}

.bloom-nav-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    padding: 0.375rem 0.5rem;
    border-radius: 0.5rem;
    font-size: 0.8125rem;
    text-align: start;
}

.bloom-nav-row:hover,
.bloom-nav-row[aria-current="true"] {
    background: var(--bloom-hover);
}

.bloom-nav-flash {
    outline: 2px solid var(--bloom-accent);
    outline-offset: 0.25rem;
    border-radius: 0.75rem;
}
`;var M=O("bloom-nav-"),In=80,Wm=1200,Vm=2,Sl=3e4,Jm=200,Zm=.9,$m=.28,Xm=24,De=8,_m=80,ci=80,Ll=`${c.rightPanel}, ${c.summaryPanel}`,tp={user:"\u2753",assistant:"\u{1F916}"},ep=["wheel","touchmove","pointerdown"],Hn=y({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),A=null,D=[],ut=-1,he=-1,Ne=null,be="",di=0,mi=[],qo=null,kn=null,Ln=new Set,Bt,wo,Pt,xo="",ht=[],Eo=null,Bn=new Set,Pn=new Map,Zt=!1,op=t=>Hn.store.showAssistant||t.role==="user",np=t=>t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||t.messageIds[0]||t.role;function rp(t){return{role:t.role,summary:Re(t),ids:t.messageIds,turn:t,streaming:t.streaming}}function Il(t,e){let o=t.entries.at(-1);if(o?.role==="assistant"&&e.role==="assistant"){t.entries[t.entries.length-1]={...e,ids:[...new Set([...o.ids,...e.ids])]};return}t.entries.push(e)}function ip(){let t=[];for(let e of Jt()){let o=rp(e),n=np(e),r=t.at(-1),i=!e.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Il(r,o):t.push({key:n,entries:[o]})}return t}function ap(){let t=[];for(let e of It($r()||v())?.chain??[]){let o={role:e.role,summary:qn(e),ids:[e.id],turn:null,streaming:!1},n=t.at(-1);e.role==="assistant"&&n?Il(n,o):t.push({key:e.id,entries:[o]})}return t}var Ue=t=>t.entries.flatMap(e=>e.ids);function On(t,e){let o=new Set(Ue(t));return Ue(e).some(n=>o.has(n))}var Ot=t=>b(t.entries.find(e=>e.role==="user")?.summary??""),ui=(t,e)=>t.filter(o=>Ot(o)===e).length,pi=t=>({...t,turn:null,streaming:!1});function sp(t,e){let o=new Set(e.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return t.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return pi(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?pi(r):r})}))}function ql(t,e){let o=e.entries.map((n,r)=>{let i=t.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of t.entries.slice(o.length))o.push(pi(n));return{key:t.key,entries:o}}function Bl(){let t=bo();if(!t)return!1;let e=t.clientHeight-t.scrollHeight;return t.scrollTop-e<=Math.abs(t.scrollTop)}function lp(t,e){let o=sp(t,e).filter(l=>e.some(u=>u.key===l.key)||!e.some(u=>On(u,l)));if(!e.length)return o;if(!o.length)return e;let n=e.findIndex(l=>o.some(u=>u.key===l.key));if(n<0)return Bl()?e.concat(o):o.concat(e);let r=e[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(e.slice(0,n),o.slice(i)),d=a.findIndex(l=>l.key===r);for(let l=n;l<e.length;l++){let u=e[l];if(!u)continue;let m=a.findIndex(p=>p.key===u.key);if(m>=0){let p=a[m];p&&(a[m]=ql(p,u)),d=m}else{let p=Ot(u),T=p?a.findIndex((x,S)=>S>d&&!Rn(x)&&Ot(x)===p):-1,[f]=T>=0?a.splice(T,1):[];a.splice(d+1,0,f?{...ql(f,u),key:u.key}:u),d++}}return a}function cp(t,e){let o=0,n=0,r=0;for(let i=1-t.length;i<e.length;i++){let a=0,d=0;for(let u=0;u<t.length;u++){let m=e[u+i],p=t[u];!m||!p||(On(p,m)?(a+=3,d++):Ot(p)&&Ot(p)===Ot(m)&&a++)}let l=Bl()?i<r:i>r;(a>o||a===o&&d>n||a===o&&d===n&&l)&&(o=a,n=d,r=i)}return{score:o,offset:r}}function up(t,e){let o=t.entries.map((n,r)=>{let i=e.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of e.entries.slice(o.length))o.push({...n,turn:null});return{key:t.key,entries:o}}function gi(t){return t.map(e=>({key:e.key,entries:e.entries.map(o=>({...o}))}))}function dp(t,e,o=!0){if(!e.length)return t;if(!t.length)return e;let{score:n,offset:r}=cp(t,e),i=gi(t);if(n>0)for(let l=0;l<i.length;l++){let u=e[l+r],m=i[l];if(!u||!m)continue;let p=Ot(m),T=!!p&&p===Ot(u)&&ui(t,p)===1&&ui(e,p)===1;(On(m,u)||T)&&(i[l]=up(m,u))}let a=[],d=[];for(let l=0;l<e.length;l++){let u=e[l];if(!u)continue;let m=Ot(u);!m||ui(i,m)>0||i.some(p=>On(p,u))||o&&(n>0&&l<r?a.push(u):d.push(u))}return a.concat(i,d)}var Rn=t=>t.entries.some(e=>e.turn?.el.isConnected);function mp(t,e,o){let n=t.findIndex(i=>Ue(i).includes(e));if(n>=0)return n+1;let r=t.find(Rn);return o&&r&&Ue(r).includes(o)?0:t.length}function pp(t){if(Eo){let{parent:e,user:o}=Eo;for(let n of t.slice(mp(t,e,o))){let r=Ue(n);if(!Rn(n)&&!(o&&r.includes(o)))for(let i of r)Bn.add(i)}}return t.filter(e=>Rn(e)||!Ue(e).some(o=>Bn.has(o)))}function Pl(){ht=[],Eo=null,Bn.clear()}function El(t){return t.reduce((e,o)=>e+o.entries.length,0)}function Tl(t,e){if(!t||!e.length)return;let o=Pn.get(t);(!o||El(e)>=El(o))&&Pn.set(t,gi(e))}function fp(){let t=$r();if(t!==xo){xo&&ht.length&&Tl(xo,ht),xo=t;let n=t?Pn.get(t):void 0;n?.length?(ht=gi(n),Eo=null,Bn.clear(),Zt=!0):(Pl(),Zt=!1)}let e=ip(),o=ap();return!e.length&&!o.length&&!rl()?(ht=[],[]):(Zt&&t&&!Mn(t)&&(Zt=!1),ht=pp(dp(lp(ht,e),o,!Zt)),t&&ht.length&&Tl(t,ht),!Zt&&t&&ht.length&&Mn(t)&&(Zt=!0),ht.flatMap(n=>n.entries).filter(op).filter(n=>n.ids.length||n.summary||n.streaming))}function gp(t){for(let o of t)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!lt().generating||t.some(o=>o.streaming))return;let e=t.at(-1);e&&(e.role==="assistant"||!Hn.store.showAssistant?e.streaming=!0:t.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function Ol(){let t=fp();return gp(t),t}function Rl(t){let e=t.getBoundingClientRect(),o=st()?.getBoundingClientRect().top,n=Math.min(e.bottom,o&&o>e.top?o:e.bottom);return{top:e.top,bottom:n}}function Hl(t){return((t.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?t:t.querySelector(".whitespace-pre-wrap")??t.querySelector(".markdown, .prose, [data-markdown-text-style]"))??t).getBoundingClientRect().top}function Ml(t){let e=D[t]?.turn?.el;return e?.isConnected?e:null}function hp(t){if(!D.length)return null;let e=t.scrollHeight-t.clientHeight,o=Xr(t),n=Math.min(t.scrollTop,0),r=o?-n:e-t.scrollTop,i=o?e+n:t.scrollTop,a=e<=De||r<=De,d=e>De&&i<=De,{top:l,bottom:u}=Rl(t),m=Ml(0),p=m?Hl(m):Number.NaN,T=!!m&&p>=l-De&&p<=l+48,f=Ml(D.length-1),x=f?.getBoundingClientRect().bottom??Number.NaN,S=!!f&&x<=u+De&&x>=u-_m;return a||S?"bottom":d||T?"top":null}function bp(t){let{top:e,bottom:o}=Rl(t),n=e+Math.max(o-e,0)*$m,r=[],i=-1;if(D.forEach((d,l)=>{let u=d.turn?.el;if(!u?.isConnected){r.push(Number.NaN);return}let m=Hl(u);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(D.findIndex(d=>d.turn),0);let a=r[ut];return Number.isFinite(a)?i===ut?ut:i>ut?i:a<=n+Xm?ut:i:i}function yp(t){let e=hp(t);return e==="bottom"?D.length-1:e==="top"?0:bp(t)}function Cl(t){Hn.store.jumpEffect==="border"&&(t.classList.add(M("flash")),setTimeout(()=>t.classList.remove(M("flash")),Wm))}function Dn(t){let e=D[t],o=bo();if(!e||!o)return;if(!e.turn&&!e.ids.length){he=t,So(),o.scrollTo({top:Xr(o)?0:o.scrollHeight});return}he=t,Ne=t?null:{chat:v(),first:e.ids[0],until:Date.now()+Sl},So();let n=e.turn?.el;if(n?.isConnected){let u=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:u<o.clientHeight*Vm?"smooth":"auto"}),Cl(n);return}let r=D.findIndex(u=>u.turn),i=r>=0&&t<r?-1:1,a=++di,d=Date.now()+Sl,l=()=>{let u=bo();if(a!==di||Date.now()>d||!u)return;D=Ol();let m=D.find(T=>T.ids.some(f=>e.ids.includes(f)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Cl(m),he=D.findIndex(T=>T.turn?.el===m),So();return}let p=u.scrollTop;u.scrollBy({top:i*u.clientHeight*Zm,behavior:"instant"}),u.scrollTop===p?setTimeout(l,Jm):requestAnimationFrame(l)};l()}function vp(t,e){return s("button",{class:M("row"),attrs:{type:"button","data-index":String(e),"data-message-id":t.ids[0]??""},on:{click:()=>Dn(e)}},s("span",{text:tp[t.role]}),s("span",{class:"bloom-truncate",text:yt(t.summary||"\u2026",In)}))}function Ap(t){let e=1/0;for(let o of document.querySelectorAll(Ll)){if(!nt(o))continue;let n=o.getBoundingClientRect();n.width<ci||n.height<ci||n.left<t.left+ci||n.left<e&&(e=n.left)}return Number.isFinite(e)?e:null}function kl(t){if(!A)return;let e=t.getBoundingClientRect(),o=st()?.getBoundingClientRect().top,r=Math.min(e.bottom,o&&o>e.top?o:e.bottom)-e.top,i=Math.min(e.right,Ap(e)??1/0);A.style.right=`${document.documentElement.clientWidth-i}px`,A.style.top=`${e.top}px`,A.style.height=r>1?`${r}px`:""}function wp(){let t=bo();if(D=Ol(),!D.length||!t){Pt?.dispose(),Pt=void 0,A?.remove(),A=null,be="";return}if(qo!==t){wo?.abort(),wo=new AbortController,t.addEventListener("scroll",Ft(So),{passive:!0,signal:wo.signal});for(let n of ep)t.addEventListener(n,Nl,{passive:!0,signal:wo.signal});qo=t,Bt?.disconnect(),Bt=new ResizeObserver(()=>{t.isConnected&&kl(t)}),Bt.observe(t),kn=null,Ln=new Set}let e=st();if(e&&e!==kn&&Bt&&(Bt.observe(e),kn=e),Bt)for(let n of document.querySelectorAll(Ll))Ln.has(n)||(Bt.observe(n),Ln.add(n));Ep(),kl(t);let o=JSON.stringify(D.map(n=>[n.role,n.ids]));o!==be?(be=o,he=-1,Sp(),Ne&&Date.now()<Ne.until&&Ne.chat===v()&&D[0]?.ids[0]!==Ne.first&&Dn(0)):xp(),So()}function So(){if(!A||!qo)return;ut=he>=0?he:yp(qo),A.querySelectorAll(`.${M("tick")}`).forEach((e,o)=>e.classList.toggle(M("tick-current"),o===ut)),A.querySelectorAll(`.${M("row")}`).forEach(e=>e.setAttribute("aria-current",String(Number(e.dataset.index)===ut)));let t=A.querySelector(`.${M("toc-head")}`);t&&(t.textContent=`${ut+1} / ${D.length}`)}function xp(){A?.querySelectorAll(`.${M("tick")}`).forEach((t,e)=>{let o=D[e],n=yt(o.summary,In);t.title!==n&&(t.title=n),t.classList.toggle(M("tick-streaming"),o.streaming)}),A?.querySelectorAll(`.${M("row")}`).forEach(t=>{let e=t.lastElementChild,o=yt(D[Number(t.dataset.index)].summary||"\u2026",In);e&&e.textContent!==o&&(e.textContent=o)})}function Sp(){A?.querySelector(`.${M("rail")}`)?.replaceChildren(...D.map((e,o)=>s("button",{class:Vo(M("tick"),M(`tick-${e.role}`),e.streaming&&M("tick-streaming"),o===ut&&M("tick-current")),title:yt(e.summary,In),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":e.ids[0]??""},on:{click:()=>Dn(o)}}))),A?.querySelector(`.${M("toc-list")}`)?.replaceChildren(...D.map(vp))}var Et=Ft(wp);function fi(t){if(t===A)return;let e=t.__bloomNavStop;if(e&&e!==hi)try{e()}catch{}t.isConnected&&t!==A&&t.remove()}function Dl(){let t=[...document.querySelectorAll('[data-bloom="navigator"]')];if(A&&!A.isConnected&&(A=null),A&&t.includes(A)){for(let e of t)fi(e);return}A=t[0]??null;for(let e of t.slice(1))fi(e)}function qp(){Pt?.dispose(),Pt=Cn({over:t=>t instanceof Node&&!!A?.contains(t),trigger:()=>A?.querySelector(`.${M("rail")}`),panel:()=>A?.querySelector(`.${M("toc")}`),setHeld:t=>A?.classList.toggle(M("open"),t)})}function Ep(){Dl(),A&&!A.querySelector(`.${M("rail")}`)&&(A.remove(),A=null,be=""),A||(A=s("div",{class:`bloom-root ${M("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>Pt?.enter(),pointerleave:t=>Pt?.leave(t)}},s("div",{class:M("rail")}),s("div",{class:M("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:M("toc")},s("div",{class:M("toc-head")}),s("div",{class:M("toc-list")}))),be=""),Pt||qp(),A.isConnected||document.body.append(A),A.querySelector(`.${M("tick")}`)||(be=""),A.__bloomNavStop=hi}function Nl(){he=-1,Ne=null,di++}function hi(){for(let t of mi)t();mi=[],wo?.abort(),Bt?.disconnect(),Bt=void 0,qo=null,kn=null,Ln=new Set,removeEventListener("keydown",Ul,!0),removeEventListener("resize",Et),Pt?.dispose(),Pt=void 0,A&&delete A.__bloomNavStop,A?.remove(),A=null,be="",Pl(),Pn.clear(),xo="",Zt=!1;for(let t of document.querySelectorAll('[data-bloom="navigator"]'))fi(t)}var Tp=t=>!!t&&(t.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!t.closest("[contenteditable='true']"));function Ul(t){if(!A||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||Tp(document.activeElement)||vt("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:ut-1,ArrowDown:ut+1,Home:0,End:D.length-1}[t.key];if(o==null){Nl();return}o<0||o>=D.length||(t.preventDefault(),t.stopPropagation(),Dn(o))}var Fl=h({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:Hn,styles:xl,start(){Dl(),mi=[k(t=>W(t)&&Et()),At(Et),qt.on("conversation",Et),qt.on("generate-start",({parentId:t,userId:e})=>{t&&(Eo={parent:t,user:e},Et())}),J.on("rise",Et),J.on("fall",Et)],addEventListener("keydown",Ul,!0),addEventListener("resize",Et,{passive:!0}),Et()},stop:hi,onSettingsChange:Et});var Kl=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-quotes-hit {
    background: color-mix(in srgb, var(--bloom-fg) 16%, transparent);
    border-radius: 0.25rem;
}

button.bloom-quotes-back {
    position: fixed;
    z-index: var(--bloom-z-chrome);
    padding: 0.15rem 0.45rem;
    border: 0;
    border-radius: 999px;
    background: var(--bloom-card, var(--main-surface-primary, #fff));
    color: var(--bloom-fg);
    font: inherit;
    font-size: 0.75rem;
    box-shadow: 0 1px 4px color-mix(in srgb, var(--bloom-fg) 25%, transparent);
    cursor: pointer;
}

.bloom-quotes-chip {
    position: fixed;
    z-index: var(--bloom-z-chrome);
    display: flex;
    gap: 0.5rem;
    align-items: center;
    max-width: 40rem;
    padding: 0.35rem 0.45rem 0.35rem 0.7rem;
    border: 1px solid color-mix(in srgb, var(--bloom-fg) 16%, transparent);
    border-radius: 0.75rem;
    background: var(--bloom-card, var(--main-surface-primary, #fff));
    color: var(--bloom-fg-2);
    box-shadow: 0 4px 16px color-mix(in srgb, #000 12%, transparent);
    cursor: pointer;
}

.bloom-quotes-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

button.bloom-quotes-x {
    flex: none;
    width: 1.5rem;
    height: 1.5rem;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--bloom-fg);
    font: inherit;
    cursor: pointer;
}
`;var _=O("bloom-quotes-"),Ei="BloomBetterQuotes",Cp=40,Ql=8,kp=1800,Ai=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,Yl=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,ye=y({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),bi,yi,Fe,vi=!1,wi=0,Nn=null,Un=null,Rt=null;function Ti(){return v()??"draft"}function Kn(){try{let t=JSON.parse(sessionStorage.getItem(Ei)??"[]");return Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string"&&typeof e.text=="string"&&!!e.text):[]}catch{return[]}}function Mi(t){try{sessionStorage.setItem(Ei,JSON.stringify(t.slice(-Cp)))}catch{}}function To(t){return Kn().find(e=>e.id===t)?.text??""}function Lp(t,e){let o=Kn().filter(n=>n.id!==t);o.push({id:t,text:e}),Mi(o)}function xi(t=Ti()){Mi(Kn().filter(e=>e.id!==t)),Fn()}function Ip(t){let e=To("draft");if(!e||To(t))return;let o=Kn().filter(n=>n.id!=="draft");o.push({id:t,text:e}),Mi(o)}function Si(t){return`${t.getAttribute("aria-label")??""} ${t.getAttribute("title")??""}`}function Bp(t){let e=Si(t);return Yl.test(e)&&!/quote|引用/.test(e)?!1:/quote|引用/.test(e)&&Ai.test(e)?!0:Ai.test(e)&&!Yl.test(e)}function zl(t){let e=t.cloneNode(!0),o=[...e.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of e.querySelectorAll("*"))!r.children.length&&n.has(b(r.textContent??""))&&r.remove();return b(e.textContent??"")}function Pp(t){let e=st(),o=t.parentElement,n=0;for(;o&&o!==e&&n<5;){if(n++,o.matches(c.composerInput)||o.querySelector(c.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=zl(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function Yn(){let t=st();if(!t)return null;for(let e of t.querySelectorAll("button, [role='button']")){if(e.closest("[data-bloom]")||!Bp(e))continue;let o=Pp(e),n=o?zl(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:e}}return null}function Op(t){let e=t.closest(c.searchUnit)??t.closest(c.oldMessage);return e&&(St(e)??e.getAttribute("data-message-author-role"))==="user"?e:null}function Ci(t){return b(t).slice(0,48)}function Rp(t,e){let o=Ci(t);if(o.length<Ql)return null;let n=null;for(let r of yo()){if(e&&(r===e||e.contains(r)||r.contains(e)))continue;let i=b(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function Hp(t,e){let o=Ci(e),n=t;for(let r of t.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&b(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${_("hit")}`)?.classList.remove(_("hit")),n.classList.add(_("hit")),window.clearTimeout(wi),wi=window.setTimeout(()=>n.classList.remove(_("hit")),kp)}function Gl(t){let e=t.closest(c.timelineScroll)??document.scrollingElement;if(!(e instanceof HTMLElement)&&e!==document.scrollingElement)return;let o=t.getBoundingClientRect();if(o.height<1||!e)return;let n=e.getBoundingClientRect(),r=st()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||e.scrollTo({top:e.scrollTop+a,behavior:"smooth"})}function ki(){if(!Rt||!Nn?.isConnected)return;let t=Nn.getBoundingClientRect();t.width<1||(Rt.style.top=`${Math.max(8,t.top+8)}px`,Rt.style.left=`${Math.max(8,t.right-Rt.offsetWidth-8)}px`)}function Dp(t,e,o){Nn=t,Un=e,Rt??=s("button",{class:`bloom-root ${_("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),Rt.isConnected||document.body.append(Rt),Hp(t,o),ki()}function jl(){Rt?.remove(),Rt=null,Nn=null,Un=null,document.querySelector(`.${_("hit")}`)?.classList.remove(_("hit"))}function Wl(){return document.querySelector('[data-bloom="quote-chip"]')}function Fn(){Wl()?.remove()}function Np(t){let o=st()?.getBoundingClientRect();!o||o.width<8||(t.style.width=`${Math.max(120,o.width-24)}px`,t.style.left=`${o.left+12}px`,t.style.top=`${Math.max(8,o.top-t.offsetHeight-8)}px`)}function Up(t){let e=Wl();e||(e=s("div",{class:`bloom-root ${_("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:_("text")}),s("button",{class:_("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(e));let o=e.querySelector(`.${_("text")}`),n=b(t);o&&o.textContent!==n&&(o.textContent=n),e.dataset.text=t,Np(e)}function qi(){if(!vi){vi=!0;try{let t=Ti(),e=Yn();ye.store.persistAcrossChats&&e&&To(t)!==e.text&&Lp(t,e.text);let o=ye.store.persistAcrossChats?To(t):"";!o||e&&b(e.text)===b(o)?Fn():Up(o),ki()}finally{vi=!1}}}function Fp(t){let e=t.closest('[data-bloom="quote-chip"]');if(e instanceof HTMLElement&&!t.closest(`.${_("x")}`)){let i=e.dataset.text??e.querySelector(`.${_("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:e}:null}let o=t.closest("blockquote");if(o instanceof HTMLElement&&!t.closest("a, button")){let i=Op(o),a=b(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=st();if(!n||!n.contains(t)||so(t)||t.closest("button, [role='button']"))return null;let r=Yn();return!r||!r.row.contains(t)?null:{text:r.text,skip:null,origin:r.row}}function Kp(t){let{target:e}=t;if(!(e instanceof Element))return;if(e.closest('[data-bloom="quote-back"]')){t.preventDefault(),t.stopPropagation(),Un?.isConnected&&Gl(Un);return}if(e.closest(`.${_("x")}`)){t.preventDefault(),t.stopPropagation(),xi();return}let o=Yn();if(o&&(e===o.dismiss||o.dismiss.contains(e))){xi();return}if(Yp(e)&&Vl(),!ye.store.jumpToPassage)return;let n=Fp(e);if(!n)return;let r=Rp(n.text,n.skip);r&&(t.preventDefault(),t.stopPropagation(),Dp(r,n.origin,n.text),Gl(r))}function Yp(t){let e=t.closest("button, [role='button']");return!(e instanceof HTMLElement)||e.closest("[data-bloom]")||!st()?.contains(e)?!1:/send|submit|发送|提交/i.test(Si(e))&&!Ai.test(Si(e))}function Gp(t){return!(t instanceof KeyboardEvent)||t.key!=="Enter"||t.shiftKey||t.isComposing?!1:so(t.target)}function Vl(){if(!ye.store.persistAcrossChats)return;let t=Ti(),e=To(t);if(e){if(!Yn()){let o=V(),n=Ci(e);n.length>=Ql&&!b(o).includes(n)&&Lt(`> ${e}

${o}`.trim())}xi(t)}}function jp(t){Gp(t)&&Vl()}function Qp(t){!t.prevId&&t.id&&Ip(t.id),qi()}var Jl=h({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:ye,styles:Kl,onSettingsChange(t){t==="jumpToPassage"&&!ye.store.jumpToPassage&&jl(),t==="persistAcrossChats"&&!ye.store.persistAcrossChats&&(sessionStorage.removeItem(Ei),Fn()),qi()},start(){Fe=new AbortController,document.addEventListener("pointerdown",Kp,{capture:!0,signal:Fe.signal}),document.addEventListener("keydown",jp,{capture:!0,signal:Fe.signal}),addEventListener("scroll",ki,{capture:!0,passive:!0,signal:Fe.signal}),yi=At(Qp),bi=k(t=>W(t)&&qi())},stop(){Fe?.abort(),Fe=void 0,yi?.(),yi=void 0,bi?.(),bi=void 0,window.clearTimeout(wi),jl(),Fn()}});var $t="data-bloom-invite",zp=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,Zl=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',Wp={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${c.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${$t}]`,`div:has(> [${$t}]:only-child)`]},$l=y({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),Gn,Li=!1;function Vp(t){if(W(t))for(let e of document.querySelectorAll(`${Zl}, [${$t}]`))!e.matches(Zl)||!zp.test(b(e.textContent??""))?e.removeAttribute($t):e.hasAttribute($t)||e.setAttribute($t,"")}var Xl=h({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:$l,styles:()=>Ut(Object.entries(Wp).flatMap(([t,e])=>$l.store[t]?e:[])),start(){Li=!0,Qt().then(()=>{Li&&!Gn&&(Gn=k(Vp))})},stop(){Li=!1,Gn?.(),Gn=void 0;for(let t of document.querySelectorAll(`[${$t}]`))t.removeAttribute($t)}});var Ke=`form:has(:is(${c.composerInput})), ${c.oldComposerForm}`,jn='[class*="ComposerLayoutBody"]',Bi='[class*="ComposerLayoutRoot"]',Jp='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',Zp=`:is(${Ke}) ${jn}, :is(${Ke}):not(:has(${jn})) ${Bi}, :is(${Ke}):not(:has(${jn})):not(:has(${Bi})) :is(${Jp})`,$p='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',Xp='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',_p="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))",tf="var(--color-background-composer-surface, var(--composer-background-color, var(--color-bg-primary, Canvas)))",ef="composer-fill",_l=y({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function of(){let{opacity:t,blur:e}=_l.store;if(t>=100)return"";{let i=`color-mix(in srgb, ${tf} ${t}%, transparent)`;return`[class*="ComposerLayoutRoot"], [data-composer-layout], [data-chatgpt-composer]{--composer-layout-surface-background:${i}!important;--composer-background-color:${i}!important;--composer-layout-surface-backdrop-filter:blur(${e}px)!important}`}let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${_p} ${t}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${e}px)!important;-webkit-backdrop-filter:blur(${e}px)!important`;return`:is(${$p}), :is(${Ke}){${o}}:is(${Xp}){display:none!important}${Zp}{${n}}:is(${Ke}):has(${jn}) ${Bi}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${Ke}) :is(${c.composerInput}){background-color:transparent!important}`}function Ii(){for(let t of document.querySelectorAll(`[data-bloom="${ef}"]`))t.remove()}var tc=h({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:_l,styles:of,start(){Ii()},stop(){Ii()},onSettingsChange(){Ii()}});var nf=1200,rf=8e3,af=150,sf=20,ec=6,Ri="continue where you left",lf=/message delivery timed out|please try again/i,oc=/waiting for the complete answer/i,nc=y({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:Ri,placeholder:Ri}}),Pi=[],zn=0,Mo=!1,Co=0,Ge="",Qn="",Hi=0,je=!1,ko=!1,Wn=!0,Ye="",Di=0,Vn=!1,cf=()=>nc.store.prompt.trim()||Ri;function rc(){return(vt(c.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function ic(){let t=rc();return!t||oc.test(t)||!lf.test(t)?"":t}function uf(){let t=rc();return t&&oc.test(t)?t:""}function df(){let t=Sn()?.querySelectorAll(c.turn),e=t?.[t.length-1];return`${e?.getAttribute("data-turn-key")??""}:${e?.textContent?.length??0}`}function ac(t,e,o){if(o===zn){if(lt().generating||V()!==t||e>=sf){je=!1,lt().generating||(Ge="");return}as(),setTimeout(()=>ac(t,e+1,o),af)}}function mf(t){let e=zn;if(lt().generating||V()&&V()!==t){je=!1,Ge="";return}Lt(t),Vn=!0,gr(()=>{e===zn&&ac(t,0,e)})}function sc(t){return t===Ge||Co>=ec||lt().generating||V()?!1:(Ge=t,Co+=1,je=!0,mf(cf()),!0)}function pf(){if(Mo||je||ko)return;let t=Date.now(),e=ic();if(e){if(Ye="",e!==Qn){Qn=e,Hi=t;return}if(t-Hi<nf)return;sc(`${v()??""}:${e}`);return}if(Qn="",!uf()){Wn=!0,Ye="";return}if(!Wn||!lt().generating||V())return;let n=`${v()??""}:${df()}`;if(n!==Ye){Ye=n,Di=t;return}if(t-Di<rf||Co>=ec)return;let r=Er();r&&(ko=!0,r.click())}function Oi(){zn+=1,Mo=!1,Co=0,Ge="",Qn="",Hi=0,je=!1,ko=!1,Wn=!0,Ye="",Di=0,Vn=!1}var lc=h({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:nc,start(){Oi(),Pi=[J.on("rise",()=>{Mo=!1,Ge="",je=!1,Vn&&(Vn=!1,Wn=!1,Ye="")}),J.on("fall",({outcome:t})=>{if(ko){ko=!1,t==="left"?Mo=!0:sc(`${v()??""}:stall`);return}(t==="stopped"||t==="left")&&(Mo=!0),t==="done"&&!ic()&&(Co=0)}),J.on("context",({migrated:t})=>{t||Oi()}),J.on("tick",pf)]},stop(){for(let t of Pi)t();Pi=[],Oi()}});var Ht=O("bloom-csi-"),ff=256,gf=160,Jn=1,cc=4,hf=.1,bf=.0015,yf=250;function vf(t){return new Promise((e,o)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(t)})}function Af(t){return new Promise((e,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=t})}function wf(t,e){let o=Math.max(1/t.naturalWidth,1/t.naturalHeight)*e.zoom,n=1/(2*t.naturalWidth*o),r=1/(2*t.naturalHeight*o);return{zoom:e.zoom,x:ot(e.x,n,1-n),y:ot(e.y,r,1-r)}}function uc(t,e,o){let n=t.width,r=t.getContext("2d");if(!r)return;let i=Math.max(n/e.naturalWidth,n/e.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(e,n/2-o.x*e.naturalWidth*i,n/2-o.y*e.naturalHeight*i,e.naturalWidth*i,e.naturalHeight*i)}function xf(t,e){let o=s("canvas");return o.width=o.height=ff,uc(o,t,e),o.toDataURL("image/png")}function dc(t){let e=null,o={x:z.store.cropX,y:z.store.cropY,zoom:z.store.cropZoom},n,r=s("canvas",{class:Ht("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=gf*devicePixelRatio;let i=s("div",{class:`bloom-muted ${Ht("status")}`}),a=s("div",{class:Ht("zoom")}),d=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(f,x=!0){e&&(o=wf(e,f),uc(r,e,o),x&&(clearTimeout(n),n=setTimeout(()=>{e&&(z.store.cropX=o.x,z.store.cropY=o.y,z.store.cropZoom=o.zoom,z.store.avatarUrl=xf(e,o))},yf)))}function u(){a.replaceChildren(pn(o.zoom,Jn,cc,hf,"\xD7",f=>l({...o,zoom:f})))}async function m(f,x){i.textContent="";try{e=await Af(f),x&&(z.store.avatarSource=f,o={x:.5,y:.5,zoom:Jn}),t.classList.add(Ht("has-image")),u(),l(o,x)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let p=f=>{f?.type.startsWith("image/")&&vf(f).then(x=>m(x,!0))};d.addEventListener("change",()=>p(d.files?.[0])),r.addEventListener("wheel",f=>{e&&(f.preventDefault(),l({...o,zoom:ot(o.zoom*(1-f.deltaY*bf),Jn,cc)}),u())},{passive:!1}),r.addEventListener("pointerdown",f=>{if(!e)return;r.setPointerCapture(f.pointerId);let x={...o},S=r.getBoundingClientRect(),C=I=>{if(!e)return;let $=Math.max(S.width/e.naturalWidth,S.height/e.naturalHeight)*o.zoom;l({...o,x:x.x-(I.clientX-f.clientX)/(e.naturalWidth*$),y:x.y-(I.clientY-f.clientY)/(e.naturalHeight*$)})};r.addEventListener("pointermove",C),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",C),{once:!0})});let T=s("div",{class:Ht("cropper"),attrs:{tabindex:"0"},on:{paste:f=>p([...f.clipboardData?.files??[]].find(x=>x.type.startsWith("image/"))),dragover:f=>f.preventDefault(),drop:f=>{f.preventDefault(),p(f.dataTransfer?.files[0])}}},s("div",{class:Ht("stage")},r),s("div",{class:Ht("controls")},mo("",f=>f.trim()&&void m(f.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:Ht("buttons")},U("Choose file",()=>d.click()),U("Reset crop",()=>{l({x:.5,y:.5,zoom:Jn}),u()}),U("Clear",()=>{e=null,t.classList.remove(Ht("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),z.store.avatarUrl="",z.store.avatarSource=""},"danger")),a,i,d));return t.append(T),z.store.avatarSource&&m(z.store.avatarSource,!1),()=>{clearTimeout(n),t.replaceChildren()}}var mc=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

[data-bloom-csi-avatar] {
    border-radius: 50% !important;
    background: var(--bloom-csi-url) center / cover no-repeat !important;
    color: transparent !important;
}

img[data-bloom-csi-avatar] {
    object-position: -99999px 0 !important;
}

[data-bloom-csi-avatar] > * {
    visibility: hidden !important;
}

[data-bloom-csi-sized] {
    flex: none !important;
    width: var(--bloom-csi-size) !important;
    min-width: var(--bloom-csi-size) !important;
    height: var(--bloom-csi-size) !important;
}

.bloom-csi-cropper {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    outline: none;
}

.bloom-csi-stage {
    flex: none;
    width: 10rem;
    height: 10rem;
    overflow: hidden;
    border: 1px dashed var(--bloom-border);
    border-radius: 50%;
    background: var(--bloom-hover);
}

.bloom-csi-canvas {
    display: block;
    width: 100%;
    height: 100%;
    cursor: grab;
    touch-action: none;
}

.bloom-csi-canvas:active {
    cursor: grabbing;
}

.bloom-csi-controls {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 12rem;
}

.bloom-csi-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
}

.bloom-csi-status {
    font-size: 0.75rem;
}
`;var Lo="data-bloom-csi-avatar",Ni="data-bloom-csi-sized",hc="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",qf=32,z=y({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:t=>dc(t)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),pc=[];function bc(t){t.removeAttribute(Lo),t.removeAttribute(Ni)}function fc(t){return(z.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${t}]`)])}function gc(t=[]){if(!W(t))return;let e=z.store.displayName.trim()||null,o=!!z.store.avatarUrl,n=new Set(e?fc("name"):[]);for(let i of document.querySelectorAll(hc))n.has(i)||re(i,null);for(let i of n)re(i,e);let r=new Set(o?fc("avatar"):[]);for(let i of document.querySelectorAll(`[${Lo}]`))r.has(i)||bc(i);for(let i of r)i.hasAttribute(Lo)||i.setAttribute(Lo,""),i.toggleAttribute(Ni,!i.closest('[role="menu"]'))}function Ef(){let t=z.store.avatarUrl;return t?`:root{--bloom-csi-url:url("${t.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${z.store.avatarSize}px}:is(${c.rail}, ${c.oldRail}) [${Ni}]{--bloom-csi-size:${qf}px}`:""}var yc=h({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:z,styles:()=>`${Ef()}
${mc}`,start(){pc=[xt(),k(gc)]},stop(){for(let t of pc)t();for(let t of document.querySelectorAll(`[${Lo}]`))bc(t);for(let t of document.querySelectorAll(hc))re(t,null)},onSettingsChange(){gc()}});var Qe=O("bloom-greeting-"),vc=30,Ac=100;function wc(t){let e=-1,o=s("textarea",{class:`bloom-input ${Qe("input")}`,attrs:{maxlength:String(Ac),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=U("Add",i),r=s("div",{class:Qe("list")});function i(){let l=o.value.trim().slice(0,Ac);if(!l)return;let u=[...L.store.greetings];e>=0?u[e]=l:u.length<vc&&u.push(l),L.store.greetings=u,e=-1,o.value="",a()}function a(){let{greetings:l}=L.store;n.textContent=e>=0?"Save":"Add",n.disabled=e<0&&l.length>=vc,r.replaceChildren(...l.length?l.map((u,m)=>s("div",{class:Qe("row",m===e?"row-editing":"row-idle")},s("div",{class:Qe("text"),text:u}),Q("edit","Edit",()=>{e=m,o.value=u,o.focus(),a()}),Q("trash","Delete",()=>{L.store.greetings=l.filter((p,T)=>T!==m),e===m&&(e=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),t.append(s("div",{class:Qe("editor")},r,s("div",{class:Qe("form")},o,n))),a();let d=Te((l,u)=>l==="GreetingCustomizer"&&u==="greetings"&&a());return()=>{d(),t.replaceChildren()}}var xc=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-greeting-editor {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bloom-greeting-list {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.bloom-greeting-row {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 0.25rem 0.25rem 0.25rem 0.625rem;
    border-radius: 0.5rem;
    background: var(--bloom-hover);
}

.bloom-greeting-row-editing {
    outline: 1px solid var(--bloom-accent);
}

.bloom-greeting-text {
    flex: 1;
    padding-block: 0.25rem;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}

.bloom-greeting-form {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
}

.bloom-greeting-input {
    flex: 1;
    resize: vertical;
}

[data-bloom-placeholder] {
    position: relative;
}

[data-bloom-placeholder]::before {
    position: absolute;
    top: 0;
    left: 0;
    max-width: 100%;
    overflow: hidden;
    color: var(--bloom-fg-3);
    content: attr(data-bloom-placeholder);
    pointer-events: none;
    text-overflow: ellipsis;
    white-space: nowrap;
}

[data-bloom-placeholder] [data-placeholder]::before {
    content: none !important;
}
`;var $n="data-bloom-greeting",Mf=1e3,Cf=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],L=y({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:t=>wc(t)},greetings:{type:"custom",default:Cf},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),Zn,Sc=[],Ui,Oo=()=>Ce()&&!ie(),kf=t=>t.replaceAll(/\s*\n\s*/g," ").trim(),Ec=()=>L.store.greetings.filter(t=>typeof t=="string"&&t.trim());function Ro(){let t=Ec();if(t.length)if(L.store.order==="random"&&t.length>1){let e=L.store.lastRandom;for(;e===L.store.lastRandom;)e=Math.floor(Math.random()*t.length);L.store.lastRandom=e,L.store.index=e}else L.store.index=(L.store.index+1)%t.length}function Lf(){return Oo()&&at()?vt(c.homeHeading):null}function Io(){for(let t of document.querySelectorAll(`[${$n}]`))t.removeAttribute($n),re(t,null)}function Bo(){for(let t of document.querySelectorAll("[data-bloom-placeholder]"))t.removeAttribute("data-bloom-placeholder")}function qc(t){let e=at(),o=kf(t);if(!e||!o||V(e)){Bo();return}e.getAttribute("data-bloom-placeholder")!==o&&e.setAttribute("data-bloom-placeholder",o)}function Po(){let t=Ec(),e=cs(),o=Oo();if(!t.length||!e&&!o){Io(),Bo();return}if(e){Io(),qc(t[0]??"");return}let n=Lf();n?((L.store.index<0||L.store.index>=t.length)&&Ro(),n.setAttribute($n,""),re(n,t[Math.max(0,L.store.index)%t.length]??"")):Io(),L.store.heroOnlyOutsideProject?Bo():qc(t[Math.max(0,L.store.index)%t.length]??"")}function Fi(){clearInterval(Zn),Zn=void 0,L.store.mode==="interval"&&Oo()&&(Zn=setInterval(()=>{Ro(),Po()},L.store.intervalSec*Mf))}function If(t){L.store.mode!=="manual"||!(t.target instanceof Element)||!t.target.closest(`[${$n}]`)||getSelection()?.toString()||(Ro(),Po())}function Bf(){Oo()&&L.store.mode==="refresh"&&Ro(),Fi(),Po()}var Tc=h({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:L,styles:xc,start(){Io(),Bo(),Ui=new AbortController,document.addEventListener("click",If,{signal:Ui.signal}),Oo()&&L.store.mode==="refresh"&&Ro(),Fi(),Sc=[k(t=>W(t)&&Po()),At(Bf)]},stop(){Ui?.abort();for(let t of Sc)t();clearInterval(Zn),Io(),Bo()},onSettingsChange(t){(t==="mode"||t==="intervalSec")&&Fi(),Po()}});var Ho=O("bloom-history-"),Ki=10,Pf=3e3;function Yi(t,e){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:Ho("list")}),d=s("div",{class:Ho("pager")}),l,u=U("Clear all",()=>{if(!l){u.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,u.textContent="Clear all"},Pf);return}clearTimeout(l),l=void 0,u.textContent="Clear all",Do([])},"danger");function m(){let T=[...ve.store.entries].toReversed(),f=o.trim().toLowerCase(),x=f?T.filter(N=>N.toLowerCase().includes(f)):T,S=Math.max(1,Math.ceil(x.length/Ki));n=Math.min(n,S-1);let C=x.slice(n*Ki,(n+1)*Ki).map(N=>s("div",{class:Ho("row")},s("button",{class:Ho("text",r.has(N)?"text-open":"text-closed"),text:N,title:r.has(N)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(N)||r.add(N),m()}}}),e&&Q("edit","Use",()=>e(N)),Q("copy","Copy",()=>void jo(N)),Q("trash","Delete",()=>Do(ve.store.entries.filter(mt=>mt!==N)))));a.replaceChildren(...C.length?C:[s("div",{class:"bloom-muted",text:f?"No matching prompts.":"No saved prompts yet."})]),d.replaceChildren(s("span",{class:"bloom-muted",text:`${x.length} ${f?"matching":"saved"} \xB7 page ${n+1} of ${S}`}),U("Previous",()=>{n--,m()}),U("Next",()=>{n++,m()}),u);let[I,$]=d.querySelectorAll("button");I.disabled=n===0,$.disabled=n>=S-1,u.disabled=!T.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),t.append(s("div",{class:Ho("manager")},i,a,d)),m();let p=Te((T,f)=>T==="InputHistory"&&f==="entries"&&m());return()=>{p(),clearTimeout(l),t.replaceChildren()}}var Mc=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-history-hud {
    position: fixed;
    z-index: var(--bloom-z-overlay);
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.125rem 0.5rem 0.125rem 0.625rem;
    border: 1px solid var(--bloom-border);
    border-radius: 9999px;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    color: var(--bloom-fg-2);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
    transform: translate(-50%, calc(-100% - 0.5rem));
}

.bloom-history-hud-count,
.bloom-history-hud-x {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

.bloom-history-hud-x {
    line-height: 1;
}

.bloom-history-hud-count:hover,
.bloom-history-hud-x:hover {
    color: var(--bloom-fg);
}

.bloom-root.bloom-history-backdrop {
    position: fixed;
    inset: 0;
    z-index: var(--bloom-z-overlay);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background: #0006;
}

.bloom-history-dialog {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: min(36rem, 100%);
    max-height: min(40rem, 100%);
    padding: 1.25rem;
    border: 1px solid var(--bloom-border);
    border-radius: 1rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    color: var(--bloom-fg);
}

.bloom-history-dialog-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.bloom-history-dialog-title {
    flex: 1;
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
}

.bloom-history-dialog-body {
    min-height: 0;
    overflow-y: auto;
}

.bloom-history-manager {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.bloom-history-list {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.bloom-history-row {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 0.25rem 0.25rem 0.25rem 0.5rem;
    border-radius: 0.5rem;
    background: var(--bloom-hover);
}

.bloom-history-text {
    flex: 1;
    min-width: 0;
    padding-block: 0.25rem;
    text-align: start;
    overflow-wrap: anywhere;
}

.bloom-history-text-closed {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.bloom-history-text-open {
    white-space: pre-wrap;
}

.bloom-history-pager {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
}

.bloom-history-pager > span {
    flex: 1;
    font-size: 0.75rem;
}
`;var Dt=O("bloom-history-"),Rf=2e3,ve=y({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:t=>Yi(t)},entries:{type:"custom",default:[]}}),F=null,Gi={text:"",at:0},Tt=null,Xt=null,ji,We=()=>ve.store.entries.filter(t=>typeof t=="string");function Do(t){ve.store.entries=t.slice(-ve.store.maxEntries)}function Qi(t){let e=t.trim();if(!e)return;let o=Date.now();e===Gi.text&&o-Gi.at<Rf||(Gi={text:e,at:o},Do([...We().filter(n=>n!==e),e]))}function Cc(t){t.preventDefault()}function Hf(){let t=s("button",{class:Dt("hud-count"),attrs:{type:"button"},on:{mousedown:Cc,click:Ff}}),e=s("button",{class:Dt("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Cc,click:Df}});return s("div",{class:`bloom-root ${Dt("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},t,e)}function kc(t,e){let o=at();if(!o||Xt)return;Tt??=Hf();let n=`${t+1} / ${e}`,r=Tt.querySelector(`.${Dt("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();Tt.style.left=`${i.left+i.width/2}px`,Tt.style.top=`${i.top}px`,Tt.isConnected||document.body.append(Tt)}function ze(){F=null,Tt?.remove()}function Df(){F&&Lt(F.draft),ze(),at()?.focus()}function Lc(t){let e=We();if(!F)return;let o=e[t];F.index=t,F.shown=o,Lt(o),kc(e.length-1-t,e.length)}function Nf(t){let e=We();if(!e.length)return!1;if(!F){if(t===1)return!1;F={index:e.length,draft:V(),shown:""}}let o=F.index+t;return o<0?!0:o>=e.length?(Lt(F.draft),ze(),!0):(Lc(o),!0)}function Uf(t){let e=We().indexOf(t);No(),!(e<0)&&(F??={index:e,draft:V(),shown:""},Lc(e),at()?.focus())}function No(){if(!Xt)return;Xt.release(),Xt.controller.abort(),Xt.root.remove(),Xt=null;let t=We();F&&t[F.index]===F.shown?kc(t.length-1-F.index,t.length):F=null}function Ff(){if(Xt)return;Tt?.remove();let t=s("div",{class:Dt("dialog-body")}),e=s("div",{class:`bloom-root ${Dt("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&No()}},s("div",{class:Dt("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:Dt("dialog-header")},s("h2",{class:Dt("dialog-title"),text:"Input history"}),Q("close","Close",No)),t));e.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),No())},{capture:!0,signal:o.signal}),wt(e),Xt={root:e,release:Yi(t,Uf),controller:o},t.querySelector("input")?.focus()}function Ic(t){return so(t)?t:t instanceof HTMLElement?t.closest(c.composerInput):null}function Kf(){if(at()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let e of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(e instanceof HTMLElement)||e.closest("[data-bloom]"))continue;let o=getComputedStyle(e);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function Yf(t){if(t.isComposing||t.key==="Process"||t.keyCode===229)return;let e=Ic(t.target);if(!e)return;if(t.key==="Enter"&&!t.shiftKey){Qi(V(e)),ze();return}if(t.key==="Escape"&&F){Lt(F.draft),ze(),t.preventDefault(),t.stopPropagation();return}if(t.key!=="ArrowUp"&&t.key!=="ArrowDown"||t.ctrlKey||t.metaKey||t.shiftKey||Kf())return;let o=rs(e),n=t.key==="ArrowUp";!t.altKey&&!(n?o.first:o.last)||!n&&!F||Nf(n?-1:1)&&(t.preventDefault(),t.stopPropagation())}function Gf(t){F&&Ic(t.target)&&V()!==F.shown.trim()&&ze()}function jf(t){t.target instanceof Element&&t.target.closest(c.sendButton)&&Qi(V())}var Bc=h({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:ve,styles:Mc,start(){for(let e of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))e.remove();Tt=null,ji=new AbortController;let{signal:t}=ji;document.addEventListener("keydown",Yf,{capture:!0,signal:t}),document.addEventListener("input",Gf,{capture:!0,signal:t}),document.addEventListener("click",jf,{capture:!0,signal:t}),document.addEventListener("submit",()=>Qi(V()),{capture:!0,signal:t})},stop(){ji?.abort(),No(),ze();for(let t of document.querySelectorAll('[data-bloom="history-hud"]'))t.remove();Tt=null},onSettingsChange(t){t==="maxEntries"&&Do(We())}});var Pc=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-timestamp {
    display: block;
    margin-bottom: 0.25rem;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
    user-select: none;
}

.bloom-timestamp-user {
    text-align: end;
}

/* Assistant time is the first line of the reply, above "Worked for". */
.bloom-timestamp-assistant {
    margin-bottom: 0.15rem;
}
`;var zf=1500,Wf=5e3,Vf=2e3,Uc=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],Ve=y({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:Uc,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),Xn=new Map,zi=new Set,Fc=0,_n,Oc=[],Rc="",tr=new Map;function Kc(t,e){Xn.get(t)!==e&&(Xn.set(t,e),clearTimeout(_n),_n=setTimeout(Yc,Vf))}function Yc(){let t={...Ve.store.stamps,...Object.fromEntries(Xn)};Ve.store.stamps=Object.fromEntries(Object.entries(t).toSorted((e,o)=>o[1]-e[1]).slice(0,zf))}function Jf(t){let e=It(v())?.times;for(let o=t.length-1;o>=0;o--){let n=Xn.get(t[o])??e?.get(t[o])??Ve.store.stamps[t[o]];if(n)return n}return null}var Zf=()=>lt().generating||Date.now()-Fc<Wf;function Vi(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function Gc(){let t=Ve.store.sourceTimeZone;if(!t||t==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:t}),t}catch{return"UTC"}}function jc(t,e){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(t)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function Qc(t){return Date.UTC(t.y,t.m-1,t.d,t.h,t.mi,t.s)}function Hc(t,e){let o=t;for(let n=0;n<4;n++){let r=t-Qc(jc(o,e));if(r===0)return o;o+=r}return o}function $f(t,e){if(e==="UTC")return t;let o=(t%1e3+1e3)%1e3,n=t-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=Hc(i,e),d=3600*1e3,l=Number.POSITIVE_INFINITY;for(let u of[-d,0,d]){let m=a+u;Qc(jc(m,e))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:Hc(i+d,e)+o}function Xf(t,e){let o=Gc();return e||o==="UTC"?t:$f(t,o)}function Wi(t,e){return new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t)}function _f(t){let e=Vi(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:e};if(Wi(t,e)===Wi(o,e))return new Intl.DateTimeFormat(void 0,n).format(t);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric"}).format(a),i=r(t)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(t)}function tg(t,e){let o=new Date(e).toLocaleString(void 0,{timeZone:Vi()}),n=Gc();if(n==="UTC"||e===t)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(t);return`${Uc.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function eg(t){let e=St(t)??t.getAttribute("data-message-author-role")??t.closest(c.turn)?.getAttribute("data-turn")??t.querySelector(c.authorRole)?.getAttribute("data-message-author-role");if(xn(e))return e;let o=fe(t).at(-1);return It(v())?.chain.find(n=>n.id===o)?.role??null}var Dc='[class*="group/activity-header"]';function og(t){let e=t.parentElement;if(!e)return null;let o=t.closest(c.turn);return o&&e!==o&&!o.contains(e)?null:e}function ng(t){let e=t;for(let o=0;o<8&&e;o++){let n=og(e);if(!n)return null;let r=[...n.children],i=r.indexOf(e);for(let a=i-1;a>=0;a--){let d=r[a],l=d.matches(Dc)?d:d.querySelector(Dc);if(l)return l;if(d.matches(c.searchUnit)||d.querySelector(c.searchUnit))return null}if(n===e.closest(c.turn))return null;e=n}return null}function rg(t){let e=t.parentElement;for(let o=0;o<4&&e;o++){if(e.classList.contains("flex-col"))return e;e=e.parentElement}return t.parentElement??t}function ig(t,e){if(e==="assistant"){let o=ng(t);if(o)return rg(o)}return t}function Nc(t){return t.querySelector(':scope > time[data-bloom="timestamp"]')}function ag(t,e){let o=`${t}:${e}`,n=tr.get(o);if(n)return n;let r=Xf(t,e),i={instant:r,text:_f(r)};return tr.set(o,i),i}function sg({unit:t,role:e,target:o},n,r){let i=fe(t);if(!i.length||!jt(t)||t.querySelector("time:not([data-bloom])"))return;if(!n){Nc(t)?.remove();return}let a=Jf(i),d=!1;if(!a&&Zf()){a=Date.now();let T=i.at(-1);zi.add(T),Kc(T,a),d=!0}else a&&zi.has(i.at(-1))&&(d=!0);if(e==="assistant"&&r?.contains(t))return;let l=o.querySelector('time[data-bloom="timestamp"]')??Nc(t);if(!a||Ve.store.hideOwnMessages&&e==="user"){l?.remove();return}let{instant:u,text:m}=ag(a,d);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let p=s("time",{class:`bloom-timestamp bloom-timestamp-${e??"assistant"}`,text:m,title:tg(a,u),attrs:{"data-bloom":"timestamp",datetime:new Date(u).toISOString()}});l&&l.replaceWith(p),(p.parentElement!==o||p!==o.firstElementChild)&&o.prepend(p)}var Uo=Ft(()=>{let t=Wi(Date.now(),Vi());t!==Rc&&(tr.clear(),Rc=t);let e=lt().generating?[...document.querySelectorAll(c.turn)].at(-1):void 0,o=yo().map(r=>{let i=eg(r);return{unit:r,role:i,target:ig(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)sg(r,n.get(r.target)===r.unit,e)}),zc=h({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:Ve,styles:Pc,start(){Oc=[k(t=>W(t)&&Uo()),qt.on("conversation",Uo),qt.on("message-time",({messageId:t,time:e})=>{zi.delete(t),Kc(t,e),Uo()}),J.on("fall",()=>{Fc=Date.now(),Uo()})]},stop(){for(let t of Oc)t();_n&&(clearTimeout(_n),Yc());for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove()},onSettingsChange(t){if(t!=="stamps"){tr.clear();for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove();Uo()}}});var lg=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],cg=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],Wc=y({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),Vc=h({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:Wc,styles:()=>Ut([...lg,...Wc.store.hideDictationSettings?cg:[]])});var Ae="data-bloom-share",ug=/^\/g\/g-p-/,dg=/^(?:share|分享)$/i,mg=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],pg=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${Ae}="project"]`],Ji=y({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),er,Zi=!1;function fg(t){if(!W(t))return;let e=ug.test(location.pathname)&&!v();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${Ae}]`))!e||!dg.test(b(o.textContent??""))?o.removeAttribute(Ae):o.hasAttribute(Ae)||o.setAttribute(Ae,"project")}var Jc=h({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:Ji,styles:()=>Ut([...Ji.store.hideShareChat?mg:[],...Ji.store.hideShareProject?pg:[]]),start(){Zi=!0,Qt().then(()=>{Zi&&!er&&(er=k(fg))})},stop(){Zi=!1,er?.(),er=void 0;for(let t of document.querySelectorAll(`[${Ae}]`))t.removeAttribute(Ae)}});var Zc='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',gg='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',hg="[data-bloom-profile-plan]",$c="visibility:hidden!important;user-select:none!important",_c=y({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function bg(){let{hideUsername:t,hideEmail:e,enlargePlan:o,alignPlanWithAvatar:n}=_c.store,r=[];return t&&r.push(n?`:is(${Zc}){display:none!important}`:`:is(${Zc}){${$c}}`),e&&r.push(`:is(${gg}){${$c}}`),t&&o&&r.push(`${hg}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var Xc,tu=h({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:_c,styles:bg,start(){Xc=xt()},stop(){Xc?.()}});var yg=new Set(["chatgpt","new chat","\u65B0\u804A\u5929","codex"]);function vg(){let t=b(document.title.replace(/\s*[|–-]\s*(?:ChatGPT|Codex)$/i,""));return t&&!yg.has(t.toLowerCase())?t:null}function Fo(t){return t?fo(t)??(t===v()?vg():null):null}var eu=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-root.bloom-recent-backdrop {
    position: fixed;
    inset: 0;
    z-index: var(--bloom-z-overlay);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    contain: content;
}

.bloom-recent-panel {
    --bloom-recent-card: clamp(8.5rem, calc((100vw - 4.25rem) / 5), 12.75rem);

    max-width: 100%;
    padding: 0.75rem;
    overflow: auto hidden;
    border: 1px solid var(--bloom-border);
    border-radius: 1rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    scrollbar-width: none;
    animation: bloom-fade-in 0.09s ease-out;
}

.bloom-recent-list {
    display: grid;
    grid-template-columns: repeat(var(--bloom-recent-count, 5), var(--bloom-recent-card));
    gap: 0.5rem;
    width: max-content;
    padding: 0.125rem;
}

.bloom-recent-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: var(--bloom-recent-card);
    padding: 0.5rem;
    border: 1px solid transparent;
    border-radius: 0.25rem;
    text-align: start;
    cursor: pointer;
    transition: border-color 0.14s ease;
}

.bloom-recent-item[aria-selected="true"] {
    border-color: var(--bloom-fg-2);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--bloom-fg-2) 55%, transparent);
}

.bloom-recent-thumb {
    position: relative;
    width: 100%;
    overflow: hidden;
    border: 1px solid var(--bloom-border-light);
    border-radius: 0.1875rem;
    background: var(--bloom-surface-2);
    aspect-ratio: 16 / 9;
}

.bloom-recent-page {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem 0.75rem;
    overflow: hidden;
    background: var(--bloom-surface);
    pointer-events: none;
    user-select: none;
}

.bloom-recent-preview {
    display: -webkit-box;
    align-self: flex-start;
    max-width: 94%;
    overflow: hidden;
    color: var(--bloom-fg-2);
    font-size: 0.6875rem;
    line-height: 1.35;
    overflow-wrap: anywhere;
    /* stylelint-disable-next-line property-no-vendor-prefix */
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
}

.bloom-recent-preview[data-role="user"] {
    align-self: flex-end;
    max-width: 78%;
    padding: 0.375rem 0.5625rem;
    border-radius: 0.875rem 0.875rem 0.25rem;
    background: var(--bloom-surface-2);
    color: var(--bloom-fg);
    -webkit-line-clamp: 2;
    line-clamp: 2;
}

.bloom-recent-fallback {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--bloom-fg-3);
}

.bloom-recent-fallback svg {
    width: 2.375rem;
    height: 2.375rem;
}

.bloom-recent-meta {
    display: grid;
    gap: 0.25rem;
    min-width: 0;
    padding: 0 0.25rem;
}

.bloom-recent-title {
    color: var(--bloom-fg);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.16;
}

.bloom-recent-project {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    min-width: 0;
    color: var(--bloom-fg-2);
    font-size: 0.6875rem;
    font-weight: 500;
    line-height: 1.18;
}

.bloom-recent-project svg {
    flex: none;
    width: 0.75rem;
    height: 0.75rem;
}

.bloom-recent-empty {
    min-width: min(22rem, calc(100vw - 3rem));
    padding: 1rem 1.25rem;
    color: var(--bloom-fg);
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 1.4;
}
`;var et=O("bloom-recent-"),Mt="home",wg=50,ou=140,xg=new Set(["Backquote"]),Sg=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),w=y({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(t=>({label:t,value:t})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),_t=null,dt=[],bt=0,$i,nu=[],nr=()=>ie()?null:v()??(Ce()?Mt:null);function ru(t,e){return Object.fromEntries(Object.entries(t).filter(([o])=>e.has(o)))}function au(t){let e=Fo(t);e&&w.store.titles[t]!==e&&(w.store.titles={...w.store.titles,[t]:e});let o=Ys(location.href);o&&t===v()&&w.store.projects[t]!==o&&(w.store.projects={...w.store.projects,[t]:o})}function iu(t){if(!t)return;let e=[t,...w.store.visits.filter(n=>n!==t)].slice(0,wg),o=new Set(e);w.store.visits=e,Object.keys(w.store.previews).some(n=>!o.has(n))&&(w.store.previews=ru(w.store.previews,o)),Object.keys(w.store.titles).some(n=>!o.has(n))&&(w.store.titles=ru(w.store.titles,o)),t!==Mt&&au(t)}function qg(t){if(!w.store.visits.includes(t))return;let{[t]:e,...o}=w.store.titles,{[t]:n,...r}=w.store.previews,{[t]:i,...a}=w.store.projects;w.store.visits=w.store.visits.filter(d=>d!==t),w.store.titles=o,w.store.previews=r,w.store.projects=a}function or(t){if(!t||!w.store.visits.includes(t))return;let e={},o=It(t)?.chain??[];for(let r of o)e[r.role]=yt(qn(r),ou);if(t===v())for(let r of Jt()){let i=Re(r);i&&(e[r.role]=yt(i,ou))}let n=w.store.previews[t];!e.user&&!e.assistant||n?.user===e.user&&n?.assistant===e.assistant||(w.store.previews={...w.store.previews,[t]:e})}function Eg(){let t=Number(w.store.maxRecent);return w.store.visits.filter(e=>e!==Mt||w.store.includeHome).slice(0,t)}function su(t){if(Ze(),t===nr())return;let e=t===Mt?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):Qr(t)[0];e?e.click():location.assign(t===Mt?"/":`/c/${t}`)}function Tg(t){let e=t===Mt?null:w.store.previews[t],o=e&&["user","assistant"].filter(n=>e[n]).map(n=>s("span",{class:et("preview"),attrs:{"data-role":n},text:e[n]}));return s("span",{class:et("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:et("page")},...o):s("span",{class:et("fallback")},H(t===Mt?"plus":"bloom")))}function Mg(t,e){let o=t===Mt?"New chat":w.store.titles[t]??Fo(t)??"Untitled chat",n=t===Mt?null:w.store.projects[t];return s("button",{class:et("item"),attrs:{type:"button",role:"option","aria-selected":String(e===bt),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>su(t),pointerenter:()=>e!==bt&&Je(e)}},Tg(t),s("span",{class:et("meta")},s("span",{class:`${et("title")} bloom-truncate`,text:o}),n&&s("span",{class:et("project")},H("folder"),s("span",{class:"bloom-truncate",text:n}))))}function lu(){dt.length?su(dt[bt]):Ze()}function Je(t){dt.length&&(bt=(t+dt.length)%dt.length,_t?.querySelectorAll(`.${et("item")}`).forEach((e,o)=>e.setAttribute("aria-selected",String(o===bt))))}function Cg(){or(v());let t=nr();dt=Eg(),t&&(dt=[t,...dt.filter(o=>o!==t)].slice(0,Number(w.store.maxRecent))),bt=dt.length>1?1:0;let e=dt.length?s("div",{class:et("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...dt.map(Mg)):s("div",{class:et("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});e.style.setProperty("--bloom-recent-count",String(dt.length)),_t=s("div",{class:`bloom-root ${et("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&Ze()}},s("div",{class:et("panel")},e)),wt(_t)}function Ze(){_t?.remove(),_t=null}var kg=t=>xg.has(t.code)||Sg.has(t.key);function Lg(t){if(t.ctrlKey&&!t.altKey&&!t.metaKey&&kg(t)){t.preventDefault(),t.stopPropagation(),_t?Je(bt+(t.shiftKey?-1:1)):Cg();return}if(!_t)return;let o={Escape:Ze,Enter:lu,ArrowRight:()=>Je(bt+1),ArrowDown:()=>Je(bt+1),ArrowLeft:()=>Je(bt-1),ArrowUp:()=>Je(bt-1)}[t.key];o&&(t.preventDefault(),t.stopPropagation(),o())}function Ig(t){_t&&t.key==="Control"&&lu()}var cu=h({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:w,styles:eu,start(){$i=new AbortController;let{signal:t}=$i;addEventListener("keydown",Lg,{capture:!0,signal:t}),addEventListener("keyup",Ig,{capture:!0,signal:t}),addEventListener("blur",Ze,{signal:t}),document.addEventListener("visibilitychange",()=>document.hidden&&or(v()),{signal:t}),nu=[At(({prevId:i})=>{or(i),iu(nr())}),qt.on("conversation",({id:i})=>{w.store.visits.includes(i)&&au(i),or(i)}),qt.on("conversation-missing",({id:i})=>qg(i))];let{visits:e,titles:o,previews:n}=w.store,r=e.filter(i=>i!==Mt&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(w.store.visits=e.filter(i=>!r.includes(i))),iu(nr())},stop(){$i?.abort();for(let t of nu)t();Ze()}});var Xi="data:audio/mpeg;base64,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";var uu=new q("ResponseNotification"),Bg=.5,du="BloomNoticeClaim",Pg=3e4,Ko=y({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:t=>(t.append(U("Preview",hu)),()=>t.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),mu=null,_i=new Map,pu=[],ta,Og=t=>Uint8Array.from(atob(t.slice(t.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;function Rg(t,e){let o=_i.get(e);return o||(o=(e.startsWith("data:")?Promise.resolve(Og(e)):zo(e)).then(n=>t.decodeAudioData(n)),o.catch(()=>_i.delete(e)),_i.set(e,o)),o}async function fu(t){mu??=new AudioContext;let e=mu;e.state==="suspended"&&e.resume();let o=e.createBufferSource(),n=e.createGain();o.buffer=await Rg(e,t),n.gain.value=Bg,o.connect(n).connect(e.destination),o.start()}function hu(){let t=Ko.store.soundUrl.trim();fu(t||Xi).catch(e=>{uu.warn("Sound failed",e),t&&fu(Xi).catch(o=>uu.warn("Default chime failed",o))})}function Hg(t){let e=`${t??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:e,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:e,silent:!0});o.onclick=()=>{focus(),o.close()}}function Dg(t){let e=Qo(_o(du)??"");return t&&B(e)&&e.id===t&&Date.now()-Number(e.at)<Pg?!1:(tn(du,{id:t,at:Date.now()}),!0)}function gu(t){Ko.store.onlyWhenHidden&&!document.hidden||Dg(t)&&(Ko.store.sound&&hu(),Ko.store.browserNotification&&Hg(Fo(t)))}function Ng(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(ta=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:ta.signal}))}var bu=h({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:Ko,start(){Ng(),pu=[J.on("fall",({conversationId:t,outcome:e})=>e==="done"&&gu(t)),J.on("background",({conversationId:t})=>gu(t))]},stop(){for(let t of pu)t();ta?.abort()}});var Ug=`:is(${c.sidebarScroll}, :has(> ${c.sidebarScroll})) + :has(${c.menuButton})`,Fg=`${c.rail} > :has(${c.menuButton})`,oa=`:is(${Ug}, ${Fg}, ${c.oldProfile}):not(:hover)`,ea="[data-bloom-profile-avatar]",Kg=`:is(${oa}, ${oa} :has(${ea})) > :not(${ea}, :has(${ea}))`,vu=y({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function Yg(){let{opacity:t,fadeAvatar:e}=vu.store;return t>=100?"":`${e?oa:Kg}{opacity:${t/100}!important}`}var yu,Au=h({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:vu,styles:Yg,start(){yu=xt()},stop(){yu?.()}});var wu=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

button.bloom-star-chats-star,
button.bloom-star-chats-toggle,
button.bloom-star-chats-jump,
button.bloom-star-chats-unstar {
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

button.bloom-star-chats-star,
button.bloom-star-chats-toggle {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: var(--radius-md, 0.5rem);
    background-color: transparent;
    color: var(--bloom-fg-3);
    transition: opacity 0.15s, color 0.15s;
}

button.bloom-star-chats-toggle[data-place="header"] {
    border-radius: 9999px;
}

button.bloom-star-chats-star::before,
button.bloom-star-chats-toggle::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--bloom-hover);
    opacity: 0;
    transition: opacity 0.15s, background-color 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s;
    pointer-events: none;
}

button.bloom-star-chats-star[aria-pressed="true"],
button.bloom-star-chats-toggle.bloom-star-chats-here,
button.bloom-star-chats-unstar {
    color: #ff7a17;
}

button.bloom-star-chats-star[aria-pressed="true"] .bloom-icon,
button.bloom-star-chats-toggle.bloom-star-chats-here .bloom-icon,
button.bloom-star-chats-unstar .bloom-icon {
    fill: currentcolor;
    stroke: none;
}

button.bloom-star-chats-star .bloom-icon,
button.bloom-star-chats-toggle .bloom-icon,
button.bloom-star-chats-unstar .bloom-icon {
    width: 1rem;
    height: 1rem;
}

button.bloom-star-chats-star:hover,
button.bloom-star-chats-toggle:hover {
    background-color: transparent;
}

button.bloom-star-chats-star:hover:not([aria-pressed="true"]),
button.bloom-star-chats-toggle:hover:not(.bloom-star-chats-here) {
    color: var(--color-text-emphasis, var(--bloom-fg));
}

button.bloom-star-chats-star:hover::before,
button.bloom-star-chats-toggle:hover::before {
    opacity: 1;
}

button.bloom-star-chats-unstar:hover,
button.bloom-star-chats-jump:hover {
    background: var(--bloom-hover);
}

.bloom-star-chats-panel {
    position: fixed;
    z-index: var(--bloom-z-float);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    width: min(18rem, 70vw);
    max-height: min(24rem, 70vh);
    padding: 0.375rem;
    border: 1px solid var(--bloom-border);
    border-radius: 0.75rem;
    background: var(--bloom-surface);
    color: var(--bloom-fg);
    box-shadow: var(--bloom-shadow);
}

.bloom-star-chats-bridge {
    position: absolute;
    inset-inline: 0;
    height: 0.5rem;
}

.bloom-star-chats-panel[data-place="below"] .bloom-star-chats-bridge {
    bottom: 100%;
}

.bloom-star-chats-panel[data-place="above"] .bloom-star-chats-bridge {
    top: 100%;
}

.bloom-star-chats-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    overflow: auto;
}

.bloom-star-chats-head,
.bloom-star-chats-empty {
    padding: 0.3rem 0.5rem;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
}

.bloom-star-chats-row {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    border-radius: 0.5rem;
}

.bloom-star-chats-row:hover {
    background: var(--bloom-hover);
}

button.bloom-star-chats-jump {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.375rem;
    min-width: 0;
    padding: 0.3rem 0.25rem 0.3rem 0.5rem;
    text-align: start;
}

.bloom-star-chats-role {
    flex: none;
    color: var(--bloom-fg-3);
    font-size: 0.6875rem;
}

.bloom-star-chats-snip {
    overflow: hidden;
    min-width: 0;
    font-size: 0.8125rem;
    text-overflow: ellipsis;
    white-space: nowrap;
}

button.bloom-star-chats-unstar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    margin-inline-end: 0.15rem;
    border-radius: 0.375rem;
}

.bloom-star-chats-flash {
    outline: 2px solid #ff7a17;
    outline-offset: 2px;
}

[data-bloom="navigator"] .bloom-nav-tick.bloom-star-chats-mark {
    background: #ff7a17;
}

[data-bloom="navigator"] .bloom-nav-row.bloom-star-chats-mark::after {
    content: "";
    flex: none;
    width: 0.4rem;
    height: 0.4rem;
    margin-inline-start: auto;
    border-radius: 999px;
    background: #ff7a17;
}
`;var K=O("bloom-star-chats"),jg=80,Qg=60,zg=1200,Wg=120,Yo=y({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),Vg=`:is(${c.turnActions}) ${c.readAloud}`,na,ra=!1,te=!1,xe=!1,rr=0,X=null,ir="",P=null,ia,ee;function sa(){let t=Yo.store.messages;return Array.isArray(t)?t.filter(e=>B(e)&&typeof e.conversationId=="string"&&typeof e.messageId=="string"&&(e.role==="user"||e.role==="assistant")&&typeof e.snippet=="string"&&typeof e.starredAt=="number"):[]}function la(){let t=v();return t?sa().filter(e=>e.conversationId===t):[]}function Jg(t,e){return sa().some(o=>o.conversationId===t&&o.messageId===e)}function xu(t){let e=sa(),o=e.some(n=>n.conversationId===t.conversationId&&n.messageId===t.messageId);Yo.store.messages=o?e.filter(n=>!(n.conversationId===t.conversationId&&n.messageId===t.messageId)):[{...t,starredAt:Date.now()},...e].slice(0,jg)}function aa(t){return t.messageIds[0]||t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||t.el.getAttribute("data-turn-key")||""}function Zg(t){return yt(Re(t)||b(t.el.textContent??""),Qg)}function $g(t){let e=t.closest(c.turn);if(!e)return null;let o=Jt().filter(n=>e.contains(n.el));return o.find(n=>n.el.contains(t)||n.el===e)??o.findLast(n=>n.el.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function Xg(){let t=[...document.querySelectorAll(c.turnActions)].filter(e=>!e.closest(`[data-bloom], [role="dialog"], [inert], pre, ${c.sidebars}`));return t.filter(e=>!t.some(o=>o!==e&&o.contains(e)))}function _g(t,e){let o=Yo.store.replaceReadAloud?e.querySelector(c.readAloud):null;if(o&&!o.closest("[data-bloom]")){t.nextElementSibling!==o&&o.before(t);return}let n=th(e);(t.parentElement!==n||n.lastElementChild!==t)&&n.append(t)}function th(t){let e=[...t.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return e.length?[...t.children].find(n=>n instanceof HTMLElement&&n!==e[0]&&e.every(r=>n.contains(r)))??t:t}function eh(){let t=new Set,e=[],o=n=>{!(n instanceof HTMLButtonElement)||t.has(n)||(t.add(n),e.push(n))};for(let n of document.querySelectorAll(c.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=b(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return e}function oh(){return eh().filter(e=>{if(e.dataset.bloom==="message-star"||e.closest("[data-bloom], [role='dialog'], [inert]")||e.closest(c.sidebars))return!1;let o=e.getBoundingClientRect();return o.width===0&&o.height===0?!!e.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((e,o)=>o.getBoundingClientRect().left-e.getBoundingClientRect().left||(e.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function Su(t,e,o){return s("button",{class:e,attrs:{type:"button","aria-label":t},on:{pointerdown:n=>n.stopPropagation(),mousedown:n=>n.stopPropagation(),click:n=>{n.preventDefault(),n.stopPropagation(),o(n)}}},H("star"))}function nh(t,e){t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-label",e?"Unstar":"Star")}function ar(){return te||xe}function $e(){rr&&window.clearTimeout(rr),rr=0}function Xe(){te=!1,xe=!1,$e(),ee?.enter(),X?.remove(),X=null,ir="",P?.classList.remove(K("-open")),P?.setAttribute("aria-expanded","false")}function sr(t){return t instanceof Node&&!!(P?.contains(t)||X?.contains(t))}function rh(t){t.classList.add(K("-flash")),window.setTimeout(()=>t.classList.remove(K("-flash")),zg)}function ih(t){let e=Jt().find(n=>aa(n)===t),o=e?.el.closest(c.turn)??e?.el;o&&(o.scrollIntoView({block:"start"}),rh(o))}function ah(){let t=v(),e=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!t||ie()){for(let n of o)n.remove();return}for(let n of Xg()){if(!jt(n))continue;let r=$g(n),i=r?aa(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=Su("Star",K("-star"),()=>{let d=v(),l=Jt().find(u=>aa(u)===i);!d||!l||xu({conversationId:d,messageId:i,role:l.role,snippet:Zg(l)})}),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),nh(a,Jg(t,i)),_g(a,n),e.add(a)}for(let n of o)e.has(n)||n.remove()}function sh(){if(!X||!P)return;let t=P.getBoundingClientRect(),e=X.offsetWidth||288,o=X.offsetHeight||120,n=t.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,t.top-o-6));let r=Math.max(8,Math.min(t.right-e,window.innerWidth-e-8));X.dataset.place=n>=t.bottom?"below":"above",X.style.left=`${Math.round(r)}px`,X.style.top=`${Math.round(n)}px`}function lh(){if(!ar()||!P){X?.remove(),X=null,ir="",P?.classList.remove(K("-open")),P?.setAttribute("aria-expanded","false");return}let t=la(),e=t.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!X||ir!==e){X?.remove();let o=t.map(n=>s("div",{class:K("-row")},s("button",{class:K("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),Xe(),ih(n.messageId)}}},s("span",{class:K("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:K("-snip"),text:n.snippet||"Message"})),Su("Unstar",K("-unstar"),()=>xu(n))));X=s("div",{class:`bloom-root ${K("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{$e(),ee?.enter(),xe=!0},pointerleave:n=>{sr(n.relatedTarget)||te||ee?.leave(n)}}},s("div",{class:K("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:K("-head"),text:"Starred"}),s("div",{class:K("-body")},...o.length?o:[s("div",{class:K("-empty"),text:"No starred messages in this chat"})])),document.body.append(X),ir=e}sh(),P.classList.add(K("-open")),P.setAttribute("aria-expanded","true")}function ch(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let t=oh(),e=t?.parentElement??null,o=v();if(!t||!e||e.closest(c.sidebars)||!o||ie()||!jt(e)){P?.remove(),P=null,Xe();return}P||(P=s("button",{class:K("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{$e(),ee?.enter(),rr=window.setTimeout(()=>{xe=!0,we()},Wg)},pointerleave:r=>{sr(r.relatedTarget)||($e(),ar()&&ee?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),te=!te,xe=te,$e(),te||Xe(),we()}}},H("star"))),(P.parentElement!==e||P.nextElementSibling!==t)&&t.before(P);let n=t.getBoundingClientRect();n.width>0&&(P.style.width=`${n.width}px`,P.style.height=`${n.height}px`),P.classList.toggle(K("-here"),la().length>0),lh()}function uh(){let t=new Set(la().map(e=>e.messageId));for(let e of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))e.classList.toggle(K("-mark"),!!e.dataset.messageId&&t.has(e.dataset.messageId))}function we(){if(!ra){ra=!0;try{for(let t of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();ah(),ch(),uh()}finally{ra=!1}}}function dh(){Xe(),P?.remove(),P=null;for(let t of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();for(let t of document.querySelectorAll(`.${K("-mark")}`))t.classList.remove(K("-mark"))}var qu=h({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:Yo,styles:()=>`${wu}${Yo.store.replaceReadAloud?Ut([Vg]):""}`,onSettingsChange(t){(t==="messages"||t==="replaceReadAloud")&&we()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();ee=Cn({over:sr,trigger:()=>P,panel:()=>X,setHeld(o){if(o){xe=!0,we();return}te||(xe=!1,we())}}),na=k(o=>W(o)&&we());let t=o=>{sr(o.target)||ar()&&Xe()};document.addEventListener("pointerdown",t,!0);let e=o=>{o.key!=="Escape"||!ar()||(o.preventDefault(),Xe())};document.addEventListener("keydown",e,!0),ia=()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",e,!0)},we()},stop(){na?.(),na=void 0,ia?.(),ia=void 0,$e(),ee?.dispose(),ee=void 0,dh()}});var Eu="filter:blur(6px)!important;transition:filter 0.2s ease",Qx=`:is(${c.sidebars})`,Se="data-bloom-streamer-open",mh="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item",Tu=":not([data-app-action-sidebar-thread-row] *, [data-app-action-sidebar-project-row] *)";function ph(){return{conversations:{selectors:["[data-app-action-sidebar-thread-title]"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:["[data-app-action-sidebar-project-label]"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile] img","[data-bloom-menu] img"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]"],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]'],hover:!1},headerTitle:{selectors:[`[data-thread-title]${Tu}`,`[data-thread-title-trigger]${Tu}`],hover:!1}}}var Mu=y({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar.",default:!0},accountName:{type:"boolean",description:"Blur the account name.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function fh(t,e){let o=[`:is(${t}):hover`,`.bloom-recent-item:hover :is(${t})`,`:is(${t})[${Se}]`];return e&&o.push(`${e}:hover`,`${e}:hover :is(${t})`,`${e}:is(${t}):hover`,`${e}[${Se}]`,`${e}[${Se}] :is(${t})`),o.join(",")}function gh(){let t=ph();return Object.entries(t).filter(([e])=>Mu.store[e]).map(([,e])=>{let o=e.selectors.join(",");if(!e.hover)return`:is(${o}){${Eu}}`;let n="row"in e?e.row:void 0;return`:is(${o}){${Eu}}${fh(o,n)}{filter:none!important}`}).join(`
`)}function hh(t,e){for(let o of document.elementsFromPoint(t,e))if(o instanceof Element){let n=o.closest(mh);if(n)return n}return null}function da(t){for(let e of document.querySelectorAll(`[${Se}]`))e!==t&&e.removeAttribute(Se);t&&!t.hasAttribute(Se)&&t.setAttribute(Se,"")}var _e,bh=Ft(()=>{_e&&da(hh(_e.clientX,_e.clientY))});function ca(t){_e=t,bh()}function yh(t){t.relatedTarget instanceof Node&&document.documentElement.contains(t.relatedTarget)||(_e=void 0,da(null))}var ua,lr,Cu=h({name:"StreamerMode",description:"Blur conversation titles, project names and your account details while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:Mu,styles:gh,start(){ua=xt(),lr=new AbortController;let t={capture:!0,signal:lr.signal,passive:!0};document.addEventListener("pointerover",ca,t),document.addEventListener("pointermove",ca,t),document.addEventListener("pointerout",ca,t),window.addEventListener("pointerleave",yh,t)},stop(){lr?.abort(),lr=void 0,_e=void 0,da(null),ua?.(),ua=void 0}});var oe=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),ma=y({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function vh(){let t=[`${oe}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${oe}>*{margin-block:0!important}`];return ma.store.italic||t.push(`${oe}{font-style:inherit!important}`),ma.store.quotes||(t.push(`${oe}{quotes:none!important}`),t.push(`${oe}::before,${oe}::after,${oe} p::before,${oe} p::after{content:none!important}`)),t.join(`
`)}var ku=h({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:ma,styles:vh});var Ah=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],wh=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",xh='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',Lu=y({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function Sh(){let t=`${Lu.store.width}rem`;return`:root,[data-app-action-timeline-scroll],[data-chatgpt-composer],[data-composer-input]{--thread-content-max-width:${t}!important;--composer-adjacent-max-width:${t}!important}`}var Iu=h({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:Lu,styles:Sh});var qh=[_s,qs,Fl,Jl,Xl,tc,lc,yc,Tc,Bc,zc,Vc,Jc,tu,cu,bu,Au,qu,Cu,ku,Iu],pa=qh;var Eh=new q("Bloom"),Bu="2.0.122";var fa=0,cr,Go="__bloomOnShortcut";function ur(t){if(t.isComposing||!t.shiftKey||!(t.metaKey||t.ctrlKey)||t.key!=="b"&&t.key!=="B")return;t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation();let e=Rs();Wt();for(let o of document.querySelectorAll("[data-bloom='settings']"))o.remove();e||Oe()}function Th(){let t=pt;t[Go]&&document.removeEventListener("keydown",t[Go],!0),t[Go]=ur,document.addEventListener("keydown",ur,!0)}function Mh(){fa++,document.removeEventListener("keydown",ur,!0);let t=pt;t[Go]===ur&&delete t[Go],cr?.(),cr=void 0,Za(),oo(),Jo()}async function ga(){let t=++fa,e=()=>t===fa;oo(),Jo();for(let o of pa)o.updatedAt=ps[o.name];Da(pa),Pa(),Ua(),Wo("base",Xa),ds(),Th(),ln("Init"),kr().then(()=>{e()&&(Ea(),ln("DOMContentLoaded"))}),await Lr(),e()&&(ln("HostReady"),cr?.(),cr=Ns(),Ja(),Eh.info(`Bloom++ ${Bu} app host ready`))}var Ch=new q("Boot");window===window.top&&(Ma(pt.Bloom),Ca(ha),ga().catch(t=>Ch.error("Startup failed",t)));})();
