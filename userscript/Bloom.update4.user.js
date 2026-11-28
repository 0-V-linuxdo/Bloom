// ==UserScript==
// @name         Bloom++
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.124
// @description  Void++-style plugin host for chatgpt.com. Tab favicon, input history, recent chats, reply notify, next-prompt queue, Recents status, wider thread, thread outline, message times, streamer blur, custom home greeting, custom sidebar identity, hide Share, Dictation, sidebar name, Download apps, upgrade CTAs, and ads.
// @author       0-V-linuxdo & Bloom contributors
// @homepageURL  https://github.com/0-V-linuxdo/Bloom
// @supportURL   https://github.com/0-V-linuxdo/Bloom/issues
// @icon         https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/assets/logos/app-icon/bloom-icon.svg
// @icon64       https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/assets/logos/app-icon/bloom-icon-64.png
// @match        https://chatgpt.com/*
// @match        https://*.chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      *
// @compatible   chrome
// @compatible   firefox
// @compatible   edge
// @license      GPL-3.0-or-later
// @downloadURL  https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/userscript/Bloom.update5.user.js
// @updateURL    https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/userscript/Bloom.update5.user.js
// ==/UserScript==

/* Bloom++ v2.0.124. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var lm=Object.defineProperty;var cm=(e,t)=>{for(var o in t)lm(e,o,{get:t[o],enumerable:!0})};var q=class{constructor(t){this.tag=t}log(t,o){console[t](`[Bloom++] [${this.tag}]`,...o)}debug(...t){this.log("debug",t)}info(...t){this.log("info",t)}warn(...t){this.log("warn",t)}error(...t){this.log("error",t)}};var ue=(e,t,o)=>Math.min(o,Math.max(t,e)),P=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),wo=e=>`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,Ce=(e,t)=>e.length>t?`${e.slice(0,t-1)}\u2026`:e,y=e=>e.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function An(e,t){return`${e} ${t}${e===1?"":"s"}`}async function wn(e){if(typeof GM_setClipboard=="function"){GM_setClipboard(e,"text");return}await navigator.clipboard.writeText(e)}function Me(e){try{return JSON.parse(e)}catch{return}}var ie=typeof unsafeWindow>"u"?window:unsafeWindow,um=200,dm=300;function xn(e){return new Promise((t,o)=>GM_xmlhttpRequest({url:e,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=um&&n<dm?t(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var mm=new q("Styles"),We=new Map,xo=new Set,mt=new Map,ti=!0,As=e=>e.replaceAll(/[^A-Za-z0-9_-]/g,"_"),fm=e=>`:where(:root){--bloom-sheet-${As(e)}:1}`,pm=(e,t)=>`${fm(e)}${t}`,ws=e=>`bloom-style-${e}`;function xs(e){try{return[...e.cssRules].map(t=>t.cssText).join(`
`)}catch{return""}}function gm(e,t){let o=xs(e);return o?o.includes(`--bloom-sheet-${As(t)}`)?!0:t==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):t==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):t==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function Ss(e){let t=xs(e);return t?!!(t.includes("--bloom-")||t.includes(".bloom-")||t.includes("[data-bloom")||t.includes("--bloom-sheet-")||t.includes("blur(6px)")&&t.includes("data-app-action-sidebar-thread-title")||t.includes("--composer-adjacent-max-width")&&t.includes("--thread-content-max-width")||t.includes("--composer-layout-surface-backdrop-filter")):!1}function Es(){let e=document.adoptedStyleSheets.filter(t=>!xo.has(t)&&!Ss(t));document.adoptedStyleSheets=[...e,...We.values()]}function qs(e){document.readyState==="loading"||e.parentNode===document.head||document.head.append(e)}function bm(e,t){let o=mt.get(e);o||(o=document.createElement("style"),o.id=ws(e),mt.set(e,o)),o.textContent!==t&&(o.textContent=t),qs(o)}function Pt(e,t){let o=pm(e,t);if(ti)try{let n=We.get(e);n||(n=new ie.CSSStyleSheet,We.set(e,n),xo.add(n)),n.replaceSync(o),Es();return}catch(n){mm.warn("Constructed style sheets unavailable, using <style> after parsing",n),ti=!1;let r=We.get(e);r&&xo.delete(r),We.delete(e)}bm(e,o)}function So(e){let t=We.get(e);t&&(xo.delete(t),We.delete(e)),mt.get(e)?.remove(),mt.delete(e);for(let o of document.querySelectorAll(`style[id="${ws(e)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==t&&!gm(o,e)),ti&&Es()}catch{}}function Eo(){We.clear(),xo.clear();for(let e of mt.values())e.remove();mt.clear();for(let e of document.querySelectorAll("style[id^='bloom-style-']"))e.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>!Ss(e))}catch{}}function Ts(){for(let e of mt.values())qs(e)}var L=e=>(...t)=>t.map(o=>e+o).join(" "),Sn=(...e)=>e.filter(Boolean).join(" "),Ve=e=>e.length?`${e.map(t=>`${t}:not([data-bloom])`).join(",")}{display:none!important}`:"";var Cs="__bloomHost",oi=new q("Boot"),hm=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),ym=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function En(){if(!(typeof document>"u"||!document.documentElement)){for(let e of document.querySelectorAll(hm))e.remove();for(let e of ym)for(let t of document.querySelectorAll(`[${e}]`))t.removeAttribute(e);for(let e of document.querySelectorAll("[data-bloom-text]"))e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text")}}function vm(e){if(oi.warn("Replacing another Bloom++ instance",e.VERSION),e.destroy){e.destroy();return}for(let t of e.plugins?.values()??[]){try{t.stop?.()}catch(o){oi.error("Failed to stop previous plugin",o)}t.styles="",t.start=void 0}Eo()}function Ms(e){let t=ie,o=new Set;for(let n of[e,t.Bloom,t[Cs]])if(!(!n||o.has(n))){o.add(n);try{vm(n)}catch(r){oi.error("Failed to retire Bloom++",r)}}En()}function ks(e){let t=ie;try{delete t.Bloom}catch{}Object.defineProperty(t,"Bloom",{value:e,configurable:!0,writable:!0}),Object.defineProperty(t,Cs,{value:e,configurable:!0,writable:!0})}var vs={};cm(vs,{VERSION:()=>sm,destroy:()=>dv,init:()=>ys,plugins:()=>ee});var Am=new q("Dom");function s(e,t={},...o){let n=document.createElement(e);t.class&&(n.className=t.class),t.text!=null&&(n.textContent=t.text),t.title&&(n.title=t.title);for(let[r,i]of Object.entries(t.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(t.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var Ls=document.createElement("template");function Is(e){return Ls.innerHTML=e.trim(),Ls.content.firstElementChild.cloneNode(!0)}var ft=e=>e instanceof HTMLElement&&e.isConnected&&e.getClientRects().length>0&&!e.closest("[inert]"),_=(e,t=document)=>[...t.querySelectorAll(e)].find(ft)??null,wm=16,xm="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function Cn(e,t){let o=setInterval(e,t),n;try{n=new Worker(URL.createObjectURL(new Blob([xm],{type:"text/javascript"}))),n.addEventListener("message",e),n.postMessage(t)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function To(e){document.hidden?setTimeout(e,wm):requestAnimationFrame(e)}function Je(e){let t=!1;return()=>{t||(t=!0,To(()=>{t=!1;try{e()}catch(o){Am.error("Scheduled task failed",o)}}))}}var qn=new Set,Tn=[],qo,Sm=Je(()=>{let e=Tn;Tn=[];for(let t of qn)t(e)});function B(e){return qn.add(e),qo||(qo=new MutationObserver(t=>{Tn.push(...t),Sm()}),qo.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),e([]),()=>{qn.delete(e),!qn.size&&(qo?.disconnect(),qo=void 0,Tn=[])}}var Em=e=>e instanceof Element&&(e.hasAttribute("data-bloom")||!!e.closest("[data-bloom]")),$=e=>!e.length||e.some(t=>!Em(t.target)),qm=e=>`"${e.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function pt(e,t){if(t==null){e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text");return}e.style.setProperty("--bloom-text",qm(t)),e.getAttribute("data-bloom-text")!==t&&e.setAttribute("data-bloom-text",t)}function p(e){return e}var Bs=new q("Storage");function Rt(e){try{return localStorage.getItem(e)??void 0}catch{return}}function Dt(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(o){Bs.warn("localStorage write failed",o)}}function ni(e){try{localStorage.removeItem(e)}catch(t){Bs.warn("localStorage delete failed",t)}}function Os(e,t){addEventListener("storage",o=>{o.key===e&&t(o.newValue)})}var ri="BloomSettings",Tm=100,Ze={plugins:{}},Mn=new Set,ii=new Set,Ht;function Ps(e){let t=e;for(let o=0;typeof t=="string"&&o<2;o++)t=Me(t);return!P(t)||!P(t.plugins)||!Object.keys(t.plugins).length?null:t}function Rs(){let e=Ps(Rt(ri));e&&(Ze.plugins=e.plugins)}var Ds=(e,t)=>`${e}
${t}`;function ai(){Ht=void 0,ii.clear(),Dt(ri,Ze)}function Cm(e){let t=Ps(e);if(!t)return;let o=[];for(let n of new Set([...Object.keys(Ze.plugins),...Object.keys(t.plugins)])){let r=Ze.plugins[n]??={},i=P(t.plugins[n])?t.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))ii.has(Ds(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of Mn)i(n,r)}function si(){Ht&&(clearTimeout(Ht),ai())}function Hs(e){let t=Object.keys(Ze.plugins).filter(o=>!e.has(o));if(!t.length)return t;for(let o of t)delete Ze.plugins[o];return clearTimeout(Ht),ai(),t}var ae=(e,t)=>Ze.plugins[e]?.[t];function de(e,t,o){let n=Ze.plugins[e]??={};o===void 0?delete n[t]:n[t]=o,ii.add(Ds(e,t)),clearTimeout(Ht),Ht=setTimeout(ai,Tm);for(let r of Mn)r(e,t)}function Nt(e){return Mn.add(e),()=>void Mn.delete(e)}function li(e){return e.type==="component"?void 0:e.default}function b(e){let t={def:e,pluginName:"",store:new Proxy({},{get:(o,n)=>ae(t.pluginName,n)??(e[n]&&li(e[n])),set:(o,n,r)=>(de(t.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(e))e[o].type!=="custom"&&ae(t.pluginName,o)!==void 0&&de(t.pluginName,o)}};return t}var Ns=e=>{let t=()=>{let o=ae("Settings",e);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>t().includes(o),list:t,toggle(o){let n=t();de("Settings",e,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},kn=Ns("pinnedPlugins"),Ln=Ns("starredPlugins");addEventListener("pagehide",si);Os(ri,Cm);var ko=new q("PluginManager"),ee=new Map,gt=new Set,ui=new Set,ci=new Set,Co=new Map,Mm=2880*60*1e3;function Us(e){for(let t of e)t.settings&&(t.settings.pluginName=t.name),ee.set(t.name,t)}var Fs=()=>{let e=ae("Settings","knownPlugins");return P(e)?e:null};function Gs(){let e=Hs(new Set(ee.keys()));e.length&&ko.info(`Dropped settings of removed plugins: ${e.join(", ")}`);let t=Fs(),o=Date.now(),n={...t},r=[...ee.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=t?o:0;for(let i of Object.keys(n))ee.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(t)&&de("Settings","knownPlugins",n)}var Ys=e=>{let t=Fs()?.[e];return!!t&&Date.now()-t<Mm},Ks=e=>Co.get(e);function Qs(){for(let e of ci)e()}function zs(e,t){let o=Co.get(e);(t?o?.join(`
`)===t.join(`
`):!o)||(t?Co.set(e,t):Co.delete(e),Qs())}var $e=e=>!!e.required||(ae(e.name,"enabled")??!!e.enabledByDefault);var Mo=e=>`plugin-${e.name}`;function js(e){if(!e.styles)return;let t=typeof e.styles=="function"?e.styles():e.styles;t?Pt(Mo(e),t):So(Mo(e))}function km(e){if(!gt.has(e.name))try{js(e),e.start?.(),gt.add(e.name)}catch(t){So(Mo(e)),ko.error(`Failed to start ${e.name}`,t)}}function di(e){gt.delete(e.name),So(Mo(e));try{e.stop?.()}catch(t){ko.error(`Failed to stop ${e.name}`,t)}}var Ws=e=>e.startAt??"HostReady";function Vs(e){if($e(e)){ui.has(Ws(e))&&km(e);return}di(e)}function Bn(e){ui.add(e);for(let t of ee.values())Ws(t)===e&&Vs(t);ko.info(`${e}: ${[...gt].join(", ")}`)}function Js(e,t){de(e.name,"enabled",t),si()}function Lm(){for(let e of ee.values())e.required||$e(e)||(gt.has(e.name)?di(e):So(Mo(e)))}var In;function Zs(){In?.(),In=B(()=>Lm())}function $s(){In?.(),In=void 0;for(let e of ee.values())di(e);gt.clear(),ui.clear(),Co.clear()}function Xs(e){return ci.add(e),()=>void ci.delete(e)}Nt((e,t)=>{let o=ee.get(e);if(o){if(t==="enabled"){typeof ae(e,"enabled")=="boolean"&&Vs(o),Qs();return}if(gt.has(e))try{js(o),o.onSettingsChange?.(t)}catch(n){ko.error(`Settings change failed for ${e}`,n)}}});var _s=`/*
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

.bloom-tooltip[data-side] {
    padding: var(--tooltip-padding-block, 5px) var(--tooltip-padding-inline, 12px);
    border: 1px solid var(--tooltip-border-color, rgb(255 255 255 / 5%));
    border-radius: var(--tooltip-border-radius, 16px);
    background: var(--tooltip-background-color, #3c3c3c);
    box-shadow: var(--tooltip-box-shadow, rgb(15 23 42 / 20%) 0 8px 18px 0);
    color: var(--tooltip-text-color, #dfdfdf);
    font-size: var(--tooltip-font-size, 13px);
    font-weight: var(--tooltip-font-weight, 430);
    letter-spacing: var(--tooltip-letter-spacing, -0.15px);
    line-height: var(--tooltip-line-height, 18px);
    font-family: var(--font-sans, -apple-system, "system-ui", "Segoe UI", sans-serif);
    overflow: clip;
    overflow-wrap: break-word;
    text-align: center;
    white-space: normal;
    zoom: var(--codex-window-zoom, 1);
    animation-name: bloom-tip-in;
}

@keyframes bloom-tip-in {
    from {
        opacity: 0;
    }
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
`;var Bm=new q("Events");function On(){let e=new Map;return{on(t,o){let n=e.get(t);return n||e.set(t,n=new Set),n.add(o),()=>void n.delete(o)},emit(t,o){for(let n of e.get(t)??[])try{n(o)}catch(r){Bm.error(`Listener for ${String(t)} failed`,r)}}}}var u={sidebarScroll:"[data-app-action-sidebar-scroll]",rail:"[data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"#stage-slideover-sidebar",oldRail:"#stage-sidebar-tiny-bar",oldProfile:'[data-testid="accounts-profile-button"]',sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail], #stage-slideover-sidebar, #stage-sidebar-tiny-bar, nav",conversationLink:'a[href*="/c/"]',sidebarConversationRow:"[data-sidebar-chatgpt-conversation-key]",sidebarIndicator:"[data-sidebar-indicator]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:'section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',turn:'[data-turn-key], section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",oldThread:"#thread",turnActions:'.turn-action-controls, [data-testid="copy-turn-action-button"], [data-testid="good-response-turn-action-button"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composerInput:'textarea[name="prompt"], #mobile-composer-prompt, #prompt-textarea, form [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:'form[data-type="unified-composer"]',sendButton:'[data-testid="send-button"], [data-testid="composer-submit-button"]:not([aria-label*="top" i]), button[aria-label="Send prompt" i], button[aria-label="Send message" i], form button[aria-label="Send" i], button[aria-label^="\u53D1\u9001"]',stopButton:'[data-testid="stop-button"], button[aria-label^="Stop stream" i], button[aria-label^="Stop generat" i], button[aria-label^="Stop answer" i], form button[aria-label="Stop" i], form button[aria-label="\u505C\u6B62"], button[aria-label^="\u505C\u6B62\u751F\u6210"], button[aria-label^="\u505C\u6B62\u56DE\u7B54"]',composerFooter:"#thread-bottom-container",modelTrigger:'[data-testid="model-switcher-dropdown-button"], button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i]',modelItem:'[role="menu"] [data-testid^="model-switcher-"], [role="menuitem"][data-testid^="model-switcher-"], [role="menu"] [role="menuitemradio"], [role="menu"] [data-reasoning-slider]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [data-testid="home-heading"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var el=/[​-‍﻿]/g,be=()=>_(u.composerInput),bt=e=>e instanceof HTMLElement&&e.matches(u.composerInput),te=(e=be())=>e?.closest("form")??document.querySelector(u.oldComposerForm);function O(e=be()){if(!e)return"";if(e instanceof HTMLTextAreaElement)return e.value.replace(el,"").trim();let t=e.cloneNode(!0);for(let n of t.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...t.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:t.textContent??"").replace(el,"").trim()}var Om=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function fe(e,t=be()){if(!t)return!1;if(t.focus(),t instanceof HTMLTextAreaElement)return Om?.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0})),t.setSelectionRange(e.length,e.length),!0;let o=getSelection();return o?.selectAllChildren(t),(e?document.execCommand("insertText",!1,e):document.execCommand("delete"))||(t.textContent=e,t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"insertText",data:e}))),o?.selectAllChildren(t),o?.collapseToEnd(),!0}function tl(e){if(e instanceof HTMLTextAreaElement){let{selectionStart:i,selectionEnd:a,value:c}=e;return{first:!c.slice(0,i).includes(`
`),last:!c.slice(a).includes(`
`)}}let t=getSelection();if(!t?.rangeCount)return{first:!0,last:!0};let o=t.getRangeAt(0).getBoundingClientRect(),n=e.getBoundingClientRect(),r=Number.parseFloat(getComputedStyle(e).lineHeight)||24;return o.height?{first:o.top-n.top<r,last:n.bottom-o.bottom<r}:{first:!0,last:!0}}var ol=e=>{let t=te();return(t&&_(e,t))??_(e)},Ut=()=>ol(u.stopButton),Pm=()=>{let e=ol(u.sendButton);return e&&!e.matches(u.stopButton)?e:null};function Pn(){let e=Pm();if(e){e.disabled||e.click();return}be()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var nl=()=>ft(Ut());var al=new q("Network"),Rm=/^\/backend-api\/(?:f\/)?conversation(?:\/resume)?\/?$/,Dm=404,Hm=/^\/backend-api\/conversations?\/([0-9a-f]{8}-[0-9a-f-]{20,})\/?$/i,Dn=1e3,Nm=new Set(["stream_handoff","resume_sse_endpoint","subscribe_ws_topic"]),X=On(),fi=new Map,rl=new Map,Um=1,Se=e=>e?fi.get(e)??null:null,gi=e=>e!=null;function Rn(e){let t=fi.get(e);return t||fi.set(e,t={id:e,title:null,chain:[],times:new Map}),t}var sl=e=>e==="user"||e==="assistant";function ll(e){let t=e.author?.role;if(!e.id||!sl(t)||e.metadata?.is_visually_hidden_from_conversation)return null;let o=e.content?.content_type;if(o!=="text"&&o!=="multimodal_text")return null;let n=e.content?.parts??[],r=n.filter(l=>typeof l=="string").join(`
`).trim(),i=n.filter(l=>P(l)&&l.content_type==="image_asset_pointer").length,a=e.metadata?.attachments,c=Array.isArray(a)&&a.length>0;return!r&&!i&&!c?null:{id:e.id,role:t,createTime:e.create_time?e.create_time*Dn:null,text:r,hasFiles:c,imageCount:i}}var cl=e=>e.filter((t,o)=>t.role==="user"||e[o+1]?.role!=="assistant"),pi=e=>e.map(t=>t.createTime).filter(t=>t!=null);function Fm(e,t){let o=pi(e),n=pi(t);return!o.length||!n.length?!1:Math.max(...o)<Math.min(...n)}function Gm(e){let t=pi(e);if(t.length<2)return e;let[o]=t,n=o-e.length;return e.map((i,a)=>(i.createTime!=null&&(n=i.createTime),{message:i,index:a,time:i.createTime??n})).toSorted((i,a)=>i.time-a.time||i.index-a.index).map(i=>i.message)}function Ym(e,t){let o=t.filter(P).map(c=>P(c.message)?c.message:c);for(let c of o)c.id&&c.create_time&&e.times.set(c.id,c.create_time*Dn);let n=o.map(ll).filter(c=>c!=null),r=new Set(n.map(c=>c.id)),i=e.chain.filter(c=>!r.has(c.id)),a=Fm(n,i)?[...n,...i]:[...i,...n];return e.chain=cl(Gm(a)),e}function Km(e,t){if(!P(t)||!(P(t.mapping)||Array.isArray(t.messages)))return null;let o=Rn(e);if(typeof t.title=="string"&&t.title&&(o.title=t.title),Array.isArray(t.messages))return Ym(o,t.messages);let n=t.mapping;for(let c of Object.values(n)){let l=c.message?.create_time;c.message?.id&&l&&o.times.set(c.message.id,l*Dn)}let r=[],i=new Set,a=typeof t.current_node=="string"?t.current_node:null;for(;a&&!i.has(a)&&n[a];){i.add(a);let c=n[a].message,l=c?ll(c):null;l&&r.push(l),a=n[a].parent??null}return r.length&&(o.chain=cl(r.toReversed())),o}function Qm(e){try{return new URL(e instanceof Request?e.url:String(e),location.origin)}catch{return null}}var mi=e=>typeof e=="string"?e:null;function zm(e){let t=typeof e?.body=="string"?Me(e.body):null;if(!P(t))return{conversationId:null,parentId:null,userId:null};let[o]=Array.isArray(t.messages)?t.messages:[];return{conversationId:mi(t.conversation_id),parentId:mi(t.parent_message_id),userId:P(o)?mi(o.id):null}}function jm(e,t){if(!P(e))return;typeof e.type=="string"&&Nm.has(e.type)&&(t.handoff=!0);let o=P(e.v)&&(e.v.message||e.v.conversation_id)?e.v:e;typeof o.conversation_id=="string"&&(t.conversationId=o.conversation_id),(e.error||o.error||e.type==="error")&&(t.error=!0),e.type==="title_generation"&&typeof e.title=="string"&&typeof e.conversation_id=="string"&&(Rn(e.conversation_id).title=e.title,X.emit("conversation",Rn(e.conversation_id)));let n=o.message;if(n?.id&&n.create_time&&sl(n.author?.role)){let r=n.create_time*Dn;t.conversationId&&Rn(t.conversationId).times.set(n.id,r),X.emit("message-time",{conversationId:t.conversationId,messageId:n.id,time:r})}}async function Wm(e,t){let o=e.body?.getReader();if(!o)return;let n=new TextDecoder,r="";for(;;){let{done:i,value:a}=await o.read();if(i)break;r+=n.decode(a,{stream:!0});let c=r.split(`
`);r=c.pop()??"";for(let l of c){if(!l.startsWith("data:"))continue;let d=l.slice(5).trim();d&&d!=="[DONE]"&&jm(Me(d),t)}}}async function Vm(e,t,o){let{conversationId:n}=t,r={conversationId:n,error:!1,handoff:!1};rl.set(e,n),X.emit("generate-start",{requestId:e,...t});try{let i=await o;i.ok?i.headers.get("content-type")?.includes("event-stream")&&await Wm(i.clone(),r):r.error=!0}catch(i){let a=i instanceof DOMException&&i.name==="AbortError";r.handoff||=a,r.error||=!a}finally{rl.delete(e),X.emit("generate-end",{requestId:e,...r})}}async function Jm(e,t){try{let o=await t;if(o.status===Dm&&X.emit("conversation-missing",{id:e}),!o.ok)return;let n=Km(e,await o.clone().json());n&&X.emit("conversation",n)}catch(o){al.debug("Conversation read skipped",o)}}function Zm(e,t,o){let n=Qm(e);if(!n||n.origin!==location.origin)return;let r=(t?.method??(e instanceof Request?e.method:"GET")).toUpperCase();if(r==="POST"&&Rm.test(n.pathname)){Vm(Um++,zm(t),o);return}let i=r==="GET"&&n.pathname.match(Hm)?.[1];i&&Jm(i,o)}var il=!1;function ul(){if(il)return;il=!0;let e=ie.fetch,t=function(o,n){let r=e.call(this??ie,o,n);try{Zm(o,n,r)}catch(i){al.error("Fetch tap failed",i)}return r};ie.fetch=typeof exportFunction=="function"?exportFunction(t,ie):t}var $m="__reactContainer$",dl="__reactFiber$";function Hn(){return document.readyState!=="loading"?Promise.resolve():new Promise(e=>document.addEventListener("DOMContentLoaded",()=>e(),{once:!0}))}var bi=(e,t)=>Object.keys(e.wrappedJSObject??e).some(o=>o.startsWith(t)),Ue=e=>!bi(document,$m)||bi(e,dl);function ht(){return document.body?Promise.resolve():new Promise(e=>{let t=new MutationObserver(()=>{document.body&&(t.disconnect(),e())});t.observe(document,{childList:!0,subtree:!0})})}async function ml(){await ht();let e=Date.now()+8e3;for(;!bi(document.body,dl)&&Date.now()<e;)await new Promise(t=>setTimeout(t,100))}var Xm=new q("Route"),fl=/\/c\/(?!local-)([\w-]+)/,_m=500,vi=e=>{try{return new URL(e,location.origin).pathname.match(fl)?.[1]??null}catch{return null}},v=()=>location.pathname.match(fl)?.[1]??null,Ft=()=>location.pathname==="/",ef=/^\/g\/g-p-[^/]+(?:\/project)?\/?$/,Gn=()=>ef.test(location.pathname),ke=()=>new URLSearchParams(location.search).get("temporary-chat")==="true",Un=new Set,Fn=location.href,yi=v(),Nn;function hi(){if(location.href===Fn)return;let e={prevHref:Fn,href:location.href,prevId:yi,id:v()};Fn=e.href,yi=e.id;for(let t of Un)try{t(e)}catch(o){Xm.error("Route listener failed",o)}}function tf(){let e=new AbortController,{navigation:t}=ie;t?.addEventListener("currententrychange",()=>queueMicrotask(hi),{signal:e.signal}),addEventListener("popstate",hi,{signal:e.signal});let o=setInterval(hi,_m);return()=>{e.abort(),clearInterval(o)}}function he(e){return Un.add(e),Nn||(Fn=location.href,yi=v(),Nn=tf()),()=>{Un.delete(e),!Un.size&&(Nn?.(),Nn=void 0)}}var of=["data-turn","data-message-author-role"],nf=/:(user|assistant)$/,Ai=`${u.messageUnit}, ${u.oldMessage}`,wi=e=>e==="user"||e==="assistant",hl=()=>!!document.querySelector(u.timelineScroll),yl=()=>!!_(u.timelineScroll),xi=()=>v()??document.querySelector(u.composerConversation)?.getAttribute("data-above-composer-conversation-id")??"",Gt=()=>hl()?_(u.timelineScroll):document;function Io(){if(hl())return _(u.timelineScroll);let e=document.querySelector(u.turn);for(let t=e?.parentElement;t;t=t.parentElement){let{overflowY:o}=getComputedStyle(t);if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return document.scrollingElement}var Yt=e=>e.getAttribute("data-chatgpt-search-unit-key")?.match(nf)?.[1]??null,vl=e=>[...e.querySelectorAll(u.searchUnit)].filter(t=>Yt(t)&&!t.parentElement?.closest(u.searchUnit)),pl=e=>(e.getAttribute("data-chatgpt-search-message-ids")??e.getAttribute("data-message-id"))?.split(/\s+/).filter(Boolean)??[];function Lo(e){let t=pl(e);return t.length?t:[...new Set([...e.querySelectorAll(Ai)].flatMap(pl))]}function Bo(e=Gt()){if(!e)return[];let t=vl(e);return t.length?t:[...e.querySelectorAll(Ai)].filter(o=>!o.parentElement?.closest(Ai))}function rf(e,t){for(let o=e.length-1;o>=0;o--){let n=t.find(r=>r.id===e[o]);if(n)return n.role}return null}function af(e){for(let t of of){let o=e.getAttribute(t)??e.querySelector(`[${t}]`)?.getAttribute(t);if(wi(o))return o}return e.querySelector(u.markdown)||e.querySelector(u.generatedImage)?"assistant":null}var sf=e=>!e.parentElement?.closest(u.turn);function Xe(){let e=Se(v())?.chain??[];return[...Gt()?.querySelectorAll(u.turn)??[]].filter(sf).flatMap(o=>{let n=vl(o),r=n.length?n.map(i=>({el:i,known:Yt(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=d=>!n.some(m=>m.contains(d))&&y(d.textContent??""),a=[...o.querySelectorAll(u.assistantMarkdown)].find(d=>i(d)&&!Yn.test(y(d.textContent??""))),c=[...o.querySelectorAll(u.activityHeader)].findLast(i),l=a??c;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?Lo(o):Bo(o).flatMap(Lo),a=n??af(o)??rf(i,e)??(r%2?"assistant":"user"),c=o.closest(u.turn)??o,l=!o.closest(u.searchUnit)&&!!c.querySelector(u.turnBusy),d=a==="assistant"&&(o.matches(u.turnBusy)||!!o.querySelector(u.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:d}})}var lf="[data-bloom], .sr-only",Al=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,Yn=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,gl=new WeakMap;function Kt(e){let o=(e.el.closest(u.turn)??e.el).textContent?.length??0,n=gl.get(e.el);if(n?.length===o)return n.summary;let r=cf(e);return gl.set(e.el,{length:o,summary:r}),r}function bl(e){let t=new Set,o=[];for(let n of e.querySelectorAll(u.assistantMarkdown)){if(n.closest(u.searchUnit))continue;let r=y(n.textContent??"");!r||Yn.test(r)||Al.test(r)||t.has(r)||(t.add(r),o.push(r))}return o}function cf(e){let t=e.el.querySelectorAll(u.generatedImage).length;if(e.role==="assistant"&&t)return t>1?`Image \xD7${t}`:"Image";let o=e.el.closest(u.turn);if(e.role==="assistant"&&o&&e.el.matches(u.assistantMarkdown)&&!e.el.closest(u.searchUnit)){let l=bl(o);if(l.length)return l.join(" \xB7 ")}let n=e.el.querySelector(e.role==="assistant"?u.markdown:".whitespace-pre-wrap")??e.el,i=[...n.querySelectorAll(lf)].map(l=>y(l.textContent??"")).filter(Boolean).reduce((l,d)=>l.replace(d,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(y).filter(l=>l&&!Al.test(l)&&!Yn.test(l));if(a.length)return a.join(" ");if(e.role==="assistant"&&o){let l=bl(o);if(l.length)return l.join(" \xB7 ")}let c=i.split(`
`).map(y).filter(l=>Yn.test(l));return c.length?c.at(-1)??"":e.role==="user"&&e.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function Kn(e){return e.text?y(e.text):e.imageCount?e.imageCount>1?`Image \xD7${e.imageCount}`:"Image":e.hasFiles?"File":""}var Si=e=>e.matches(u.timelineScroll)&&getComputedStyle(e).flexDirection==="column-reverse";var uf=250,df=400,mf=6e4,ff=5e3,pf=`:is(${u.turn}) :is(${u.turnBusy})`,gf="data-sidebar-chatgpt-conversation-key",El="data-sidebar-indicator",bf=/:([0-9a-f-]{36})$/i,T=On(),jn=new Set,Ei=new Set,_e=!1,ql=0,Qt=null,zt=!1,Qn=!1,Oo=0,Wn=!1,Po=null,wl=!1,xl=new Map,Q=()=>({generating:_e,conversationId:v()}),Tl=()=>nl()||!!Gt()?.querySelector(pf);function hf(){let e=Tl();return e?Qn||(Oo=0,Wn=!0):Qn=!1,[...jn].some(t=>!Ei.has(t))||e&&!Qn||Date.now()<Oo}function yf(){return Po?.error?"error":zt?"stopped":"done"}function vf(){Qt=null,_e=!1,Wn=!1,T.emit("fall",{conversationId:v(),outcome:yf()}),zt=!1,Po=null}function Cl(){let e=hf();e&&!_e&&(_e=!0,ql=Date.now(),zt=!1,Po=null,T.emit("rise",{conversationId:v()})),e||!_e?Qt=null:Qt==null?Qt=Date.now():Date.now()-Qt>=df&&vf()}function zn(){Cl(),T.emit("tick",Q())}function Af({prevId:e,id:t}){if(e===t)return;let o=!e&&!!t&&(_e||Date.now()-ql<mf);if(!o&&_e){for(let n of jn)Ei.add(n);Qn=Tl(),Oo=0,Wn=!1,Qt=null,_e=!1,zt=!1,Po=null,T.emit("fall",{conversationId:e,outcome:"left"})}T.emit("context",{prevId:e,id:t,migrated:o}),zn()}function Sl(){let e=v();for(let t of document.querySelectorAll(u.sidebarConversationRow)){let o=t.getAttribute(gf)?.match(bf)?.[1];if(!o)continue;let n=t.querySelector(u.sidebarIndicator)?.getAttribute(El)??"",r=xl.get(o);r!==n&&(xl.set(o,n),r==="working"&&n==="unread"&&o!==e&&T.emit("background",{conversationId:o}))}}function wf(e){e.target instanceof Element&&e.target.closest(u.stopButton)&&(zt=!0,Oo=0)}function Ml(){wl||(wl=!0,X.on("generate-start",({requestId:e})=>{jn.add(e),zn()}),X.on("generate-end",e=>{jn.delete(e.requestId),!Ei.delete(e.requestId)&&(Po=e,Oo=e.handoff&&!e.error&&!zt&&!Wn?Date.now()+ff:0,zn())}),he(Af),document.addEventListener("click",wf,!0),Cn(zn,uf),Hn().then(()=>{B(Cl),B(Sl),new MutationObserver(Sl).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[El]})}))}var S=e=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,xf="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",Sf={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${xf}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:S('<path d="M18 6 6 18M6 6l12 12"/>'),gear:S('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:S('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:S('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:S('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:S('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:S('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:S('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:S('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:S('<path d="m6 9 6 6 6-6"/>'),play:S('<path d="M7 4v16l13-8z"/>'),plus:S('<path d="M12 5v14M5 12h14"/>'),check:S('<path d="m5 12 5 5 9-10"/>'),alert:S('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:S('<path d="M4 5h16v11H9l-5 4z"/>'),layout:S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:S('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:S('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:S('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:S('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:S('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:S('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:S('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:S('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:S('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:S('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:S('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:S('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:S('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:S('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:S('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},C=e=>Is(Sf[e]);function qi(e){if(typeof e.showPopover=="function"){e.setAttribute("popover","manual");try{e.showPopover()}catch{e.matches(":popover-open")||e.removeAttribute("popover")}}}function ye(e,t=document.body){t.append(e),qi(e)}var kl=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-notice-stack {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: var(--bloom-z-overlay);
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
    max-width: min(24rem, calc(100vw - 2rem));
    pointer-events: none;
    contain: layout style;
}

.bloom-notice-card {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    width: 100%;
    padding: 0.75rem 0.75rem 0.75rem 0.875rem;
    border-radius: 0.875rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    pointer-events: auto;
    animation: bloom-notice-in 160ms ease-out;
}

.bloom-notice-clickable {
    cursor: pointer;
}

.bloom-notice-clickable:hover {
    background: color-mix(in srgb, var(--bloom-surface), var(--bloom-fg) 4%);
}

.bloom-notice-icon {
    padding-top: 0.125rem;
    color: var(--bloom-fg-2);
}

.bloom-notice-success .bloom-notice-icon {
    color: #10a37f;
}

.bloom-notice-warning .bloom-notice-icon {
    color: #f59e0b;
}

.bloom-notice-error .bloom-notice-icon {
    color: var(--bloom-danger);
}

.bloom-notice-body {
    flex: 1;
    min-width: 0;
}

.bloom-notice-title {
    font-weight: 500;
    overflow-wrap: anywhere;
}

.bloom-notice-message {
    margin-top: 0.125rem;
    color: var(--bloom-fg-2);
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.bloom-notice-action {
    align-self: center;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    background: var(--bloom-fg);
    color: var(--bloom-surface);
    font-size: 0.8125rem;
    font-weight: 500;
    white-space: nowrap;
}

.bloom-notice-close {
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 0.375rem;
    color: var(--bloom-fg-3);
}

.bloom-notice-close:hover {
    background: var(--bloom-hover);
    color: var(--bloom-fg);
}

@keyframes bloom-notice-in {
    from {
        opacity: 0;
        transform: translateY(0.5rem);
    }
}
`;var qf=6e3,Tf=4,Cf={info:"info",success:"check",warning:"alert",error:"alert"},Le=L("bloom-notice-"),jt=new Map,Ro;function Mf(){return!document.body||!Ue(document.body)?null:(Pt("notices",kl),Ro?.isConnected||(Ro=s("div",{class:`${Le("stack")} bloom-root`,attrs:{"data-bloom":"notices",role:"region","aria-label":"Bloom++ notices","aria-live":"polite"}}),ye(Ro)),Ro)}function Ll(e){clearTimeout(e.timer),!(e.remaining<=0)&&(e.startedAt=Date.now(),e.timer=setTimeout(()=>et(e.key),e.remaining))}function kf(e){e.timer!==void 0&&(clearTimeout(e.timer),e.timer=void 0,e.remaining=Math.max(1,e.remaining-(Date.now()-e.startedAt)))}function Lf(e,t){let o=t.type??"info",n=s("button",{class:Le("close"),attrs:{type:"button","aria-label":"Dismiss","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),et(e)}}},C("close")),r=t.action&&s("button",{class:Le("action"),text:t.action.label,attrs:{type:"button","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),t.action?.onClick(),et(e)}}}),i=s("div",{class:`${Le("card")} ${Le(o)}`,attrs:{role:o==="error"?"alert":"status","data-bloom-notice":e}},s("span",{class:Le("icon")},C(Cf[o])),s("div",{class:Le("body")},s("div",{class:Le("title"),text:t.title}),t.message&&s("div",{class:Le("message"),text:t.message})),r,n);return t.onClick&&(i.classList.add(Le("clickable")),i.addEventListener("click",()=>{t.onClick?.(),et(e)})),i}function Vn(e){let t=e.key??wo("notice"),o=Mf();if(!o)return t;let n=Lf(t,e),r=jt.get(t),i={key:t,el:n,options:e,remaining:e.duration??qf,startedAt:Date.now()};n.addEventListener("pointerenter",()=>kf(i)),n.addEventListener("pointerleave",()=>Ll(i)),r?(clearTimeout(r.timer),r.el.replaceWith(n)):o.append(n),jt.set(t,i),Ll(i);for(let[a]of[...jt].slice(0,Math.max(0,jt.size-Tf)))et(a);return t}function et(e){let t=jt.get(e);t&&(jt.delete(e),clearTimeout(t.timer),t.el.remove(),t.options.onClose?.())}var If=new q("Landmarks"),Bf=2e3,Of=1e4,Pf=1024,Rf=[u.messageUnit,u.oldMessage,u.authorRole].join(", "),Il={thread:{applies:()=>!!v()&&!!document.querySelector(Rf),selectors:[u.turn]},composer:{applies:()=>Ft()||Gn()||!!v(),selectors:[u.composerInput]},sidebar:{applies:()=>innerWidth>=Pf,selectors:[u.sidebarScroll,u.rail,u.oldSidebar,u.oldRail]}},Df={BetterNavigator:["thread"],BetterQuotes:["thread"],MessageTimestamps:["thread"],StarChats:["thread"],UserQuotes:["thread"],ComposerOpacity:["composer"],Continue:["composer"],InputHistory:["composer"],PromptQueue:["composer"],CustomSidebarIdentity:["sidebar"],NoSidebarIdentity:["sidebar"],SidebarIdentityOpacity:["sidebar"]},Wt=new Map,Jn=new Set;function Hf(){let e=Date.now();for(let[t,{applies:o,selectors:n}]of Object.entries(Il)){if(!o()){Wt.delete(t);continue}if(n.some(i=>document.querySelector(i))){Wt.delete(t),Jn.delete(t);continue}let r=Wt.get(t)??e;Wt.set(t,r),e-r>=Of&&Jn.add(t)}}function Nf(){let e=[];for(let[o,n]of Object.entries(Df)){let r=ee.get(o),i=r&&$e(r)?n.filter(a=>Jn.has(a)):[];zs(o,i.length?i.flatMap(a=>Il[a].selectors):null),i.length&&e.push(o)}if(!e.length)return;let t=`2.0.124|${e.join(",")}`;ae("Settings","landmarkNotice")!==t&&(de("Settings","landmarkNotice",t),If.warn(`Page anchors missing for ${e.join(", ")}`),Vn({key:"landmarks",type:"warning",title:"Bloom++ can't find parts of this page",message:`${e.join(", ")} may not work until Bloom++ is updated. Details are in Bloom++ settings.`,duration:0}))}function Uf(){if(document.hidden){Wt.clear();return}Hf(),Nf()}function Bl(){return Wt.clear(),Jn.clear(),Cn(Uf,Bf)}var Ol={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1795875297e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795875297e3,StreamerMode:1793344667e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var N="data-bloom-tip",Ie="data-bloom-tip-side",Ff=6,Gf=4,Fe=8,Yf=200,ve,Ci=null,Ti=null,Zn;function Kf(e){let t=Number(getComputedStyle(e).zoom);return Number.isFinite(t)&&t>0?t:1}function Qf(e,t){if(!ve)return;let o=e.getBoundingClientRect(),{width:n,height:r}=ve.getBoundingClientRect(),i=t?Gf:Ff,a=o.left+o.width/2,c=o.top+o.height/2,l=o.left-i-n,d=o.right+i,m=o.top-i-r,f=o.bottom+i,E=k=>ue(k,Fe,innerWidth-n-Fe),h=k=>ue(k,Fe,innerHeight-r-Fe),A,D;if(t==="right"||t==="left"){let k=t==="right",ne=d+n<=innerWidth-Fe,Z=l>=Fe;k&&ne||!k&&!Z&&ne?A=d:Z?A=l:A=E(k?d:l),D=h(c-r/2)}else if(t==="bottom"||t==="top"){let k=t==="bottom",ne=f+r<=innerHeight-Fe,Z=m>=Fe;k&&ne||!k&&!Z&&ne?D=f:Z?D=m:D=h(k?f:m),A=E(a-n/2)}else D=f+r<=innerHeight-Fe?f:m,A=E(a-n/2);let Te=Kf(ve);ve.style.left=`${A/Te}px`,ve.style.top=`${D/Te}px`}function zf(e){Ci=e,ve??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),ve.textContent=e.getAttribute(N);let t=e.getAttribute(Ie);t?ve.setAttribute("data-side",t):ve.removeAttribute("data-side"),ye(ve),Qf(e,t)}function Vt(e){if(e===Ci&&ve?.isConnected||e===Ti||(Ti=e,clearTimeout(Zn),Zn=void 0,Ci=null,ve?.remove(),!e))return;let t=e.hasAttribute(Ie)?Yf:0,o=()=>{Zn=void 0,Ti===e&&zf(e)};t?Zn=setTimeout(o,t):o()}var Pl=e=>e instanceof Element?e.closest(`[${N}]`):null;function Rl(){let e=new AbortController,t={passive:!0,signal:e.signal};return document.addEventListener("pointerover",o=>Vt(Pl(o.target)),t),document.addEventListener("pointerout",o=>o.relatedTarget||Vt(null),t),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&Vt(Pl(o.target)),t),document.addEventListener("focusout",()=>Vt(null),t),document.addEventListener("pointerdown",()=>Vt(null),t),()=>{e.abort(),Vt(null)}}function tt(e,t,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(e),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),t(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function F(e,t,o){return s("button",{class:Sn("bloom-button",o&&`bloom-button-${o}`),text:e,attrs:{type:"button","data-bloom":"control"},on:{click:t}})}function G(e,t,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":t,"data-bloom":"control",[N]:t},on:{click:o}},C(e));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function $n(e,t,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(t),max:String(o),step:String(n)}});a.value=String(e);let c=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{c.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,c)}function Mi(e,t,o){let n=s("select",{class:"bloom-select"},...t.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=e,n.addEventListener("change",()=>o(n.value)),n}function Do(e,t,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=e,r.addEventListener("change",()=>t(r.value)),r}var jf=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,Dl=/\S+@\S+\.\S+/,Wf=3,Vf=/^\/g\/(g-p-[^/]+)\//,Jf=/^g-p-[0-9a-f]+-?/i,Hl=e=>!!e.closest(".sr-only"),ki=e=>!!e?.querySelector(u.menuButton);function Nl(){return[...document.querySelectorAll(u.sidebarScroll)].map(e=>[e.nextElementSibling,e.parentElement?.nextElementSibling].find(ki)).filter(e=>e!=null)}function Ul(){let e=[...document.querySelectorAll(u.oldProfile)];if(e.length)return e.map(o=>{let n=o.parentElement?.children.length===1?o.parentElement:o;return{kind:"profile",anchor:n,insert:r=>n.before(r)}});let t=Nl().map(o=>({kind:"expanded",anchor:o,insert:n=>o.prepend(n)}));for(let o of document.querySelectorAll(u.rail)){let n=[...o.children].find(ki);n&&t.push({kind:"rail",anchor:n,insert:r=>n.before(r)})}return t}var Li=e=>!e.closest("[data-bloom]")&&(!!e.querySelector("img, [class*=rounded-full]")||Kl(e).some(t=>!Hl(t))),Fl=e=>[...e.parentElement?.children??[]].find(t=>t!==e&&t instanceof HTMLElement&&Li(t))??null;function Gl(){let e=[...document.querySelectorAll(u.oldProfile)];return e.length?e:[...Nl(),...[...document.querySelectorAll(u.rail)].map(o=>[...o.children].findLast(ki))].map(o=>[...o?.querySelectorAll(u.menuButton)??[]].findLast(n=>Li(n)||Fl(n))).filter(o=>o!=null)}var Yl=()=>Gl().map(e=>Li(e)?e:Fl(e)).filter(e=>e!=null);function Kl(e){return[...e.querySelectorAll("*")].filter(t=>!t.children.length&&!t.closest("[data-bloom]")&&!!y(t.textContent??"")&&!(t instanceof SVGElement))}var Zf=e=>{if(/rounded-full/.test(e.getAttribute("class")??""))return!0;if(!e.clientWidth)return!1;let{borderRadius:t}=getComputedStyle(e);return t.includes("%")||Number.parseFloat(t)>=e.clientWidth/2};function Xn(e,t,o){for(let n of e.querySelectorAll(`[${t}]`))n!==o&&n.removeAttribute(t);o&&!o.hasAttribute(t)&&o.setAttribute(t,"")}function $f(e,t){if(y(e.textContent??"").length>Wf)return null;let o=e.closest("button");for(let n=e;n&&n!==t&&n!==o;n=n.parentElement)if(Zf(n))return n;return null}function Ii(e,t){e.hasAttribute(`data-bloom-${t}`)||e.setAttribute(`data-bloom-${t}`,"");let o=e.querySelector("img:not([data-bloom] img)"),n=Kl(e),r=o?null:n.map(m=>$f(m,e)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==e&&e.contains(i)?i:o??r)??e.querySelector("[class*=rounded-full]:not([data-bloom] *)");Xn(e,`data-bloom-${t}-avatar`,a);let c=n.filter(m=>!a?.contains(m)&&!Hl(m)),l=c.find(m=>jf.test(y(m.textContent??""))),d=c.find(m=>Dl.test(m.textContent??""));Xn(e,`data-bloom-${t}-plan`,l),Xn(e,`data-bloom-${t}-email`,d),Xn(e,`data-bloom-${t}-name`,c.find(m=>m!==l&&m!==d))}function Xf(e){let t=e.getAttribute("aria-expanded")==="true"&&e.getAttribute("aria-controls"),o=t?document.getElementById(t):null;return o?.matches('[role="menu"]')?o:null}function _n(){return Gl().map(Xf).find(e=>e!=null)??[...document.querySelectorAll('[role="menu"]')].find(e=>!e.closest("[data-bloom]")&&(Dl.test(e.textContent??"")||e.querySelector('[data-testid*="log-out" i], [data-testid*="logout" i]')))??null}var Ho=e=>[...document.querySelectorAll(u.conversationLink)].filter(t=>!t.closest("[data-bloom]")&&vi(t.href)===e);function Ql(e){let t=Ho(e).find(o=>y(o.textContent??""));return t?y(t.textContent??""):null}function zl(e){let t=new URL(e,location.origin).pathname.match(Vf)?.[1];if(!t)return null;let o=[...document.querySelectorAll(`a[href*="/g/${CSS.escape(t)}"]`)].find(n=>!vi(n.href)&&y(n.textContent??""));return o?y(o.textContent??""):t.replace(Jf,"").replaceAll("-"," ")||null}var Bi=0,er;function _f(e){if(!$(e))return;for(let o of Yl())Ii(o,"profile");let t=_n();t&&Ii(t,"menu")}function Be(){Bi++;let e=!0;return ht().then(()=>{e&&Bi&&!er&&(er=B(_f))}),()=>{e&&(e=!1,!--Bi&&(er?.(),er=void 0))}}var tr=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],jl=1,Jt={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Oi=e=>Object.hasOwn(Jt,e),Pi=e=>ae("Settings",e)??Jt[e],Wl=(e,t)=>!Oi(e)||t!==!1||tr.some(o=>o!==e&&Pi(o));function Vl(){if(ae("Settings","entryRevision")!==jl){for(let e of tr)de("Settings",e);de("Settings","entryRevision",jl)}}var ep=new q("Themes"),tp=/^https:\/\/\S+\.css(?:[?#]|$)/i,op=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,z=b({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function Jl(e){let t=new TextDecoder().decode(await xn(e));if(!t.trim())throw new Error("Theme file is empty.");return t}var or=(e,t)=>{z.store.themes=z.store.themes.map(o=>o.id===e?{...o,...t}:o)},Zl=e=>{z.store.themes=z.store.themes.filter(t=>t.id!==e)};async function $l(e){if(!tp.test(e))throw new Error("Enter an https URL that ends in .css.");if(z.store.themes.some(n=>n.url===e))throw new Error("This theme is already added.");let t=await Jl(e),o=t.match(op)?.[1]?.trim()||decodeURIComponent(new URL(e).pathname.split("/").pop()??e).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");z.store.themes=[...z.store.themes,{id:wo("theme"),name:o,url:e,css:t,enabled:!0}]}function Xl(e,t,o){if(!t.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");e?or(e,{name:t.trim(),css:o}):z.store.themes=[...z.store.themes,{id:wo("theme"),name:t.trim(),css:o,enabled:!0}]}async function np(){await Promise.all(z.store.themes.filter(e=>e.url&&e.enabled).map(async({id:e,url:t,name:o})=>{try{let n=await Jl(t??"");z.store.themes.find(r=>r.id===e)?.css!==n&&or(e,{css:n})}catch(n){ep.warn(`Failed to refresh theme "${o}"`,n)}}))}var _l=p({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:z,styles:()=>[...z.store.themes.filter(e=>e.enabled).map(e=>e.css),z.store.quickCssEnabled?z.store.quickCss:""].join(`
`),start(){np()}});var j=L("bloom-settings-"),rp=3e3,ec=(e,t)=>{let o=s("textarea",{class:`bloom-input ${j("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":t}});return o.value=e,o},Ri=(e,t)=>s("div",{class:j("section-header")},s("div",{class:j("field-label"),text:e}),s("div",{class:j("field-desc"),text:t}));function tc(){let{quickCss:e,quickCssEnabled:t}=z.store,o=ec(e,"Quick CSS");return o.disabled=!t,o.addEventListener("input",()=>{z.store.quickCss=o.value}),s("div",{class:j("section")},s("div",{class:j("field","field-inline")},Ri("Quick CSS","Your own CSS, applied on every page as you type."),tt(t,n=>{z.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function oc(){let e=s("div",{class:j("section")}),t=null,o=()=>s("div",{class:j("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),d=o(),m=F("Add",async()=>{m.disabled=!0,d.textContent="";try{await $l(l.value.trim()),c()}catch(f){d.textContent=f instanceof Error?f.message:String(f),m.disabled=!1}});return s("div",{class:j("section-block")},Ri("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:j("section-row")},l,m),d)}function r(){let l=t==="new"?null:t,d=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});d.value=l?.name??"";let m=ec(l?.css??"","Theme CSS"),f=o();return s("div",{class:j("section-block")},d,m,f,s("div",{class:j("section-row")},F("Save",()=>{try{Xl(l?.id??null,d.value,m.value),t=null,c()}catch(E){f.textContent=E instanceof Error?E.message:String(E)}}),F("Cancel",()=>{t=null,c()})))}function i(){return s("div",{class:j("section-block")},s("div",{class:j("field","field-inline")},Ri("Local themes","CSS stored only on this device."),!t&&F("New local theme",()=>{t="new",c()})),t&&r())}function a(l){let d,m=G("trash","Remove",()=>{if(d){clearTimeout(d),Zl(l.id),c();return}m.setAttribute("aria-pressed","true"),m.setAttribute(N,"Click again to remove"),d=setTimeout(()=>{d=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(N,"Remove")},rp)});return s("div",{class:j("theme")},s("div",{class:j("theme-text")},s("div",{class:`${j("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${j("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?G("copy","Copy URL",()=>void wn(l.url??"")):G("edit","Edit",()=>{t=l,c()}),m,tt(l.enabled,f=>or(l.id,{enabled:f}),`Enable ${l.name}`))}function c(){let{themes:l}=z.store;e.replaceChildren(n(),i(),l.length?s("div",{class:j("themes")},...l.map(a)):s("div",{class:j("empty"),text:"No themes yet."}))}return c(),e}var ip=new q("SettingsPanel"),g=L("bloom-settings-"),ap=10080*60*1e3,sp=3e3,nc="Toggle features. Some need a reload. Click the sliders icon to configure.",lp="Can't find its place on this page. It may need an update.",cp=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],up=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],dp=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],mp={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},ic=new Set(["chat","ui","privacy"]),W=null,No="plugins",vt="all",Di="all",nr="",Hi=[],ac=()=>[...ee.values()].filter(e=>!e.hidden),fp=e=>!!e.updatedAt&&Date.now()-e.updatedAt<ap;function pp(e){switch(vt){case"favorites":return Ln.has(e.name);case"recent":return fp(e);case"all":return!0;case"other":return!e.tags.some(t=>ic.has(t));case"chat":case"ui":case"privacy":return e.tags.includes(vt)}}function gp(e){switch(Di){case"all":return!0;case"enabled":return $e(e);case"disabled":return!$e(e)}}function bp(e){let t=nr.trim().toLowerCase();return!t||[e.name,e.description,...e.tags].some(o=>o.toLowerCase().includes(t))}function hp(e){let t=kn.list(),o=n=>t.includes(n.name)?t.indexOf(n.name):t.length;return vt==="recent"?e.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):e.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var sc=e=>e.settings?.def??{},Fi=e=>Object.values(sc(e)).some(t=>t.type!=="custom");function yp(e,t,o){let n=ae(e.name,t)??li(o),r=i=>{if(e.name==="Settings"&&!Wl(t,i))return!1;de(e.name,t,i)};switch(o.type){case"boolean":return tt(n,r,o.description??t);case"slider":return $n(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Mi(n,o.options,r);case"string":return Do(n,r,o.placeholder);case"number":return Do(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:g("component")});return Hi.push(o.render(i)),i}case"custom":return null}}var vp=e=>e.replaceAll(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase());function Gi(e){if(!W)return;let t=Object.entries(sc(e)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let c=yp(e,i,a),l=a.type==="boolean",d=a.type!=="component"&&s("div",{class:g("field-label"),text:vp(i)}),m=a.description&&s("div",{class:g("field-desc"),text:a.description});return s("div",{class:g("field",l?"field-inline":"field-stacked")},(d||m)&&s("div",{class:g("field-text")},d,m),c)}),o,n=F("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},sp);return}clearTimeout(o),e.settings?.reset(),Zt(),Gi(e)},"danger"),r=s("div",{class:g("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&Zt()}},s("div",{class:g("popup"),attrs:{role:"dialog","aria-label":`${e.name} settings`}},s("div",{class:g("popup-header")},s("div",{class:g("card-icon")},C(e.icon)),s("div",{class:g("popup-title")},s("div",{class:g("card-name"),text:e.name}),s("div",{class:g("popup-authors"),text:e.authors.join(", ")})),G("close","Close",Zt)),s("p",{class:g("popup-desc"),text:e.description}),s("div",{class:g("fields")},...t),s("div",{class:g("popup-footer")},n)));W.querySelector(`.${g("modal")}`)?.append(r)}function Zt(){for(let e of Hi)e();Hi=[],W?.querySelector(`.${g("popup-backdrop")}`)?.remove()}function rc(e){let t=$e(e),o=Ln.has(e.name),n=kn.has(e.name),r=!!e.required,i=Ks(e.name);return s("div",{class:[g("card",t?"card-on":"card-off"),r?g("card-required"):""].filter(Boolean).join(" ")},s("div",{class:g("card-top")},s("div",{class:g("card-icon")},C(e.icon)),s("div",{class:g("card-actions")},G("star",o?"Unstar":"Star",()=>{Ln.toggle(e.name),yt()},o),r?null:G("pin",n?"Unpin":"Pin to top",()=>{kn.toggle(e.name),yt()},n),r?s("span",{class:g("required-mark"),attrs:{"aria-label":"Required",[N]:"This plugin is required for Bloom++ to work"}},C("alert")):null,Fi(e)&&G("gear","Settings",()=>Gi(e)),tt(t,a=>Js(e,a),r?`${e.name} is required`:`Enable ${e.name}`,r))),s("div",{class:g("card-name")},e.name,Ys(e.name)&&s("span",{class:g("new-badge"),text:"New"})),s("div",{class:g("card-desc"),text:e.description,title:e.description}),i&&s("div",{class:g("card-issue"),attrs:{[N]:`Missing: ${i.join(", ")}`}},C("alert"),s("span",{text:lp})),s("div",{class:g("card-footer"),text:e.authors.join(", ")}))}function lc(){let e=ac().some(o=>!o.tags.some(n=>ic.has(n)));W?.querySelector(`.${g("tabs")}`)?.replaceChildren(...cp.filter(o=>o.id!=="other"||e).map(o=>s("button",{class:g("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===vt)},on:{click:()=>{vt=o.id,lc(),yt()}}})))}function yt(){if(!W)return;let e=ac().filter(pp),t=W.querySelector(`.${g("search")} input`);t&&(t.placeholder=`Search ${An(e.length,"plugin")}...`);let o=hp(e.filter(d=>bp(d)&&gp(d))),n=vt==="all",r=n?o.filter(d=>!d.required):o,i=n?o.filter(d=>d.required):[],a=[...r.map(rc),...i.length?[s("div",{class:g("required-break"),attrs:{role:"separator"}}),...i.map(rc)]:[]],c=nr.trim()?"No plugins match your search.":mp[vt]??"No plugins available.";W.querySelector(`.${g("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:g("empty"),text:c})])}function Ap(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),W?.querySelector(`.${g("popup-backdrop")}`)?Zt():$t())}var cc,Ni;function Ui(){let e=W?.querySelector(`.${g("body")}`);if(!W||!e)return;for(let o of W.querySelectorAll(`.${g("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===No));if(Zt(),No==="themes"){e.replaceChildren(oc());return}if(No==="css"){e.replaceChildren(tc());return}let t=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});t.value=nr,t.addEventListener("input",()=>{nr=t.value,yt()}),e.replaceChildren(s("div",{class:g("tabs"),attrs:{role:"tablist"}}),s("div",{class:g("toolbar")},s("label",{class:g("search")},C("search"),t),Mi(Di,dp,o=>{Di=o,yt()})),s("div",{class:g("grid")})),lc(),yt(),t.focus()}function Xt(e,t){e&&(No=e),W?(Ui(),qi(W)):wp();let o=t&&ee.get(t);o&&Gi(o)}function wp(){W=s("div",{class:`bloom-root ${g("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:e=>e.target===e.currentTarget&&$t()}},s("div",{class:g("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:g("header")},s("div",{class:g("logo")},C("bloom")),s("h2",{class:g("title"),text:"Bloom++"}),s("span",{class:g("hint"),attrs:{"aria-label":nc,tabindex:"0",[N]:nc}},C("info")),s("div",{class:g("nav"),attrs:{role:"tablist"}},...up.map(e=>s("button",{class:g("nav-item"),text:e.label,attrs:{type:"button",role:"tab","data-section":e.id},on:{click:()=>{No=e.id,Ui()}}}))),s("span",{class:g("version"),text:"v2.0.124"}),G("close","Close",$t)),s("div",{class:g("body")}))),W.addEventListener("keydown",e=>e.stopPropagation()),Ni=new AbortController,document.addEventListener("keydown",Ap,{capture:!0,signal:Ni.signal}),ye(W),Ui(),cc=Xs(yt),ip.debug("Opened")}function $t(){Zt(),Ni?.abort(),cc?.(),W?.remove(),W=null}var rr=()=>W?$t():Xt();var uc=`/*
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
`;var pe=L("bloom-entry-"),Uo="data-bloom-host-tip",Sp=4,Ki="--bloom-entry-x",Qi=1,dc=4,mc=8,Ep=150,Ae=b({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:Jt.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:Jt.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:Jt.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:e=>(e.append(F("Reset position",()=>{Ae.store.entryPosition=Qi})),()=>e.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:e=>(e.append(...gc().map(t=>s("div",{class:pe("menu-pick")},C(t.icon),s("span",{class:"bloom-truncate",text:t.name}),tt(bc(t),o=>{Ae.store.menuPicks={...Ae.store.menuPicks,[t.name]:o}},`List ${t.name} in the menu`)))),()=>e.replaceChildren())},entryPosition:{type:"custom",default:Qi},menuPicks:{type:"custom",default:{}}}),At=new Map,ot=null,Fo,gc=()=>[...ee.values()].filter(e=>!e.hidden).toSorted((e,t)=>e.name.localeCompare(t.name)),bc=e=>Ae.store.menuPicks[e.name]??Fi(e),fc=!1,Yi=[];function qp(e,t,o){let n=e.currentTarget,r=t.clientWidth-n.offsetWidth;if(e.button!==0||r<=0||!t.classList.contains(pe("hover")))return;let i=Ae.store.entryPosition,a=i,c=!1,l=new AbortController;n.setPointerCapture(e.pointerId),n.addEventListener("pointermove",m=>{!c&&Math.abs(m.clientX-e.clientX)<Sp||(c=!0,o(),a=ue(i+(m.clientX-e.clientX)/r,0,Qi),t.style.setProperty(Ki,String(a)))},{signal:l.signal});let d=()=>{l.abort(),c&&(Ae.store.entryPosition=a,t.style.removeProperty(Ki))};n.addEventListener("pointerup",d,{signal:l.signal}),n.addEventListener("lostpointercapture",d,{signal:l.signal})}function Tp(e){let t=!1,o=s("button",{class:pe("button"),attrs:{type:"button","aria-label":"Bloom++ settings",...e==="rail"?{[N]:"Bloom++ settings",[Ie]:"right"}:{}},on:{click:r=>{r.preventDefault(),r.stopPropagation(),t||rr(),t=!1},pointerdown:r=>{t=!1,e!=="rail"&&qp(r,n,()=>{t=!0})}}},C("bloom"),e!=="rail"&&s("span",{class:pe("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${pe("wrap")} ${pe(e)}`,attrs:{"data-bloom":"entry"}},o);return n}function Go(){clearTimeout(Fo),ot?.remove(),ot=null}function hc(){clearTimeout(Fo),Fo=setTimeout(Go,Ep)}var yc=e=>e.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function Cp(e,t){if(clearTimeout(Fo),ot?.isConnected||!Ae.store.showBloomMenu)return;let o=(l,d,m)=>s("div",{class:pe("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:f=>{f.button===0&&(f.preventDefault(),f.stopPropagation(),Go(),yc(t),m())}}},C(d),s("span",{class:"bloom-truncate",text:l})),n=gc().filter(bc);ot=s("div",{class:`bloom-root ${pe("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(Fo),pointerleave:hc}},o("Plugins","bloom",()=>Xt("plugins")),o("Themes","spark",()=>Xt("themes")),o("Quick CSS","edit",()=>Xt("css")),n.length>0&&s("div",{class:pe("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>Xt("plugins",l.name)))),ye(ot);let r=t.getBoundingClientRect(),{width:i,height:a}=ot.getBoundingClientRect(),c=r.right+dc;ot.style.left=`${c+i>innerWidth?r.left-i-dc:c}px`,ot.style.top=`${ue(e.getBoundingClientRect().top,mc,innerHeight-a-mc)}px`}function Mp(e){let t=s("div",{class:`bloom-root ${pe("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),Go(),yc(e),rr()},pointerenter:()=>Cp(t,e),pointerleave:hc}},C("bloom"),s("span",{text:"Bloom++"}),Ae.store.showBloomMenu&&s("span",{class:pe("menu-chevron")},C("chevron"))),o=e.querySelector('[role="menuitem"]');o?.parentElement?o.before(t):e.prepend(t)}function kp(e){let t=e.getAttribute("aria-label")??"";return/设置/.test(t)?"\u8BBE\u7F6E":"Settings"}function Lp(){let e=new Set;for(let t of document.querySelectorAll(`${u.rail} ${u.menuButton}, ${u.oldRail} ${u.menuButton}`)){let o=t.getAttribute("aria-label")??"";!(t.hasAttribute("data-bloom-profile")||/open profile menu/i.test(o)||/设置/.test(o))||(t.innerText??"").trim()||(t.setAttribute(N,kp(t)),t.setAttribute(Ie,"right"),t.setAttribute(Uo,"profile"),e.add(t))}for(let t of document.querySelectorAll(`[${Uo}="profile"]`))e.has(t)||(t.removeAttribute(N),t.removeAttribute(Ie),t.removeAttribute(Uo))}function Ip(){for(let e of document.querySelectorAll(`[${Uo}]`))e.removeAttribute(N),e.removeAttribute(Ie),e.removeAttribute(Uo)}function pc(){Go();for(let e of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))e.remove();At.clear(),Ip()}function Bp(){for(let e of document.querySelectorAll('[data-bloom="menu-entry"]'))e.remove()}function vc(){Lp();let{showSidebarEntry:e,showSidebarEntryOnHover:t,showAccountMenuEntry:o}=Ae.store,n=e||t?Ul():[],r=new Set(n.map(a=>a.anchor));for(let[a,c]of At)a.isConnected&&r.has(a)||(c.remove(),At.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...At.values()].includes(a)||a.remove();for(let a of n){let c=At.get(a.anchor);if(c?.isConnected||!Ue(a.anchor))continue;let l=c??Tp(a.kind);At.set(a.anchor,l),a.insert(l)}for(let a of At.values())a.classList.toggle(pe("hover"),!e);if(!o){Bp();return}let i=_n();i&&!i.querySelector('[data-bloom="menu-entry"]')&&Mp(i),i||Go()}function Op(e){tr.some(Pi)||(Ae.store[Oi(e??"")?e:"showSidebarEntry"]=!0),vc()}var Ac=p({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:Ae,styles:()=>`${uc}.${pe("hover")}{${Ki}:${Ae.store.entryPosition}}`,start(){Vl(),pc(),Yi=[B(vc),Rl(),Be()],!fc&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",rr),fc=!0)},stop(){for(let e of Yi)e();Yi=[],pc(),$t()},onSettingsChange:Op});var Pp=80,Rp=420;function zi(e,t,o){return(e.x-o.x)*(t.y-o.y)-(t.x-o.x)*(e.y-o.y)}function Dp(e,t,o,n){let r=zi(e,t,o),i=zi(e,o,n),a=zi(e,n,t);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function Hp(e,t){let o=(t.left+t.right)/2-(e.left+e.right)/2,n=(t.top+t.bottom)/2-(e.top+e.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?t.right:t.left;return[{x:i,y:t.top},{x:i,y:t.bottom}]}let r=n<0?t.bottom:t.top;return[{x:t.left,y:r},{x:t.right,y:r}]}function wc(e,t){let o=ue(e.x,t.left,t.right),n=ue(e.y,t.top,t.bottom);return Math.hypot(e.x-o,e.y-n)}function ir(e){let t=e.closeDelay??Pp,o=e.towardDelay??Rp,n=0,r=!1,i=null,a=null,c=()=>{document.removeEventListener("pointermove",h,!0)},l=()=>{n&&window.clearTimeout(n),n=0,c(),i=null,a=null},d=()=>{l(),r&&(r=!1,e.setHeld(!1))},m=()=>{r||(r=!0,e.setHeld(!0))},f=A=>{n&&window.clearTimeout(n),n=window.setTimeout(d,A)},E=A=>{let D=e.panel(),Te=e.trigger();if(!D||!i)return!1;let k=D.getBoundingClientRect();if(k.width<=0&&k.height<=0)return!1;let ne=Te?.getBoundingClientRect(),[Z,ei]=ne&&(ne.width||ne.height)?Hp(ne,k):[{x:k.left,y:k.top},{x:k.right,y:k.bottom}];return Dp(A,i,Z,ei)?!0:a!=null&&wc(A,k)<wc(a,k)-.25},h=A=>{let D={x:A.clientX,y:A.clientY};if(e.over(A.target)){l();return}E(D)?f(o):d(),a=D};return{enter(){l()},leave(A){if(e.over(A.relatedTarget)){l();return}i={x:A.clientX,y:A.clientY},a=i,m(),document.addEventListener("pointermove",h,!0),f(t)},dispose(){l(),r=!1}}}var xc=`/*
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
`;var M=L("bloom-nav-"),lr=80,Up=1200,Fp=2,Sc=3e4,Gp=200,Yp=.9,Kp=.28,Qp=24,_t=8,zp=80,ji=80,Lc=`${u.rightPanel}, ${u.summaryPanel}`,jp={user:"\u2753",assistant:"\u{1F916}"},Wp=["wheel","touchmove","pointerdown"],fr=b({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),w=null,U=[],we=-1,wt=-1,eo=null,xt="",Vi=0,Ji=[],zo=null,ar=null,sr=new Set,Ge,Yo,Ye,Ko="",Ee=[],jo=null,cr=new Set,ur=new Map,nt=!1,Vp=e=>fr.store.showAssistant||e.role==="user",Jp=e=>e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||e.messageIds[0]||e.role;function Zp(e){return{role:e.role,summary:Kt(e),ids:e.messageIds,turn:e,streaming:e.streaming}}function Ic(e,t){let o=e.entries.at(-1);if(o?.role==="assistant"&&t.role==="assistant"){e.entries[e.entries.length-1]={...t,ids:[...new Set([...o.ids,...t.ids])]};return}e.entries.push(t)}function $p(){let e=[];for(let t of Xe()){let o=Zp(t),n=Jp(t),r=e.at(-1),i=!t.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Ic(r,o):e.push({key:n,entries:[o]})}return e}function Xp(){let e=[];for(let t of Se(xi()||v())?.chain??[]){let o={role:t.role,summary:Kn(t),ids:[t.id],turn:null,streaming:!1},n=e.at(-1);t.role==="assistant"&&n?Ic(n,o):e.push({key:t.id,entries:[o]})}return e}var to=e=>e.entries.flatMap(t=>t.ids);function dr(e,t){let o=new Set(to(e));return to(t).some(n=>o.has(n))}var Ke=e=>y(e.entries.find(t=>t.role==="user")?.summary??""),Wi=(e,t)=>e.filter(o=>Ke(o)===t).length,Zi=e=>({...e,turn:null,streaming:!1});function _p(e,t){let o=new Set(t.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return e.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return Zi(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?Zi(r):r})}))}function Ec(e,t){let o=t.entries.map((n,r)=>{let i=e.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of e.entries.slice(o.length))o.push(Zi(n));return{key:e.key,entries:o}}function Bc(){let e=Io();if(!e)return!1;let t=e.clientHeight-e.scrollHeight;return e.scrollTop-t<=Math.abs(e.scrollTop)}function eg(e,t){let o=_p(e,t).filter(l=>t.some(d=>d.key===l.key)||!t.some(d=>dr(d,l)));if(!t.length)return o;if(!o.length)return t;let n=t.findIndex(l=>o.some(d=>d.key===l.key));if(n<0)return Bc()?t.concat(o):o.concat(t);let r=t[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(t.slice(0,n),o.slice(i)),c=a.findIndex(l=>l.key===r);for(let l=n;l<t.length;l++){let d=t[l];if(!d)continue;let m=a.findIndex(f=>f.key===d.key);if(m>=0){let f=a[m];f&&(a[m]=Ec(f,d)),c=m}else{let f=Ke(d),E=f?a.findIndex((A,D)=>D>c&&!mr(A)&&Ke(A)===f):-1,[h]=E>=0?a.splice(E,1):[];a.splice(c+1,0,h?{...Ec(h,d),key:d.key}:d),c++}}return a}function tg(e,t){let o=0,n=0,r=0;for(let i=1-e.length;i<t.length;i++){let a=0,c=0;for(let d=0;d<e.length;d++){let m=t[d+i],f=e[d];!m||!f||(dr(f,m)?(a+=3,c++):Ke(f)&&Ke(f)===Ke(m)&&a++)}let l=Bc()?i<r:i>r;(a>o||a===o&&c>n||a===o&&c===n&&l)&&(o=a,n=c,r=i)}return{score:o,offset:r}}function og(e,t){let o=e.entries.map((n,r)=>{let i=t.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of t.entries.slice(o.length))o.push({...n,turn:null});return{key:e.key,entries:o}}function Xi(e){return e.map(t=>({key:t.key,entries:t.entries.map(o=>({...o}))}))}function ng(e,t,o=!0){if(!t.length)return e;if(!e.length)return t;let{score:n,offset:r}=tg(e,t),i=Xi(e);if(n>0)for(let l=0;l<i.length;l++){let d=t[l+r],m=i[l];if(!d||!m)continue;let f=Ke(m),E=!!f&&f===Ke(d)&&Wi(e,f)===1&&Wi(t,f)===1;(dr(m,d)||E)&&(i[l]=og(m,d))}let a=[],c=[];for(let l=0;l<t.length;l++){let d=t[l];if(!d)continue;let m=Ke(d);!m||Wi(i,m)>0||i.some(f=>dr(f,d))||o&&(n>0&&l<r?a.push(d):c.push(d))}return a.concat(i,c)}var mr=e=>e.entries.some(t=>t.turn?.el.isConnected);function rg(e,t,o){let n=e.findIndex(i=>to(i).includes(t));if(n>=0)return n+1;let r=e.find(mr);return o&&r&&to(r).includes(o)?0:e.length}function ig(e){if(jo){let{parent:t,user:o}=jo;for(let n of e.slice(rg(e,t,o))){let r=to(n);if(!mr(n)&&!(o&&r.includes(o)))for(let i of r)cr.add(i)}}return e.filter(t=>mr(t)||!to(t).some(o=>cr.has(o)))}function Oc(){Ee=[],jo=null,cr.clear()}function qc(e){return e.reduce((t,o)=>t+o.entries.length,0)}function Tc(e,t){if(!e||!t.length)return;let o=ur.get(e);(!o||qc(t)>=qc(o))&&ur.set(e,Xi(t))}function ag(){let e=xi();if(e!==Ko){Ko&&Ee.length&&Tc(Ko,Ee),Ko=e;let n=e?ur.get(e):void 0;n?.length?(Ee=Xi(n),jo=null,cr.clear(),nt=!0):(Oc(),nt=!1)}let t=$p(),o=Xp();return!t.length&&!o.length&&!yl()?(Ee=[],[]):(nt&&e&&!gi(e)&&(nt=!1),Ee=ig(ng(eg(Ee,t),o,!nt)),e&&Ee.length&&Tc(e,Ee),!nt&&e&&Ee.length&&gi(e)&&(nt=!0),Ee.flatMap(n=>n.entries).filter(Vp).filter(n=>n.ids.length||n.summary||n.streaming))}function sg(e){for(let o of e)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!Q().generating||e.some(o=>o.streaming))return;let t=e.at(-1);t&&(t.role==="assistant"||!fr.store.showAssistant?t.streaming=!0:e.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function Pc(){let e=ag();return sg(e),e}function Rc(e){let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,n=Math.min(t.bottom,o&&o>t.top?o:t.bottom);return{top:t.top,bottom:n}}function Dc(e){return((e.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?e:e.querySelector(".whitespace-pre-wrap")??e.querySelector(".markdown, .prose, [data-markdown-text-style]"))??e).getBoundingClientRect().top}function Cc(e){let t=U[e]?.turn?.el;return t?.isConnected?t:null}function lg(e){if(!U.length)return null;let t=e.scrollHeight-e.clientHeight,o=Si(e),n=Math.min(e.scrollTop,0),r=o?-n:t-e.scrollTop,i=o?t+n:e.scrollTop,a=t<=_t||r<=_t,c=t>_t&&i<=_t,{top:l,bottom:d}=Rc(e),m=Cc(0),f=m?Dc(m):Number.NaN,E=!!m&&f>=l-_t&&f<=l+48,h=Cc(U.length-1),A=h?.getBoundingClientRect().bottom??Number.NaN,D=!!h&&A<=d+_t&&A>=d-zp;return a||D?"bottom":c||E?"top":null}function cg(e){let{top:t,bottom:o}=Rc(e),n=t+Math.max(o-t,0)*Kp,r=[],i=-1;if(U.forEach((c,l)=>{let d=c.turn?.el;if(!d?.isConnected){r.push(Number.NaN);return}let m=Dc(d);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(U.findIndex(c=>c.turn),0);let a=r[we];return Number.isFinite(a)?i===we?we:i>we?i:a<=n+Qp?we:i:i}function ug(e){let t=lg(e);return t==="bottom"?U.length-1:t==="top"?0:cg(e)}function Mc(e){fr.store.jumpEffect==="border"&&(e.classList.add(M("flash")),setTimeout(()=>e.classList.remove(M("flash")),Up))}function pr(e){let t=U[e],o=Io();if(!t||!o)return;if(!t.turn&&!t.ids.length){wt=e,Qo(),o.scrollTo({top:Si(o)?0:o.scrollHeight});return}wt=e,eo=e?null:{chat:v(),first:t.ids[0],until:Date.now()+Sc},Qo();let n=t.turn?.el;if(n?.isConnected){let d=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:d<o.clientHeight*Fp?"smooth":"auto"}),Mc(n);return}let r=U.findIndex(d=>d.turn),i=r>=0&&e<r?-1:1,a=++Vi,c=Date.now()+Sc,l=()=>{let d=Io();if(a!==Vi||Date.now()>c||!d)return;U=Pc();let m=U.find(E=>E.ids.some(h=>t.ids.includes(h)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Mc(m),wt=U.findIndex(E=>E.turn?.el===m),Qo();return}let f=d.scrollTop;d.scrollBy({top:i*d.clientHeight*Yp,behavior:"instant"}),d.scrollTop===f?setTimeout(l,Gp):requestAnimationFrame(l)};l()}function dg(e,t){return s("button",{class:M("row"),attrs:{type:"button","data-index":String(t),"data-message-id":e.ids[0]??""},on:{click:()=>pr(t)}},s("span",{text:jp[e.role]}),s("span",{class:"bloom-truncate",text:Ce(e.summary||"\u2026",lr)}))}function mg(e){let t=1/0;for(let o of document.querySelectorAll(Lc)){if(!ft(o))continue;let n=o.getBoundingClientRect();n.width<ji||n.height<ji||n.left<e.left+ji||n.left<t&&(t=n.left)}return Number.isFinite(t)?t:null}function kc(e){if(!w)return;let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,r=Math.min(t.bottom,o&&o>t.top?o:t.bottom)-t.top,i=Math.min(t.right,mg(t)??1/0);w.style.right=`${document.documentElement.clientWidth-i}px`,w.style.top=`${t.top}px`,w.style.height=r>1?`${r}px`:""}function fg(){let e=Io();if(U=Pc(),!U.length||!e){Ye?.dispose(),Ye=void 0,w?.remove(),w=null,xt="";return}if(zo!==e){Yo?.abort(),Yo=new AbortController,e.addEventListener("scroll",Je(Qo),{passive:!0,signal:Yo.signal});for(let n of Wp)e.addEventListener(n,Nc,{passive:!0,signal:Yo.signal});zo=e,Ge?.disconnect(),Ge=new ResizeObserver(()=>{e.isConnected&&kc(e)}),Ge.observe(e),ar=null,sr=new Set}let t=te();if(t&&t!==ar&&Ge&&(Ge.observe(t),ar=t),Ge)for(let n of document.querySelectorAll(Lc))sr.has(n)||(Ge.observe(n),sr.add(n));hg(),kc(e);let o=JSON.stringify(U.map(n=>[n.role,n.ids]));o!==xt?(xt=o,wt=-1,gg(),eo&&Date.now()<eo.until&&eo.chat===v()&&U[0]?.ids[0]!==eo.first&&pr(0)):pg(),Qo()}function Qo(){if(!w||!zo)return;we=wt>=0?wt:ug(zo),w.querySelectorAll(`.${M("tick")}`).forEach((t,o)=>t.classList.toggle(M("tick-current"),o===we)),w.querySelectorAll(`.${M("row")}`).forEach(t=>t.setAttribute("aria-current",String(Number(t.dataset.index)===we)));let e=w.querySelector(`.${M("toc-head")}`);e&&(e.textContent=`${we+1} / ${U.length}`)}function pg(){w?.querySelectorAll(`.${M("tick")}`).forEach((e,t)=>{let o=U[t],n=Ce(o.summary,lr);e.title!==n&&(e.title=n),e.classList.toggle(M("tick-streaming"),o.streaming)}),w?.querySelectorAll(`.${M("row")}`).forEach(e=>{let t=e.lastElementChild,o=Ce(U[Number(e.dataset.index)].summary||"\u2026",lr);t&&t.textContent!==o&&(t.textContent=o)})}function gg(){w?.querySelector(`.${M("rail")}`)?.replaceChildren(...U.map((t,o)=>s("button",{class:Sn(M("tick"),M(`tick-${t.role}`),t.streaming&&M("tick-streaming"),o===we&&M("tick-current")),title:Ce(t.summary,lr),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":t.ids[0]??""},on:{click:()=>pr(o)}}))),w?.querySelector(`.${M("toc-list")}`)?.replaceChildren(...U.map(dg))}var Oe=Je(fg);function $i(e){if(e===w)return;let t=e.__bloomNavStop;if(t&&t!==_i)try{t()}catch{}e.isConnected&&e!==w&&e.remove()}function Hc(){let e=[...document.querySelectorAll('[data-bloom="navigator"]')];if(w&&!w.isConnected&&(w=null),w&&e.includes(w)){for(let t of e)$i(t);return}w=e[0]??null;for(let t of e.slice(1))$i(t)}function bg(){Ye?.dispose(),Ye=ir({over:e=>e instanceof Node&&!!w?.contains(e),trigger:()=>w?.querySelector(`.${M("rail")}`),panel:()=>w?.querySelector(`.${M("toc")}`),setHeld:e=>w?.classList.toggle(M("open"),e)})}function hg(){Hc(),w&&!w.querySelector(`.${M("rail")}`)&&(w.remove(),w=null,xt=""),w||(w=s("div",{class:`bloom-root ${M("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>Ye?.enter(),pointerleave:e=>Ye?.leave(e)}},s("div",{class:M("rail")}),s("div",{class:M("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:M("toc")},s("div",{class:M("toc-head")}),s("div",{class:M("toc-list")}))),xt=""),Ye||bg(),w.isConnected||document.body.append(w),w.querySelector(`.${M("tick")}`)||(xt=""),w.__bloomNavStop=_i}function Nc(){wt=-1,eo=null,Vi++}function _i(){for(let e of Ji)e();Ji=[],Yo?.abort(),Ge?.disconnect(),Ge=void 0,zo=null,ar=null,sr=new Set,removeEventListener("keydown",Uc,!0),removeEventListener("resize",Oe),Ye?.dispose(),Ye=void 0,w&&delete w.__bloomNavStop,w?.remove(),w=null,xt="",Oc(),ur.clear(),Ko="",nt=!1;for(let e of document.querySelectorAll('[data-bloom="navigator"]'))$i(e)}var yg=e=>!!e&&(e.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!e.closest("[contenteditable='true']"));function Uc(e){if(!w||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||yg(document.activeElement)||_("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:we-1,ArrowDown:we+1,Home:0,End:U.length-1}[e.key];if(o==null){Nc();return}o<0||o>=U.length||(e.preventDefault(),e.stopPropagation(),pr(o))}var Fc=p({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:fr,styles:xc,start(){Hc(),Ji=[B(e=>$(e)&&Oe()),he(Oe),X.on("conversation",Oe),X.on("generate-start",({parentId:e,userId:t})=>{e&&(jo={parent:e,user:t},Oe())}),T.on("rise",Oe),T.on("fall",Oe)],addEventListener("keydown",Uc,!0),addEventListener("resize",Oe,{passive:!0}),Oe()},stop:_i,onSettingsChange:Oe});var Gc=`/*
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
`;var se=L("bloom-quotes-"),la="BloomBetterQuotes",Ag=40,zc=8,wg=1800,na=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,Yc=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,St=b({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),ea,ta,oo,oa=!1,ra=0,gr=null,br=null,Qe=null;function ca(){return location.pathname.match(/\/c\/(?!local-)([\w-]+)/)?.[1]??(new URLSearchParams(location.search).get("temporary-chat")==="true"?"temporary":"draft")}function yr(){try{let e=JSON.parse(sessionStorage.getItem(la)??"[]");return Array.isArray(e)?e.filter(t=>!!t&&typeof t=="object"&&typeof t.id=="string"&&typeof t.text=="string"&&!!t.text):[]}catch{return[]}}function ua(e){try{sessionStorage.setItem(la,JSON.stringify(e.slice(-Ag)))}catch{}}function Wo(e){return yr().find(t=>t.id===e)?.text??""}function xg(e,t){let o=yr().filter(n=>n.id!==e);o.push({id:e,text:t}),ua(o)}function ia(e=ca()){ua(yr().filter(t=>t.id!==e)),hr()}function Sg(e){let t=Wo("draft");if(!t||Wo(e))return;let o=yr().filter(n=>n.id!=="draft");o.push({id:e,text:t}),ua(o)}function aa(e){return`${e.getAttribute("aria-label")??""} ${e.getAttribute("title")??""}`}function Eg(e){let t=aa(e);return Yc.test(t)&&!/quote|引用/.test(t)?!1:/quote|引用/.test(t)&&na.test(t)?!0:na.test(t)&&!Yc.test(t)}function jc(e){let t=e.cloneNode(!0),o=[...t.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of t.querySelectorAll("*"))!r.children.length&&n.has(y(r.textContent??""))&&r.remove();return y(t.textContent??"")}function qg(e){let t=te(),o=e.parentElement,n=0;for(;o&&o!==t&&n<5;){if(n++,o.matches(u.composerInput)||o.querySelector(u.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=jc(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function vr(){let e=te();if(!e)return null;for(let t of e.querySelectorAll("button, [role='button']")){if(t.closest("[data-bloom]")||!Eg(t))continue;let o=qg(t),n=o?jc(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:t}}return null}function Tg(e){let t=e.closest(u.searchUnit)??e.closest(u.oldMessage);return t&&(Yt(t)??t.getAttribute("data-message-author-role"))==="user"?t:null}function da(e){return y(e).slice(0,48)}function Cg(e,t){let o=da(e);if(o.length<zc)return null;let n=null;for(let r of Bo()){if(t&&(r===t||t.contains(r)||r.contains(t)))continue;let i=y(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function Mg(e,t){let o=da(t),n=e;for(let r of e.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&y(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${se("hit")}`)?.classList.remove(se("hit")),n.classList.add(se("hit")),window.clearTimeout(ra),ra=window.setTimeout(()=>n.classList.remove(se("hit")),wg)}function Kc(e){let t=e.closest(u.timelineScroll)??document.scrollingElement;if(!(t instanceof HTMLElement)&&t!==document.scrollingElement)return;let o=e.getBoundingClientRect();if(o.height<1||!t)return;let n=t.getBoundingClientRect(),r=te()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||t.scrollTo({top:t.scrollTop+a,behavior:"smooth"})}function ma(){if(!Qe||!gr?.isConnected)return;let e=gr.getBoundingClientRect();e.width<1||(Qe.style.top=`${Math.max(8,e.top+8)}px`,Qe.style.left=`${Math.max(8,e.right-Qe.offsetWidth-8)}px`)}function kg(e,t,o){gr=e,br=t,Qe??=s("button",{class:`bloom-root ${se("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),Qe.isConnected||document.body.append(Qe),Mg(e,o),ma()}function Qc(){Qe?.remove(),Qe=null,gr=null,br=null,document.querySelector(`.${se("hit")}`)?.classList.remove(se("hit"))}function Wc(){return document.querySelector('[data-bloom="quote-chip"]')}function hr(){Wc()?.remove()}function Lg(e){let o=te()?.getBoundingClientRect();!o||o.width<8||(e.style.width=`${Math.max(120,o.width-24)}px`,e.style.left=`${o.left+12}px`,e.style.top=`${Math.max(8,o.top-e.offsetHeight-8)}px`)}function Ig(e){let t=Wc();t||(t=s("div",{class:`bloom-root ${se("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:se("text")}),s("button",{class:se("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(t));let o=t.querySelector(`.${se("text")}`),n=y(e);o&&o.textContent!==n&&(o.textContent=n),t.dataset.text=e,Lg(t)}function sa(){if(!oa){oa=!0;try{let e=ca(),t=vr();St.store.persistAcrossChats&&t&&Wo(e)!==t.text&&xg(e,t.text);let o=St.store.persistAcrossChats?Wo(e):"";!o||t&&y(t.text)===y(o)?hr():Ig(o),ma()}finally{oa=!1}}}function Bg(e){let t=e.closest('[data-bloom="quote-chip"]');if(t instanceof HTMLElement&&!e.closest(`.${se("x")}`)){let i=t.dataset.text??t.querySelector(`.${se("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:t}:null}let o=e.closest("blockquote");if(o instanceof HTMLElement&&!e.closest("a, button")){let i=Tg(o),a=y(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=te();if(!n||!n.contains(e)||bt(e)||e.closest("button, [role='button']"))return null;let r=vr();return!r||!r.row.contains(e)?null:{text:r.text,skip:null,origin:r.row}}function Og(e){let{target:t}=e;if(!(t instanceof Element))return;if(t.closest('[data-bloom="quote-back"]')){e.preventDefault(),e.stopPropagation(),br?.isConnected&&Kc(br);return}if(t.closest(`.${se("x")}`)){e.preventDefault(),e.stopPropagation(),ia();return}let o=vr();if(o&&(t===o.dismiss||o.dismiss.contains(t))){ia();return}if(Pg(t)&&Vc(),!St.store.jumpToPassage)return;let n=Bg(t);if(!n)return;let r=Cg(n.text,n.skip);r&&(e.preventDefault(),e.stopPropagation(),kg(r,n.origin,n.text),Kc(r))}function Pg(e){let t=e.closest("button, [role='button']");return!(t instanceof HTMLElement)||t.closest("[data-bloom]")||!te()?.contains(t)?!1:/send|submit|发送|提交/i.test(aa(t))&&!na.test(aa(t))}function Rg(e){return!(e instanceof KeyboardEvent)||e.key!=="Enter"||e.shiftKey||e.isComposing?!1:bt(e.target)}function Vc(){if(!St.store.persistAcrossChats)return;let e=ca(),t=Wo(e);if(t){if(!vr()){let o=O(),n=da(t);n.length>=zc&&!y(o).includes(n)&&fe(`> ${t}

${o}`.trim())}ia(e)}}function Dg(e){Rg(e)&&Vc()}function Hg(e){!e.prevId&&e.id&&Sg(e.id),sa()}var Jc=p({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:St,styles:Gc,onSettingsChange(e){e==="jumpToPassage"&&!St.store.jumpToPassage&&Qc(),e==="persistAcrossChats"&&!St.store.persistAcrossChats&&(sessionStorage.removeItem(la),hr()),sa()},start(){oo=new AbortController,document.addEventListener("pointerdown",Og,{capture:!0,signal:oo.signal}),document.addEventListener("keydown",Dg,{capture:!0,signal:oo.signal}),addEventListener("scroll",ma,{capture:!0,passive:!0,signal:oo.signal}),ta=he(Hg),ea=B(e=>$(e)&&sa())},stop(){oo?.abort(),oo=void 0,ta?.(),ta=void 0,ea?.(),ea=void 0,window.clearTimeout(ra),Qc(),hr()}});var $c=[{label:"Emoji",value:"original"},{label:"Badge",value:"badge"},{label:"Dot",value:"dot"},{label:"Tint",value:"hole"},{label:"Fill",value:"bg"}],xr={rotate:"#3B82F6",done:"#22C55E",ready:"#F59E0B",error:"#EF4444"},Ng={rotate:"\u{1F504}",done:"\u2714\uFE0F",ready:"\u{1F44D}",error:"\u{1F6AB}"},Ug="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001zm-8.381 11.558a4.199 4.199 0 01-2.675-.954c.034-.018.093-.05.132-.074l4.44-2.53a.71.71 0 00.364-.623v-6.176l1.877 1.069c.02.01.033.029.036.05v5.115c-.003 2.274-1.87 4.118-4.174 4.123zM4.192 17.78a4.059 4.059 0 01-.498-2.763c.032.02.09.055.131.078l4.44 2.53c.225.13.504.13.73 0l5.42-3.088v2.138a.068.068 0 01-.027.057L9.9 19.288c-1.999 1.136-4.552.46-5.707-1.51h-.001zM3.023 8.216A4.15 4.15 0 015.198 6.41l-.002.151v5.06a.711.711 0 00.364.624l5.42 3.087-1.876 1.07a.067.067 0 01-.063.005l-4.489-2.559c-1.995-1.14-2.679-3.658-1.53-5.63h.001zm15.417 3.54l-5.42-3.088L14.896 7.6a.067.067 0 01.063-.006l4.489 2.557c1.998 1.14 2.683 3.662 1.529 5.633a4.163 4.163 0 01-2.174 1.807V12.38a.71.71 0 00-.363-.623zm1.867-2.773a6.04 6.04 0 00-.132-.078l-4.44-2.53a.731.731 0 00-.729 0l-5.42 3.088V7.325a.068.068 0 01.027-.057L14.1 4.713c2-1.137 4.555-.46 5.707 1.513.487.833.664 1.809.499 2.757h.001zm-11.741 3.81l-1.877-1.068a.065.065 0 01-.036-.051V6.559c.001-2.277 1.873-4.122 4.181-4.12.976 0 1.92.338 2.671.954-.034.018-.092.05-.131.073l-4.44 2.53a.71.71 0 00-.365.623l-.003 6.173v.002zm1.02-2.168L12 9.25l2.414 1.375v2.75L12 14.75l-2.415-1.375v-2.75z",fa=32,Sr=64,pa="#FCFCFC",ga="#111111",Fg=14,Er=51.5,Gg=12.5,Yg=9.75,Zc=52,Kg=10.5,Qg=7.75,zg={rotate:e=>e.arc(Er,Er,6,-Math.PI/2,Math.PI*.7),done:e=>{e.moveTo(46.5,51.75),e.lineTo(50,55.25),e.lineTo(56.75,47.5)},ready:e=>{e.moveTo(51.5,56.5),e.lineTo(51.5,46.5),e.moveTo(46.5,51.25),e.lineTo(51.5,46.25),e.lineTo(56.5,51.25)},error:e=>{e.moveTo(47.25,47.25),e.lineTo(55.75,55.75),e.moveTo(55.75,47.25),e.lineTo(47.25,55.75)}};function Ar(e){let t=document.createElement("canvas");t.width=t.height=fa;let o=t.getContext("2d");return o?(o.scale(fa/Sr,fa/Sr),e(o),t.toDataURL("image/png")):""}function wr(e,t,o){e.save(),e.translate(8,8),e.scale(2,2);let n=new Path2D(Ug);o&&(e.strokeStyle=ga,e.lineWidth=1.35,e.lineJoin="round",e.stroke(n)),e.fillStyle=t,e.fill(n,"evenodd"),e.restore()}function qr(e,t,o,n){e.beginPath(),e.arc(t,t,o,0,Math.PI*2),e.fillStyle=n,e.fill()}function jg(e,t){qr(e,Er,Gg,ga),qr(e,Er,Yg,xr[t]),e.strokeStyle="#fff",e.lineWidth=2.2,e.lineCap="round",e.lineJoin="round",e.beginPath(),zg[t](e),e.stroke()}function Wg(e,t){e.beginPath(),e.roundRect(0,0,Sr,Sr,Fg),e.fillStyle=t,e.fill()}var Vg=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${e}</text></svg>`)}`;function Xc(e,t){switch(e){case"original":return Vg(Ng[t]);case"hole":return Ar(o=>wr(o,xr[t],!0));case"bg":return Ar(o=>{Wg(o,xr[t]),wr(o,pa,!1)});case"dot":return Ar(o=>{wr(o,pa,!0),qr(o,Zc,Kg,ga),qr(o,Zc,Qg,xr[t])});case"badge":return Ar(o=>{wr(o,pa,!0),jg(o,t)})}}var Jo="bloom-chat-state-favicon",Zo="data-bloom-rel",ya="data-bloom-media",_c="bloom-parked-icon",Jg="/favicon.ico",tu=b({style:{type:"select",description:"How the tab icon shows the chat state.",options:$c,default:"bg"}}),rt=null,ou="",Tr=null,nu="",eu=new Map,va,ba=[],ru=()=>[...document.head.querySelectorAll(`link[rel~="icon"], link[${Zo}]`)];function Aa(){for(let e of ru())e.id!==Jo&&(e.hasAttribute(Zo)||(nu||=e.href,e.setAttribute(Zo,e.rel),e.setAttribute(ya,e.getAttribute("media")??"")),e.rel!==_c&&(e.rel=_c),e.media!=="not all"&&(e.media="not all"))}function Zg(){for(let e of ru()){let t=e.getAttribute(Zo);if(t==null)continue;e.rel=t;let o=e.getAttribute(ya);o?e.media=o:e.removeAttribute("media"),e.removeAttribute(Zo),e.removeAttribute(ya)}}function iu(){let e=document.getElementById(Jo);return e||(e=document.createElement("link"),e.id=Jo,e.rel="icon"),document.head.lastElementChild!==e&&document.head.append(e),e}function $g(e){if(e==="wait")return nu||Jg;let t=tu.store.style,o=`${t}:${e}`,n=eu.get(o);return n||eu.set(o,n=Xc(t,e)),n}function ha(e){if(e)return"rotate";let t=O();return rt&&t&&t!==ou&&(rt=null),rt==="error"?"error":rt==="done"?"done":t?"ready":"wait"}function Vo(e,t=!1){if(e===Tr&&!t)return;Tr=e;let o=iu(),n=$g(e);o.type=n.startsWith("data:image/png")?"image/png":"",o.href!==n&&(o.href=n)}function Xg(){va=new MutationObserver(()=>{Aa(),document.head.lastElementChild?.id!==Jo&&iu()}),va.observe(document.head,{childList:!0})}var au=p({name:"ChatStateFavicons",description:"Show the chat state in the tab icon: generating, done, draft ready or error.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"favicon",enabledByDefault:!0,startAt:"HostReady",settings:tu,start(){Aa(),Vo(ha(Q().generating),!0),Xg(),ba=[T.on("rise",()=>{rt=null,Vo("rotate")}),T.on("fall",({outcome:e})=>{rt=e==="done"||e==="error"?e:null,ou=O(),Vo(ha(!1))}),T.on("context",({migrated:e})=>{e||(rt=null)}),T.on("tick",({generating:e})=>{Aa(),Vo(ha(e))})]},stop(){for(let e of ba)e();ba=[],va?.disconnect(),document.getElementById(Jo)?.remove(),Zg(),Tr=null,rt=null},onSettingsChange(){Vo(Tr??"wait",!0)}});var it="data-bloom-invite",_g=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,su=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',eb={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${u.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${it}]`,`div:has(> [${it}]:only-child)`]},lu=b({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),Cr,wa=!1;function tb(e){if($(e))for(let t of document.querySelectorAll(`${su}, [${it}]`))!t.matches(su)||!_g.test(y(t.textContent??""))?t.removeAttribute(it):t.hasAttribute(it)||t.setAttribute(it,"")}var cu=p({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:lu,styles:()=>Ve(Object.entries(eb).flatMap(([e,t])=>lu.store[e]?t:[])),start(){wa=!0,ht().then(()=>{wa&&!Cr&&(Cr=B(tb))})},stop(){wa=!1,Cr?.(),Cr=void 0;for(let e of document.querySelectorAll(`[${it}]`))e.removeAttribute(it)}});var ob=new Set(["chatgpt","new chat","\u65B0\u804A\u5929"]);function nb(){let e=y(document.title.replace(/\s*[|–-]\s*ChatGPT$/i,""));return e&&!ob.has(e.toLowerCase())?e:null}function Et(e){return e?Se(e)?.title??Ql(e)??(e===v()?nb():null):null}var Sa="complete-toast",rb=1e3,Ea=b({keepUntilDismissed:{type:"boolean",description:"Don't auto-close the toast. Dismiss with \xD7, or by opening the chat.",default:!1},duration:{type:"slider",description:"Seconds before the toast closes. Ignored when Keep Until Dismissed is on.",min:0,max:20,default:6,unit:"s"}}),qa=null,xa=[];function ib(e){let t=Ho(e)[0];t?t.click():location.assign(`/c/${e}`)}function ab(e){qa=e,Vn({key:Sa,title:Et(e)??"ChatGPT",message:"Response ready",type:"success",onClick:()=>ib(e),onClose:()=>{qa=null},duration:Ea.store.keepUntilDismissed?0:Ea.store.duration*rb})}var uu=p({name:"CompleteToast",description:"Show a toast when a chat you left finishes answering. Click it to open that chat.",authors:["Bloom contributors"],tags:["chat"],icon:"check",enabledByDefault:!0,settings:Ea,start(){xa=[T.on("background",({conversationId:e})=>ab(e)),he(({id:e})=>e===qa&&et(Sa))]},stop(){for(let e of xa)e();xa=[],et(Sa)}});var no=`form:has(:is(${u.composerInput})), ${u.oldComposerForm}`,Mr='[class*="ComposerLayoutBody"]',Ca='[class*="ComposerLayoutRoot"]',sb='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',lb=`:is(${no}) ${Mr}, :is(${no}):not(:has(${Mr})) ${Ca}, :is(${no}):not(:has(${Mr})):not(:has(${Ca})) :is(${sb})`,cb='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',ub='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',db="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))";var mb="composer-fill",du=b({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function fb(){let{opacity:e,blur:t}=du.store;if(e>=100)return"";let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${db} ${e}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${t}px)!important;-webkit-backdrop-filter:blur(${t}px)!important`;return`:is(${cb}), :is(${no}){${o}}:is(${ub}){display:none!important}${lb}{${n}}:is(${no}):has(${Mr}) ${Ca}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${no}) :is(${u.composerInput}){background-color:transparent!important}`}function Ta(){for(let e of document.querySelectorAll(`[data-bloom="${mb}"]`))e.remove()}var mu=p({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:du,styles:fb,start(){Ta()},stop(){Ta()},onSettingsChange(){Ta()}});var pb=1200,gb=8e3,bb=150,hb=20,fu=6,La="continue where you left",yb=/message delivery timed out|please try again/i,pu=/waiting for the complete answer/i,gu=b({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:La,placeholder:La}}),Ma=[],Lr=0,$o=!1,Xo=0,io="",kr="",Ia=0,ao=!1,_o=!1,Ir=!0,ro="",Ba=0,Br=!1,vb=()=>gu.store.prompt.trim()||La;function bu(){return(_(u.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function hu(){let e=bu();return!e||pu.test(e)||!yb.test(e)?"":e}function Ab(){let e=bu();return e&&pu.test(e)?e:""}function wb(){let e=Gt()?.querySelectorAll(u.turn),t=e?.[e.length-1];return`${t?.getAttribute("data-turn-key")??""}:${t?.textContent?.length??0}`}function yu(e,t,o){if(o===Lr){if(Q().generating||O()!==e||t>=hb){ao=!1,Q().generating||(io="");return}Pn(),setTimeout(()=>yu(e,t+1,o),bb)}}function xb(e){let t=Lr;if(Q().generating||O()&&O()!==e){ao=!1,io="";return}fe(e),Br=!0,To(()=>{t===Lr&&yu(e,0,t)})}function vu(e){return e===io||Xo>=fu||Q().generating||O()?!1:(io=e,Xo+=1,ao=!0,xb(vb()),!0)}function Sb(){if($o||ao||_o)return;let e=Date.now(),t=hu();if(t){if(ro="",t!==kr){kr=t,Ia=e;return}if(e-Ia<pb)return;vu(`${v()??""}:${t}`);return}if(kr="",!Ab()){Ir=!0,ro="";return}if(!Ir||!Q().generating||O())return;let n=`${v()??""}:${wb()}`;if(n!==ro){ro=n,Ba=e;return}if(e-Ba<gb||Xo>=fu)return;let r=Ut();r&&(_o=!0,r.click())}function ka(){Lr+=1,$o=!1,Xo=0,io="",kr="",Ia=0,ao=!1,_o=!1,Ir=!0,ro="",Ba=0,Br=!1}var Au=p({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:gu,start(){ka(),Ma=[T.on("rise",()=>{$o=!1,io="",ao=!1,Br&&(Br=!1,Ir=!1,ro="")}),T.on("fall",({outcome:e})=>{if(_o){_o=!1,e==="left"?$o=!0:vu(`${v()??""}:stall`);return}(e==="stopped"||e==="left")&&($o=!0),e==="done"&&!hu()&&(Xo=0)}),T.on("context",({migrated:e})=>{e||ka()}),T.on("tick",Sb)]},stop(){for(let e of Ma)e();Ma=[],ka()}});var ze=L("bloom-csi-"),Eb=256,qb=160,Or=1,wu=4,Tb=.1,Cb=.0015,Mb=250;function kb(e){return new Promise((t,o)=>{let n=new FileReader;n.onload=()=>t(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(e)})}function Lb(e){return new Promise((t,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=e})}function Ib(e,t){let o=Math.max(1/e.naturalWidth,1/e.naturalHeight)*t.zoom,n=1/(2*e.naturalWidth*o),r=1/(2*e.naturalHeight*o);return{zoom:t.zoom,x:ue(t.x,n,1-n),y:ue(t.y,r,1-r)}}function xu(e,t,o){let n=e.width,r=e.getContext("2d");if(!r)return;let i=Math.max(n/t.naturalWidth,n/t.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(t,n/2-o.x*t.naturalWidth*i,n/2-o.y*t.naturalHeight*i,t.naturalWidth*i,t.naturalHeight*i)}function Bb(e,t){let o=s("canvas");return o.width=o.height=Eb,xu(o,e,t),o.toDataURL("image/png")}function Su(e){let t=null,o={x:V.store.cropX,y:V.store.cropY,zoom:V.store.cropZoom},n,r=s("canvas",{class:ze("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=qb*devicePixelRatio;let i=s("div",{class:`bloom-muted ${ze("status")}`}),a=s("div",{class:ze("zoom")}),c=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(h,A=!0){t&&(o=Ib(t,h),xu(r,t,o),A&&(clearTimeout(n),n=setTimeout(()=>{t&&(V.store.cropX=o.x,V.store.cropY=o.y,V.store.cropZoom=o.zoom,V.store.avatarUrl=Bb(t,o))},Mb)))}function d(){a.replaceChildren($n(o.zoom,Or,wu,Tb,"\xD7",h=>l({...o,zoom:h})))}async function m(h,A){i.textContent="";try{t=await Lb(h),A&&(V.store.avatarSource=h,o={x:.5,y:.5,zoom:Or}),e.classList.add(ze("has-image")),d(),l(o,A)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let f=h=>{h?.type.startsWith("image/")&&kb(h).then(A=>m(A,!0))};c.addEventListener("change",()=>f(c.files?.[0])),r.addEventListener("wheel",h=>{t&&(h.preventDefault(),l({...o,zoom:ue(o.zoom*(1-h.deltaY*Cb),Or,wu)}),d())},{passive:!1}),r.addEventListener("pointerdown",h=>{if(!t)return;r.setPointerCapture(h.pointerId);let A={...o},D=r.getBoundingClientRect(),Te=k=>{if(!t)return;let ne=Math.max(D.width/t.naturalWidth,D.height/t.naturalHeight)*o.zoom;l({...o,x:A.x-(k.clientX-h.clientX)/(t.naturalWidth*ne),y:A.y-(k.clientY-h.clientY)/(t.naturalHeight*ne)})};r.addEventListener("pointermove",Te),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",Te),{once:!0})});let E=s("div",{class:ze("cropper"),attrs:{tabindex:"0"},on:{paste:h=>f([...h.clipboardData?.files??[]].find(A=>A.type.startsWith("image/"))),dragover:h=>h.preventDefault(),drop:h=>{h.preventDefault(),f(h.dataTransfer?.files[0])}}},s("div",{class:ze("stage")},r),s("div",{class:ze("controls")},Do("",h=>h.trim()&&void m(h.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:ze("buttons")},F("Choose file",()=>c.click()),F("Reset crop",()=>{l({x:.5,y:.5,zoom:Or}),d()}),F("Clear",()=>{t=null,e.classList.remove(ze("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),V.store.avatarUrl="",V.store.avatarSource=""},"danger")),a,i,c));return e.append(E),V.store.avatarSource&&m(V.store.avatarSource,!1),()=>{clearTimeout(n),e.replaceChildren()}}var Eu=`/*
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
`;var en="data-bloom-csi-avatar",Oa="data-bloom-csi-sized",Mu="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",Pb=32,V=b({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:e=>Su(e)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),qu=[];function ku(e){e.removeAttribute(en),e.removeAttribute(Oa)}function Tu(e){return(V.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${e}]`)])}function Cu(e=[]){if(!$(e))return;let t=V.store.displayName.trim()||null,o=!!V.store.avatarUrl,n=new Set(t?Tu("name"):[]);for(let i of document.querySelectorAll(Mu))n.has(i)||pt(i,null);for(let i of n)pt(i,t);let r=new Set(o?Tu("avatar"):[]);for(let i of document.querySelectorAll(`[${en}]`))r.has(i)||ku(i);for(let i of r)i.hasAttribute(en)||i.setAttribute(en,""),i.toggleAttribute(Oa,!i.closest('[role="menu"]'))}function Rb(){let e=V.store.avatarUrl;return e?`:root{--bloom-csi-url:url("${e.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${V.store.avatarSize}px}:is(${u.rail}, ${u.oldRail}) [${Oa}]{--bloom-csi-size:${Pb}px}`:""}var Lu=p({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:V,styles:()=>`${Rb()}
${Eu}`,start(){qu=[Be(),B(Cu)]},stop(){for(let e of qu)e();for(let e of document.querySelectorAll(`[${en}]`))ku(e);for(let e of document.querySelectorAll(Mu))pt(e,null)},onSettingsChange(){Cu()}});var so=L("bloom-greeting-"),Iu=30,Bu=100;function Ou(e){let t=-1,o=s("textarea",{class:`bloom-input ${so("input")}`,attrs:{maxlength:String(Bu),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=F("Add",i),r=s("div",{class:so("list")});function i(){let l=o.value.trim().slice(0,Bu);if(!l)return;let d=[...R.store.greetings];t>=0?d[t]=l:d.length<Iu&&d.push(l),R.store.greetings=d,t=-1,o.value="",a()}function a(){let{greetings:l}=R.store;n.textContent=t>=0?"Save":"Add",n.disabled=t<0&&l.length>=Iu,r.replaceChildren(...l.length?l.map((d,m)=>s("div",{class:so("row",m===t?"row-editing":"row-idle")},s("div",{class:so("text"),text:d}),G("edit","Edit",()=>{t=m,o.value=d,o.focus(),a()}),G("trash","Delete",()=>{R.store.greetings=l.filter((f,E)=>E!==m),t===m&&(t=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),e.append(s("div",{class:so("editor")},r,s("div",{class:so("form")},o,n))),a();let c=Nt((l,d)=>l==="GreetingCustomizer"&&d==="greetings"&&a());return()=>{c(),e.replaceChildren()}}var Pu=`/*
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
`;var Rr="data-bloom-greeting",Hb=1e3,Nb=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],R=b({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:e=>Ou(e)},greetings:{type:"custom",default:Nb},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),Pr,Ru=[],Pa,rn=()=>Ft()&&!ke(),Ub=e=>e.replaceAll(/\s*\n\s*/g," ").trim(),Hu=()=>R.store.greetings.filter(e=>typeof e=="string"&&e.trim());function an(){let e=Hu();if(e.length)if(R.store.order==="random"&&e.length>1){let t=R.store.lastRandom;for(;t===R.store.lastRandom;)t=Math.floor(Math.random()*e.length);R.store.lastRandom=t,R.store.index=t}else R.store.index=(R.store.index+1)%e.length}function Fb(){return rn()&&be()?_(u.homeHeading):null}function tn(){for(let e of document.querySelectorAll(`[${Rr}]`))e.removeAttribute(Rr),pt(e,null)}function on(){for(let e of document.querySelectorAll("[data-bloom-placeholder]"))e.removeAttribute("data-bloom-placeholder")}function Du(e){let t=be(),o=Ub(e);if(!t||!o||O(t)){on();return}t.getAttribute("data-bloom-placeholder")!==o&&t.setAttribute("data-bloom-placeholder",o)}function nn(){let e=Hu(),t=Gn(),o=rn();if(!e.length||!t&&!o){tn(),on();return}if(t){tn(),Du(e[0]??"");return}let n=Fb();n?((R.store.index<0||R.store.index>=e.length)&&an(),n.setAttribute(Rr,""),pt(n,e[Math.max(0,R.store.index)%e.length]??"")):tn(),R.store.heroOnlyOutsideProject?on():Du(e[Math.max(0,R.store.index)%e.length]??"")}function Ra(){clearInterval(Pr),Pr=void 0,R.store.mode==="interval"&&rn()&&(Pr=setInterval(()=>{an(),nn()},R.store.intervalSec*Hb))}function Gb(e){R.store.mode!=="manual"||!(e.target instanceof Element)||!e.target.closest(`[${Rr}]`)||getSelection()?.toString()||(an(),nn())}function Yb(){rn()&&R.store.mode==="refresh"&&an(),Ra(),nn()}var Nu=p({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:R,styles:Pu,start(){tn(),on(),Pa=new AbortController,document.addEventListener("click",Gb,{signal:Pa.signal}),rn()&&R.store.mode==="refresh"&&an(),Ra(),Ru=[B(e=>$(e)&&nn()),he(Yb)]},stop(){Pa?.abort();for(let e of Ru)e();clearInterval(Pr),tn(),on()},onSettingsChange(e){(e==="mode"||e==="intervalSec")&&Ra(),nn()}});var sn=L("bloom-history-"),Da=10,Kb=3e3;function Ha(e,t){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:sn("list")}),c=s("div",{class:sn("pager")}),l,d=F("Clear all",()=>{if(!l){d.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,d.textContent="Clear all"},Kb);return}clearTimeout(l),l=void 0,d.textContent="Clear all",ln([])},"danger");function m(){let E=[...qt.store.entries].toReversed(),h=o.trim().toLowerCase(),A=h?E.filter(Z=>Z.toLowerCase().includes(h)):E,D=Math.max(1,Math.ceil(A.length/Da));n=Math.min(n,D-1);let Te=A.slice(n*Da,(n+1)*Da).map(Z=>s("div",{class:sn("row")},s("button",{class:sn("text",r.has(Z)?"text-open":"text-closed"),text:Z,title:r.has(Z)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(Z)||r.add(Z),m()}}}),t&&G("edit","Use",()=>t(Z)),G("copy","Copy",()=>void wn(Z)),G("trash","Delete",()=>ln(qt.store.entries.filter(ei=>ei!==Z)))));a.replaceChildren(...Te.length?Te:[s("div",{class:"bloom-muted",text:h?"No matching prompts.":"No saved prompts yet."})]),c.replaceChildren(s("span",{class:"bloom-muted",text:`${A.length} ${h?"matching":"saved"} \xB7 page ${n+1} of ${D}`}),F("Previous",()=>{n--,m()}),F("Next",()=>{n++,m()}),d);let[k,ne]=c.querySelectorAll("button");k.disabled=n===0,ne.disabled=n>=D-1,d.disabled=!E.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),e.append(s("div",{class:sn("manager")},i,a,c)),m();let f=Nt((E,h)=>E==="InputHistory"&&h==="entries"&&m());return()=>{f(),clearTimeout(l),e.replaceChildren()}}var Uu=`/*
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
`;var je=L("bloom-history-"),zb=2e3,qt=b({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:e=>Ha(e)},entries:{type:"custom",default:[]}}),Y=null,Na={text:"",at:0},Pe=null,at=null,Ua,co=()=>qt.store.entries.filter(e=>typeof e=="string");function ln(e){qt.store.entries=e.slice(-qt.store.maxEntries)}function Fa(e){let t=e.trim();if(!t)return;let o=Date.now();t===Na.text&&o-Na.at<zb||(Na={text:t,at:o},ln([...co().filter(n=>n!==t),t]))}function Fu(e){e.preventDefault()}function jb(){let e=s("button",{class:je("hud-count"),attrs:{type:"button"},on:{mousedown:Fu,click:Zb}}),t=s("button",{class:je("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Fu,click:Wb}});return s("div",{class:`bloom-root ${je("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},e,t)}function Gu(e,t){let o=be();if(!o||at)return;Pe??=jb();let n=`${e+1} / ${t}`,r=Pe.querySelector(`.${je("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();Pe.style.left=`${i.left+i.width/2}px`,Pe.style.top=`${i.top}px`,Pe.isConnected||document.body.append(Pe)}function lo(){Y=null,Pe?.remove()}function Wb(){Y&&fe(Y.draft),lo(),be()?.focus()}function Yu(e){let t=co();if(!Y)return;let o=t[e];Y.index=e,Y.shown=o,fe(o),Gu(t.length-1-e,t.length)}function Vb(e){let t=co();if(!t.length)return!1;if(!Y){if(e===1)return!1;Y={index:t.length,draft:O(),shown:""}}let o=Y.index+e;return o<0?!0:o>=t.length?(fe(Y.draft),lo(),!0):(Yu(o),!0)}function Jb(e){let t=co().indexOf(e);cn(),!(t<0)&&(Y??={index:t,draft:O(),shown:""},Yu(t),be()?.focus())}function cn(){if(!at)return;at.release(),at.controller.abort(),at.root.remove(),at=null;let e=co();Y&&e[Y.index]===Y.shown?Gu(e.length-1-Y.index,e.length):Y=null}function Zb(){if(at)return;Pe?.remove();let e=s("div",{class:je("dialog-body")}),t=s("div",{class:`bloom-root ${je("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&cn()}},s("div",{class:je("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:je("dialog-header")},s("h2",{class:je("dialog-title"),text:"Input history"}),G("close","Close",cn)),e));t.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),cn())},{capture:!0,signal:o.signal}),ye(t),at={root:t,release:Ha(e,Jb),controller:o},e.querySelector("input")?.focus()}function Ku(e){return bt(e)?e:e instanceof HTMLElement?e.closest(u.composerInput):null}function $b(){if(be()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let t of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(t instanceof HTMLElement)||t.closest("[data-bloom]"))continue;let o=getComputedStyle(t);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function Xb(e){if(e.isComposing||e.key==="Process"||e.keyCode===229)return;let t=Ku(e.target);if(!t)return;if(e.key==="Enter"&&!e.shiftKey){Fa(O(t)),lo();return}if(e.key==="Escape"&&Y){fe(Y.draft),lo(),e.preventDefault(),e.stopPropagation();return}if(e.key!=="ArrowUp"&&e.key!=="ArrowDown"||e.ctrlKey||e.metaKey||e.shiftKey||$b())return;let o=tl(t),n=e.key==="ArrowUp";!e.altKey&&!(n?o.first:o.last)||!n&&!Y||Vb(n?-1:1)&&(e.preventDefault(),e.stopPropagation())}function _b(e){Y&&Ku(e.target)&&O()!==Y.shown.trim()&&lo()}function eh(e){e.target instanceof Element&&e.target.closest(u.sendButton)&&Fa(O())}var Qu=p({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:qt,styles:Uu,start(){for(let t of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))t.remove();Pe=null,Ua=new AbortController;let{signal:e}=Ua;document.addEventListener("keydown",Xb,{capture:!0,signal:e}),document.addEventListener("input",_b,{capture:!0,signal:e}),document.addEventListener("click",eh,{capture:!0,signal:e}),document.addEventListener("submit",()=>Fa(O()),{capture:!0,signal:e})},stop(){Ua?.abort(),cn(),lo();for(let e of document.querySelectorAll('[data-bloom="history-hud"]'))e.remove();Pe=null},onSettingsChange(e){e==="maxEntries"&&ln(co())}});var zu=`/*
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
`;var oh=1500,nh=5e3,rh=2e3,$u=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],uo=b({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:$u,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),Dr=new Map,Ga=new Set,Xu=0,Hr,ju=[],Wu="",Nr=new Map;function _u(e,t){Dr.get(e)!==t&&(Dr.set(e,t),clearTimeout(Hr),Hr=setTimeout(ed,rh))}function ed(){let e={...uo.store.stamps,...Object.fromEntries(Dr)};uo.store.stamps=Object.fromEntries(Object.entries(e).toSorted((t,o)=>o[1]-t[1]).slice(0,oh))}function ih(e){let t=Se(v())?.times;for(let o=e.length-1;o>=0;o--){let n=Dr.get(e[o])??t?.get(e[o])??uo.store.stamps[e[o]];if(n)return n}return null}var ah=()=>Q().generating||Date.now()-Xu<nh;function Ka(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function td(){let e=uo.store.sourceTimeZone;if(!e||e==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:e}),e}catch{return"UTC"}}function od(e,t){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(e)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function nd(e){return Date.UTC(e.y,e.m-1,e.d,e.h,e.mi,e.s)}function Vu(e,t){let o=e;for(let n=0;n<4;n++){let r=e-nd(od(o,t));if(r===0)return o;o+=r}return o}function sh(e,t){if(t==="UTC")return e;let o=(e%1e3+1e3)%1e3,n=e-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=Vu(i,t),c=3600*1e3,l=Number.POSITIVE_INFINITY;for(let d of[-c,0,c]){let m=a+d;nd(od(m,t))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:Vu(i+c,t)+o}function lh(e,t){let o=td();return t||o==="UTC"?e:sh(e,o)}function Ya(e,t){return new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e)}function ch(e){let t=Ka(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:t};if(Ya(e,t)===Ya(o,t))return new Intl.DateTimeFormat(void 0,n).format(e);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric"}).format(a),i=r(e)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(e)}function uh(e,t){let o=new Date(t).toLocaleString(void 0,{timeZone:Ka()}),n=td();if(n==="UTC"||t===e)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(e);return`${$u.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function dh(e){let t=Yt(e)??e.getAttribute("data-message-author-role")??e.closest(u.turn)?.getAttribute("data-turn")??e.querySelector(u.authorRole)?.getAttribute("data-message-author-role");if(wi(t))return t;let o=Lo(e).at(-1);return Se(v())?.chain.find(n=>n.id===o)?.role??null}var Ju='[class*="group/activity-header"]';function mh(e){let t=e.parentElement;if(!t)return null;let o=e.closest(u.turn);return o&&t!==o&&!o.contains(t)?null:t}function fh(e){let t=e;for(let o=0;o<8&&t;o++){let n=mh(t);if(!n)return null;let r=[...n.children],i=r.indexOf(t);for(let a=i-1;a>=0;a--){let c=r[a],l=c.matches(Ju)?c:c.querySelector(Ju);if(l)return l;if(c.matches(u.searchUnit)||c.querySelector(u.searchUnit))return null}if(n===t.closest(u.turn))return null;t=n}return null}function ph(e){let t=e.parentElement;for(let o=0;o<4&&t;o++){if(t.classList.contains("flex-col"))return t;t=t.parentElement}return e.parentElement??e}function gh(e,t){if(t==="assistant"){let o=fh(e);if(o)return ph(o)}return e}function Zu(e){return e.querySelector(':scope > time[data-bloom="timestamp"]')}function bh(e,t){let o=`${e}:${t}`,n=Nr.get(o);if(n)return n;let r=lh(e,t),i={instant:r,text:ch(r)};return Nr.set(o,i),i}function hh({unit:e,role:t,target:o},n,r){let i=Lo(e);if(!i.length||!Ue(e)||e.querySelector("time:not([data-bloom])"))return;if(!n){Zu(e)?.remove();return}let a=ih(i),c=!1;if(!a&&ah()){a=Date.now();let E=i.at(-1);Ga.add(E),_u(E,a),c=!0}else a&&Ga.has(i.at(-1))&&(c=!0);if(t==="assistant"&&r?.contains(e))return;let l=o.querySelector('time[data-bloom="timestamp"]')??Zu(e);if(!a||uo.store.hideOwnMessages&&t==="user"){l?.remove();return}let{instant:d,text:m}=bh(a,c);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let f=s("time",{class:`bloom-timestamp bloom-timestamp-${t??"assistant"}`,text:m,title:uh(a,d),attrs:{"data-bloom":"timestamp",datetime:new Date(d).toISOString()}});l&&l.replaceWith(f),(f.parentElement!==o||f!==o.firstElementChild)&&o.prepend(f)}var un=Je(()=>{let e=Ya(Date.now(),Ka());e!==Wu&&(Nr.clear(),Wu=e);let t=Q().generating?[...document.querySelectorAll(u.turn)].at(-1):void 0,o=Bo().map(r=>{let i=dh(r);return{unit:r,role:i,target:gh(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)hh(r,n.get(r.target)===r.unit,t)}),rd=p({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:uo,styles:zu,start(){ju=[B(e=>$(e)&&un()),X.on("conversation",un),X.on("message-time",({messageId:e,time:t})=>{Ga.delete(e),_u(e,t),un()}),T.on("fall",()=>{Xu=Date.now(),un()})]},stop(){for(let e of ju)e();Hr&&(clearTimeout(Hr),ed());for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove()},onSettingsChange(e){if(e!=="stamps"){Nr.clear();for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove();un()}}});var yh=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],vh=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],id=b({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),ad=p({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:id,styles:()=>Ve([...yh,...id.store.hideDictationSettings?vh:[]])});var Tt="data-bloom-share",Ah=/^\/g\/g-p-/,wh=/^(?:share|分享)$/i,xh=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],Sh=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${Tt}="project"]`],Qa=b({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),Ur,za=!1;function Eh(e){if(!$(e))return;let t=Ah.test(location.pathname)&&!v();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${Tt}]`))!t||!wh.test(y(o.textContent??""))?o.removeAttribute(Tt):o.hasAttribute(Tt)||o.setAttribute(Tt,"project")}var sd=p({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:Qa,styles:()=>Ve([...Qa.store.hideShareChat?xh:[],...Qa.store.hideShareProject?Sh:[]]),start(){za=!0,ht().then(()=>{za&&!Ur&&(Ur=B(Eh))})},stop(){za=!1,Ur?.(),Ur=void 0;for(let e of document.querySelectorAll(`[${Tt}]`))e.removeAttribute(Tt)}});var ld='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',qh='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',Th="[data-bloom-profile-plan]",cd="visibility:hidden!important;user-select:none!important",dd=b({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function Ch(){let{hideUsername:e,hideEmail:t,enlargePlan:o,alignPlanWithAvatar:n}=dd.store,r=[];return e&&r.push(n?`:is(${ld}){display:none!important}`:`:is(${ld}){${cd}}`),t&&r.push(`:is(${qh}){${cd}}`),e&&o&&r.push(`${Th}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var ud,md=p({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:dd,styles:Ch,start(){ud=Be()},stop(){ud?.()}});var Mh="model-switcher-dropdown-button",ja="data-selected-reasoning-effort",Fr="ArrowLeft",fd=e=>e.startsWith("model-switcher-")&&e!==Mh?e.slice(15):"",dn=(e,t)=>e.id===t.id||!!e.label&&e.label===t.label;function pd(){let e=te();return(e&&_(u.modelTrigger,e))??_(u.modelTrigger)}function Re(){let e=pd();if(!e)return null;let t=e.getAttribute("aria-expanded")==="true",o=e.getAttribute(ja),n=o&&t?"":y(e.innerText),r=o||fd(e.getAttribute("data-testid")??"")||n;return r?{id:r,label:n||r}:null}function kh(e){return[...document.querySelectorAll(u.modelItem)].find(t=>{let o=fd(t.getAttribute("data-testid")??""),n=y(t.textContent??"");return o===e.id||n===e.label||n===e.id})??null}function Lh(e){let t=e.querySelector("[role=slider]"),o=Number(t?.getAttribute("aria-valuenow")),n=Number(t?.getAttribute("aria-valuemax"));o<=0?Fr="ArrowRight":o>=n&&(Fr="ArrowLeft"),e.focus(),e.dispatchEvent(new KeyboardEvent("keydown",{key:Fr,code:Fr,bubbles:!0,cancelable:!0}))}function Wa(e){let t=Re(),o=pd();if(t&&dn(t,e))return o?.hasAttribute(ja)&&o.getAttribute("aria-expanded")==="true"&&document.querySelector("[role=menu]")?.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!0;if(o?.hasAttribute(ja)){let r=document.querySelector(u.effortSlider);return r?Lh(r):o.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,button:0,pointerType:"mouse",isPrimary:!0})),!1}let n=kh(e);if(n){n.click();let r=Re();return!!r&&dn(r,e)}return o?.getAttribute("aria-expanded")!=="true"&&o?.click(),!1}var gd=`/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

.bloom-queue-tray {
    position: fixed;
    z-index: var(--bloom-z-tray);
    display: flex;
    flex-direction: column;
    max-height: 40vh;
    padding: 0.375rem;
    border: 1px solid var(--bloom-border);
    border-radius: 1.25rem;
    background: var(--bloom-surface);
    box-shadow: var(--bloom-shadow);
    contain: content;
}

.bloom-queue-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-inline: 0.5rem;
}

.bloom-queue-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    min-height: 1.75rem;
    color: var(--bloom-fg-2);
    font-size: 0.8125rem;
    font-weight: 500;
}

.bloom-queue-toggle .bloom-icon {
    transition: transform 0.15s ease;
}

.bloom-queue-collapsed .bloom-queue-toggle .bloom-icon {
    transform: rotate(-90deg);
}

.bloom-queue-tip {
    margin-inline-start: auto;
    color: var(--bloom-fg-3);
    font-size: 0.75rem;
}

.bloom-queue-list {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    overflow-y: auto;
    list-style: none;
}

.bloom-queue-collapsed .bloom-queue-list {
    display: none;
}

.bloom-queue-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.375rem 0.375rem 0.75rem;
    border-radius: 0.875rem;
    cursor: grab;
    user-select: none;
}

.bloom-queue-row:hover {
    background: var(--bloom-hover);
}

.bloom-queue-dragging {
    position: relative;
    z-index: 1;
    background: var(--bloom-surface-2);
    box-shadow: var(--bloom-shadow);
    cursor: grabbing;
}

.bloom-queue-text {
    display: -webkit-box;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: pre-wrap;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow-wrap: anywhere;
}

.bloom-queue-editor {
    flex: 1;
    min-height: 3.5rem;
    resize: vertical;
}

.bloom-queue-model {
    flex: none;
    max-width: 8rem;
    padding: 0.125rem 0.5rem;
    overflow: hidden;
    border-radius: 999px;
    background: var(--bloom-hover);
    color: var(--bloom-fg-2);
    font-size: 0.75rem;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.bloom-queue-actions {
    display: flex;
    flex: none;
}
`;var J=L("bloom-queue-"),Bh=6,Oh=8,le=null,mn="",mo=!1,fo=!1;function Va(e,t,o){let n=G(e,t,r=>{r.stopPropagation(),o()});return n.removeAttribute(N),n.addEventListener("mouseenter",()=>bd(t)),n.addEventListener("mouseleave",()=>bd("")),n}function bd(e){let t=le?.querySelector(`.${J("tip")}`);t&&(t.textContent=e)}function Ph(e,t,o,n){fo=!0;let r=s("textarea",{class:`bloom-input ${J("editor")}`,attrs:{"aria-label":"Edit queued message"}});r.value=o;let i=new AbortController,a=c=>{i.abort(),fo=!1,mn="",c?n.edit(t,r.value):r.replaceWith(s("div",{class:J("text"),text:o}))};addEventListener("keydown",c=>{if(!(c.target!==r||c.isComposing)){if(c.key==="Enter"&&!c.shiftKey)a(!0);else if(c.key==="Escape")a(!1);else return;c.preventDefault(),c.stopImmediatePropagation()}},{capture:!0,signal:i.signal}),r.addEventListener("keydown",c=>c.stopPropagation(),{signal:i.signal}),r.addEventListener("blur",()=>a(!0),{signal:i.signal}),e.querySelector(`.${J("text")}`)?.replaceWith(r),r.focus(),r.setSelectionRange(r.value.length,r.value.length)}function Rh(e,t,o){e.addEventListener("pointerdown",n=>{if(n.button!==0||n.target.closest("button, textarea"))return;let r=e.parentElement;if(!r)return;let i=!1,a=l=>{!i&&Math.abs(l.clientY-n.clientY)<Bh||(i||(i=fo=!0,e.classList.add(J("dragging"))),e.style.transform=`translateY(${l.clientY-n.clientY}px)`)},c=l=>{if(removeEventListener("pointermove",a),!i)return;fo=!1,mn="";let m=[...r.children].filter(f=>f!==e).filter(f=>f.getBoundingClientRect().top+f.getBoundingClientRect().height/2<l.clientY).length;o.move(t,m)};addEventListener("pointermove",a),addEventListener("pointerup",c,{once:!0})})}function Dh(e,t,o,n){let r=s("li",{class:J("row")},s("div",{class:J("text"),text:e.text}),n&&e.label?s("span",{class:J("model"),title:e.label,text:e.label}):null,s("div",{class:J("actions")},Va("trash","Remove from queue",()=>o.remove(t)),Va("edit","Edit",()=>Ph(r,t,e.text,o)),Va("send","Send now",()=>o.sendNow(t))));return Rh(r,t,o),r}function Hh(e){if(!le)return;let t=e.getBoundingClientRect();le.style.left=`${t.left}px`,le.style.width=`${t.width}px`,le.style.bottom=`${innerHeight-t.top+Oh}px`}function Ja(){le?.remove(),le=null,mn="",fo=!1}function Ct(e,t,o=!0){let n=te();if(!e.length||!ft(n)){Ja();return}le||(le=s("div",{class:`bloom-root ${J("tray")}`,attrs:{"data-bloom":"queue"}},s("div",{class:J("header")},s("button",{class:J("toggle"),attrs:{type:"button","aria-expanded":String(!mo)},on:{click:a=>{mo=!mo,le?.classList.toggle(J("collapsed"),mo),a.currentTarget.setAttribute("aria-expanded",String(!mo))}}},s("span",{class:J("count")}),C("chevron")),s("span",{class:J("tip")})),s("ol",{class:J("list")})),le.classList.toggle(J("collapsed"),mo),document.body.append(le)),Hh(n);let r=JSON.stringify([o,...e.map(a=>[a.text,o?a.label:""])]);if(fo||r===mn)return;mn=r;let i=le.querySelector(`.${J("count")}`);i&&(i.textContent=An(e.length,"Queued message")),le.querySelector(`.${J("list")}`)?.replaceChildren(...e.map((a,c)=>Dh(a,c,t,o)))}var Qr=new q("PromptQueue"),Nh=8,pn=150,Gr=20,Uh=300,De="BloomPromptQueue",$a="BloomPromptQueueClaim",hd="BloomPromptQueueTab",Fh=4e3,re=b({replacePending:{type:"boolean",description:"Enter replaces the last queued message instead of adding another.",default:!1},showQueueMode:{type:"boolean",description:"Show the model that was selected when each message was queued.",default:!0},stickyOnNavigate:{type:"boolean",description:"Keep the selected model when switching chats.",default:!0},persistAcrossRefresh:{type:"boolean",description:"Restore unsent queued messages in this browser after a refresh. Other tabs show the same queue; only one of them sends it.",default:!0}}),He=new Map,fn=!1,Mt=null,po,yd=[],st=null,Lt=!1,gn,Yr="draft",bn=()=>v()??Yr,ce=()=>He.get(bn())??[],Xa=e=>({id:e.model||e.label,label:e.label||e.model});function Gh(e){return typeof e=="string"?e.trim()?{text:e,model:"",label:""}:null:!P(e)||typeof e.text!="string"||!e.text.trim()?null:{text:e.text,model:typeof e.model=="string"?e.model:"",label:typeof e.label=="string"?e.label:""}}function _a(){let e=sessionStorage.getItem(hd);if(e)return e;let t=globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random()}`;return sessionStorage.setItem(hd,t),t}function wd(){let e=Me(localStorage.getItem($a)??"");return!P(e)||typeof e.tab!="string"||typeof e.at!="number"||typeof e.key!="string"?null:{tab:e.tab,at:e.at,key:e.key}}function xd(){let e={tab:_a(),at:Date.now(),key:bn()};try{localStorage.setItem($a,JSON.stringify(e))}catch(t){Qr.warn("Could not claim the queue",t)}}function Yh(){let e=wd();if(e?.tab===_a())try{localStorage.setItem($a,JSON.stringify({...e,at:Date.now()}))}catch(t){Qr.warn("Could not refresh the queue claim",t)}}function Kh(){let e=wd();return!e||e.tab===_a()||e.key!==bn()?!0:Date.now()-e.at<=Fh?!1:(xd(),!0)}function Qh(){return Object.fromEntries([...He].filter(([e])=>e!==Yr))}function Za(e){let t=typeof e=="string"?Me(e):e;if(!P(t))return!1;let o=!1;for(let[n,r]of Object.entries(t)){if(!Array.isArray(r))continue;let i=r.map(Gh).filter(a=>a!=null);i.length&&(He.set(n,i),o=!0)}return o}function zh(){if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(De),ni(De);return}Za(sessionStorage.getItem(De))||Za(Rt(De))&&Kr()}function Kr(){try{if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(De),ni(De);return}let e=Qh();sessionStorage.setItem(De,JSON.stringify(e)),Dt(De,e)}catch(e){Qr.warn("Could not save the queue",e)}}function jh(e){if(!(e.key!==De||!re.store.persistAcrossRefresh||e.newValue==null)){He.clear(),Za(e.newValue);try{sessionStorage.setItem(De,e.newValue)}catch(t){Qr.warn("Could not mirror the queue",t)}Ct(ce(),go,re.store.showQueueMode)}}function kt(e){e.length?He.set(bn(),e):He.delete(bn()),xd(),Kr(),Ct(ce(),go,re.store.showQueueMode)}function Wh(e){if(!e.model&&!e.label)return!0;let t=Re();return t?dn(t,Xa(e)):!0}function Sd(e,t=0){t>=Gr||Q().generating||O()!==e||(Pn(),setTimeout(()=>Sd(e,t+1),pn))}function Vh(e,t){let o=e??st;if(!o||!t.model&&!t.label||dn(o,Xa(t))){Lt=!1;return}re.store.stickyOnNavigate&&(st=o),clearTimeout(gn),gn=setTimeout(()=>qd(o),pn)}function hn(e,t=0,o=Re()){if(Q().generating||O()){t<Gr&&setTimeout(()=>hn(e,t+1,o),pn);return}if(!Wh(e)&&t<Gr){Lt=!0,Wa(Xa(e)),setTimeout(()=>hn(e,t+1,o),pn);return}fe(e.text),To(()=>Sd(e.text)),Vh(o,e)}function vd(){if(Mt!=null){let o=Mt;Mt=null,hn(o);return}if(!fn||Q().generating||O())return;if(!Kh()){fn=!1;return}let[e,...t]=ce();e!=null&&(fn=!1,kt(t),hn(e))}function Ed(e){let t=ce(),o=t[e];if(o!=null){if(kt(t.filter((n,r)=>r!==e)),!Q().generating){hn(o);return}Mt=o,Ut()?.click()}}var go={remove:e=>kt(ce().filter((t,o)=>o!==e)),edit:(e,t)=>kt(t.trim()?ce().map((o,n)=>n===e?{...o,text:t}:o):ce().filter((o,n)=>n!==e)),sendNow:Ed,move(e,t){let o=[...ce()],[n]=o.splice(e,1);n&&(o.splice(t,0,n),kt(o))}};function Jh(e){let t=Re(),o={text:e,model:t?.id??"",label:t?.label??""},n=ce();return re.store.replacePending&&n.length?(kt([...n.slice(0,-1),o]),!0):n.length>=Nh?!1:(kt([...n,o]),!0)}function Zh(e){if(e.key!=="Enter"||e.shiftKey||e.isComposing||!bt(e.target)||!Q().generating)return;let t=O(e.target);if(e.preventDefault(),e.stopImmediatePropagation(),e.altKey){if(!t)return;let o=Re();fe(""),Mt={text:t,model:o?.id??"",label:o?.label??""},Ut()?.click();return}if(!t){ce().length&&Ed(0);return}Jh(t)&&fe("")}function $h(){if(Lt||!re.store.stickyOnNavigate)return;let e=Re();e&&(st=e)}function qd(e){Lt=!0;let t=0,o=()=>{if(Wa(e)||t>=Gr){Lt=!1;return}t++,gn=setTimeout(o,pn)};clearTimeout(gn),o()}function Xh(){re.store.stickyOnNavigate&&st&&qd(st)}function Ad(e){let{target:t}=e;!(t instanceof Element)||Lt||t.closest(`${u.modelTrigger}, ${u.modelItem}`)&&setTimeout($h,Uh)}var Td=p({name:"PromptQueue",description:"Press Enter while ChatGPT is answering to queue your next message. Queued messages send one by one.",authors:["Bloom contributors"],tags:["chat"],icon:"queue",settings:re,styles:gd,start(){po=new AbortController,zh(),st=Re(),document.addEventListener("keydown",Zh,{capture:!0,signal:po.signal}),document.addEventListener("pointerup",Ad,{signal:po.signal}),document.addEventListener("keyup",Ad,{signal:po.signal}),yd=[T.on("fall",({outcome:e})=>{fn=e==="done",e==="left"&&(Mt=null),vd()}),T.on("context",({prevId:e,id:t,migrated:o})=>{let n=He.get(Yr);He.delete(Yr),o&&!e&&t&&n&&He.set(t,n),o||(fn=!1,Xh()),Kr(),Ct(ce(),go,re.store.showQueueMode)}),T.on("tick",()=>{Yh(),vd(),Ct(ce(),go,re.store.showQueueMode)})],addEventListener("storage",jh,{signal:po.signal}),Ct(ce(),go,re.store.showQueueMode)},stop(){po?.abort(),clearTimeout(gn);for(let e of yd)e();Ja(),He.clear(),Mt=null,st=null,Lt=!1},onSettingsChange(e){e==="persistAcrossRefresh"&&Kr(),e==="stickyOnNavigate"&&re.store.stickyOnNavigate&&(st=Re()),Ct(ce(),go,re.store.showQueueMode)}});var Cd=`/*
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
`;var ge=L("bloom-recent-"),Ne="home",ey=50,Md=140,ty=new Set(["Backquote"]),oy=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),x=b({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(e=>({label:e,value:e})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),lt=null,xe=[],qe=0,es,kd=[],jr=()=>ke()?null:v()??(Ft()?Ne:null);function Ld(e,t){return Object.fromEntries(Object.entries(e).filter(([o])=>t.has(o)))}function Bd(e){let t=Et(e);t&&x.store.titles[e]!==t&&(x.store.titles={...x.store.titles,[e]:t});let o=zl(location.href);o&&e===v()&&x.store.projects[e]!==o&&(x.store.projects={...x.store.projects,[e]:o})}function Id(e){if(!e)return;let t=[e,...x.store.visits.filter(n=>n!==e)].slice(0,ey),o=new Set(t);x.store.visits=t,Object.keys(x.store.previews).some(n=>!o.has(n))&&(x.store.previews=Ld(x.store.previews,o)),Object.keys(x.store.titles).some(n=>!o.has(n))&&(x.store.titles=Ld(x.store.titles,o)),e!==Ne&&Bd(e)}function ny(e){if(!x.store.visits.includes(e))return;let{[e]:t,...o}=x.store.titles,{[e]:n,...r}=x.store.previews,{[e]:i,...a}=x.store.projects;x.store.visits=x.store.visits.filter(c=>c!==e),x.store.titles=o,x.store.previews=r,x.store.projects=a}function zr(e){if(!e||!x.store.visits.includes(e))return;let t={},o=Se(e)?.chain??[];for(let r of o)t[r.role]=Ce(Kn(r),Md);if(e===v())for(let r of Xe()){let i=Kt(r);i&&(t[r.role]=Ce(i,Md))}let n=x.store.previews[e];!t.user&&!t.assistant||n?.user===t.user&&n?.assistant===t.assistant||(x.store.previews={...x.store.previews,[e]:t})}function ry(){let e=Number(x.store.maxRecent);return x.store.visits.filter(t=>t!==Ne||x.store.includeHome).slice(0,e)}function Od(e){if(ho(),e===jr())return;let t=e===Ne?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):Ho(e)[0];t?t.click():location.assign(e===Ne?"/":`/c/${e}`)}function iy(e){let t=e===Ne?null:x.store.previews[e],o=t&&["user","assistant"].filter(n=>t[n]).map(n=>s("span",{class:ge("preview"),attrs:{"data-role":n},text:t[n]}));return s("span",{class:ge("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:ge("page")},...o):s("span",{class:ge("fallback")},C(e===Ne?"plus":"bloom")))}function ay(e,t){let o=e===Ne?"New chat":x.store.titles[e]??Et(e)??"Untitled chat",n=e===Ne?null:x.store.projects[e];return s("button",{class:ge("item"),attrs:{type:"button",role:"option","aria-selected":String(t===qe),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>Od(e),pointerenter:()=>t!==qe&&bo(t)}},iy(e),s("span",{class:ge("meta")},s("span",{class:`${ge("title")} bloom-truncate`,text:o}),n&&s("span",{class:ge("project")},C("folder"),s("span",{class:"bloom-truncate",text:n}))))}function Pd(){xe.length?Od(xe[qe]):ho()}function bo(e){xe.length&&(qe=(e+xe.length)%xe.length,lt?.querySelectorAll(`.${ge("item")}`).forEach((t,o)=>t.setAttribute("aria-selected",String(o===qe))))}function sy(){zr(v());let e=jr();xe=ry(),e&&(xe=[e,...xe.filter(o=>o!==e)].slice(0,Number(x.store.maxRecent))),qe=xe.length>1?1:0;let t=xe.length?s("div",{class:ge("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...xe.map(ay)):s("div",{class:ge("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});t.style.setProperty("--bloom-recent-count",String(xe.length)),lt=s("div",{class:`bloom-root ${ge("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&ho()}},s("div",{class:ge("panel")},t)),ye(lt)}function ho(){lt?.remove(),lt=null}var ly=e=>ty.has(e.code)||oy.has(e.key);function cy(e){if(e.ctrlKey&&!e.altKey&&!e.metaKey&&ly(e)){e.preventDefault(),e.stopPropagation(),lt?bo(qe+(e.shiftKey?-1:1)):sy();return}if(!lt)return;let o={Escape:ho,Enter:Pd,ArrowRight:()=>bo(qe+1),ArrowDown:()=>bo(qe+1),ArrowLeft:()=>bo(qe-1),ArrowUp:()=>bo(qe-1)}[e.key];o&&(e.preventDefault(),e.stopPropagation(),o())}function uy(e){lt&&e.key==="Control"&&Pd()}var Rd=p({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:x,styles:Cd,start(){es=new AbortController;let{signal:e}=es;addEventListener("keydown",cy,{capture:!0,signal:e}),addEventListener("keyup",uy,{capture:!0,signal:e}),addEventListener("blur",ho,{signal:e}),document.addEventListener("visibilitychange",()=>document.hidden&&zr(v()),{signal:e}),kd=[he(({prevId:i})=>{zr(i),Id(jr())}),X.on("conversation",({id:i})=>{x.store.visits.includes(i)&&Bd(i),zr(i)}),X.on("conversation-missing",({id:i})=>ny(i))];let{visits:t,titles:o,previews:n}=x.store,r=t.filter(i=>i!==Ne&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(x.store.visits=t.filter(i=>!r.includes(i))),Id(jr())},stop(){es?.abort();for(let e of kd)e();ho()}});var ts="data:audio/mpeg;base64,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";var Dd=new q("ResponseNotification"),dy=.5,Hd="BloomNoticeClaim",my=3e4,yn=b({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:e=>(e.append(F("Preview",Yd)),()=>e.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),Nd=null,os=new Map,Ud=[],ns,fy=e=>Uint8Array.from(atob(e.slice(e.indexOf(",")+1)),t=>t.charCodeAt(0)).buffer;function py(e,t){let o=os.get(t);return o||(o=(t.startsWith("data:")?Promise.resolve(fy(t)):xn(t)).then(n=>e.decodeAudioData(n)),o.catch(()=>os.delete(t)),os.set(t,o)),o}async function Fd(e){Nd??=new AudioContext;let t=Nd;t.state==="suspended"&&t.resume();let o=t.createBufferSource(),n=t.createGain();o.buffer=await py(t,e),n.gain.value=dy,o.connect(n).connect(t.destination),o.start()}function Yd(){let e=yn.store.soundUrl.trim();Fd(e||ts).catch(t=>{Dd.warn("Sound failed",t),e&&Fd(ts).catch(o=>Dd.warn("Default chime failed",o))})}function gy(e){let t=`${e??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:t,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:t,silent:!0});o.onclick=()=>{focus(),o.close()}}function by(e){let t=Me(Rt(Hd)??"");return e&&P(t)&&t.id===e&&Date.now()-Number(t.at)<my?!1:(Dt(Hd,{id:e,at:Date.now()}),!0)}function Gd(e){yn.store.onlyWhenHidden&&!document.hidden||by(e)&&(yn.store.sound&&Yd(),yn.store.browserNotification&&gy(Et(e)))}function hy(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(ns=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:ns.signal}))}var Kd=p({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:yn,start(){hy(),Ud=[T.on("fall",({conversationId:e,outcome:t})=>t==="done"&&Gd(e)),T.on("background",({conversationId:e})=>Gd(e))]},stop(){for(let e of Ud)e();ns?.abort()}});var yy=`:is(${u.sidebarScroll}, :has(> ${u.sidebarScroll})) + :has(${u.menuButton})`,vy=`${u.rail} > :has(${u.menuButton})`,is=`:is(${yy}, ${vy}, ${u.oldProfile}):not(:hover)`,rs="[data-bloom-profile-avatar]",Ay=`:is(${is}, ${is} :has(${rs})) > :not(${rs}, :has(${rs}))`,zd=b({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function wy(){let{opacity:e,fadeAvatar:t}=zd.store;return e>=100?"":`${t?is:Ay}{opacity:${e/100}!important}`}var Qd,jd=p({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:zd,styles:wy,start(){Qd=Be()},stop(){Qd?.()}});var Wd=`/*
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
`;var K=L("bloom-star-chats"),Sy=80,Ey=60,qy=1200,Ty=120,vn=b({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),Cy=`:is(${u.turnActions}) ${u.readAloud}`,as,ss=!1,ct=!1,Bt=!1,Wr=0,oe=null,Vr="",H=null,ls,ut;function us(){let e=vn.store.messages;return Array.isArray(e)?e.filter(t=>P(t)&&typeof t.conversationId=="string"&&typeof t.messageId=="string"&&(t.role==="user"||t.role==="assistant")&&typeof t.snippet=="string"&&typeof t.starredAt=="number"):[]}function ds(){let e=v();return e?us().filter(t=>t.conversationId===e):[]}function My(e,t){return us().some(o=>o.conversationId===e&&o.messageId===t)}function Vd(e){let t=us(),o=t.some(n=>n.conversationId===e.conversationId&&n.messageId===e.messageId);vn.store.messages=o?t.filter(n=>!(n.conversationId===e.conversationId&&n.messageId===e.messageId)):[{...e,starredAt:Date.now()},...t].slice(0,Sy)}function cs(e){return e.messageIds[0]||e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||e.el.getAttribute("data-turn-key")||""}function ky(e){return Ce(Kt(e)||y(e.el.textContent??""),Ey)}function Ly(e){let t=e.closest(u.turn);if(!t)return null;let o=Xe().filter(n=>t.contains(n.el));return o.find(n=>n.el.contains(e)||n.el===t)??o.findLast(n=>n.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function Iy(){let e=[...document.querySelectorAll(u.turnActions)].filter(t=>!t.closest(`[data-bloom], [role="dialog"], [inert], pre, ${u.sidebars}`));return e.filter(t=>!e.some(o=>o!==t&&o.contains(t)))}function By(e,t){let o=vn.store.replaceReadAloud?t.querySelector(u.readAloud):null;if(o&&!o.closest("[data-bloom]")){e.nextElementSibling!==o&&o.before(e);return}let n=Oy(t);(e.parentElement!==n||n.lastElementChild!==e)&&n.append(e)}function Oy(e){let t=[...e.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return t.length?[...e.children].find(n=>n instanceof HTMLElement&&n!==t[0]&&t.every(r=>n.contains(r)))??e:e}function Py(){let e=new Set,t=[],o=n=>{!(n instanceof HTMLButtonElement)||e.has(n)||(e.add(n),t.push(n))};for(let n of document.querySelectorAll(u.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=y(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return t}function Ry(){return Py().filter(t=>{if(t.dataset.bloom==="message-star"||t.closest("[data-bloom], [role='dialog'], [inert]")||t.closest(u.sidebars))return!1;let o=t.getBoundingClientRect();return o.width===0&&o.height===0?!!t.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((t,o)=>o.getBoundingClientRect().left-t.getBoundingClientRect().left||(t.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function Jd(e,t,o,n){return s("button",{class:t,attrs:{type:"button","aria-label":e,[N]:e,...n?{[Ie]:n}:{}},on:{pointerdown:r=>r.stopPropagation(),mousedown:r=>r.stopPropagation(),click:r=>{r.preventDefault(),r.stopPropagation(),o(r)}}},C("star"))}function Dy(e,t){let o=t?"Unstar":"Star";e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",o),e.setAttribute(N,o)}function Jr(){return ct||Bt}function yo(){Wr&&window.clearTimeout(Wr),Wr=0}function vo(){ct=!1,Bt=!1,yo(),ut?.enter(),oe?.remove(),oe=null,Vr="",H?.classList.remove(K("-open")),H?.setAttribute("aria-expanded","false")}function Zr(e){return e instanceof Node&&!!(H?.contains(e)||oe?.contains(e))}function Hy(e){e.classList.add(K("-flash")),window.setTimeout(()=>e.classList.remove(K("-flash")),qy)}function Ny(e){let t=Xe().find(n=>cs(n)===e),o=t?.el.closest(u.turn)??t?.el;o&&(o.scrollIntoView({block:"start"}),Hy(o))}function Uy(){let e=v(),t=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!e||ke()){for(let n of o)n.remove();return}for(let n of Iy()){if(!Ue(n))continue;let r=Ly(n),i=r?cs(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=Jd("Star",K("-star"),()=>{let c=v(),l=Xe().find(d=>cs(d)===i);!c||!l||Vd({conversationId:c,messageId:i,role:l.role,snippet:ky(l)})},"top"),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),Dy(a,My(e,i)),By(a,n),t.add(a)}for(let n of o)t.has(n)||n.remove()}function Fy(){if(!oe||!H)return;let e=H.getBoundingClientRect(),t=oe.offsetWidth||288,o=oe.offsetHeight||120,n=e.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,e.top-o-6));let r=Math.max(8,Math.min(e.right-t,window.innerWidth-t-8));oe.dataset.place=n>=e.bottom?"below":"above",oe.style.left=`${Math.round(r)}px`,oe.style.top=`${Math.round(n)}px`}function Gy(){if(!Jr()||!H){oe?.remove(),oe=null,Vr="",H?.classList.remove(K("-open")),H?.setAttribute("aria-expanded","false");return}let e=ds(),t=e.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!oe||Vr!==t){oe?.remove();let o=e.map(n=>s("div",{class:K("-row")},s("button",{class:K("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),vo(),Ny(n.messageId)}}},s("span",{class:K("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:K("-snip"),text:n.snippet||"Message"})),Jd("Unstar",K("-unstar"),()=>Vd(n))));oe=s("div",{class:`bloom-root ${K("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{yo(),ut?.enter(),Bt=!0},pointerleave:n=>{Zr(n.relatedTarget)||ct||ut?.leave(n)}}},s("div",{class:K("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:K("-head"),text:"Starred"}),s("div",{class:K("-body")},...o.length?o:[s("div",{class:K("-empty"),text:"No starred messages in this chat"})])),document.body.append(oe),Vr=t}Fy(),H.classList.add(K("-open")),H.setAttribute("aria-expanded","true")}function Yy(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let e=Ry(),t=e?.parentElement??null,o=v();if(!e||!t||t.closest(u.sidebars)||!o||ke()||!Ue(t)){H?.remove(),H=null,vo();return}H||(H=s("button",{class:K("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false",[N]:"Starred messages",[Ie]:"bottom"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{yo(),ut?.enter(),Wr=window.setTimeout(()=>{Bt=!0,It()},Ty)},pointerleave:r=>{Zr(r.relatedTarget)||(yo(),Jr()&&ut?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),ct=!ct,Bt=ct,yo(),ct||vo(),It()}}},C("star"))),(H.parentElement!==t||H.nextElementSibling!==e)&&e.before(H);let n=e.getBoundingClientRect();n.width>0&&(H.style.width=`${n.width}px`,H.style.height=`${n.height}px`),H.classList.toggle(K("-here"),ds().length>0),Gy()}function Ky(){let e=new Set(ds().map(t=>t.messageId));for(let t of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))t.classList.toggle(K("-mark"),!!t.dataset.messageId&&e.has(t.dataset.messageId))}function It(){if(!ss){ss=!0;try{for(let e of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();Uy(),Yy(),Ky()}finally{ss=!1}}}function Qy(){vo(),H?.remove(),H=null;for(let e of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();for(let e of document.querySelectorAll(`.${K("-mark")}`))e.classList.remove(K("-mark"))}var Zd=p({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:vn,styles:()=>`${Wd}${vn.store.replaceReadAloud?Ve([Cy]):""}`,onSettingsChange(e){(e==="messages"||e==="replaceReadAloud")&&It()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();ut=ir({over:Zr,trigger:()=>H,panel:()=>oe,setHeld(o){if(o){Bt=!0,It();return}ct||(Bt=!1,It())}}),as=B(o=>$(o)&&It());let e=o=>{Zr(o.target)||Jr()&&vo()};document.addEventListener("pointerdown",e,!0);let t=o=>{o.key!=="Escape"||!Jr()||(o.preventDefault(),vo())};document.addEventListener("keydown",t,!0),ls=()=>{document.removeEventListener("pointerdown",e,!0),document.removeEventListener("keydown",t,!0)},It()},stop(){as?.(),as=void 0,ls?.(),ls=void 0,yo(),ut?.dispose(),ut=void 0,Qy()}});var $d="filter:blur(6px)!important;transition:filter 0.2s ease",Xd=`:is(${u.sidebars})`,Ot="data-bloom-streamer-open",zy="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item";function jy(){return{conversations:{selectors:[`${Xd} a[href*="/c/"]`,".bloom-recent-title",".bloom-recent-preview"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:[`${Xd} a:is([href*="/project"], [href*="/g/g-p-"])`,"[data-app-action-sidebar-project-row]",".bloom-recent-project"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile-avatar]","[data-bloom-menu-avatar]","[data-bloom-profile] img","[data-bloom-csi-avatar]"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]"],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]'],hover:!1},headerTitle:{selectors:["#page-header h1",'[data-testid="conversation-title"]','[data-testid="thread-title"]',"header [data-conversation-title]"],hover:!1}}}var _d=b({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar.",default:!0},accountName:{type:"boolean",description:"Blur the account name.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function Wy(e,t){let o=[`:is(${e}):hover`,`.bloom-recent-item:hover :is(${e})`,`:is(${e})[${Ot}]`];return t&&o.push(`${t}:hover`,`${t}:hover :is(${e})`,`${t}:is(${e}):hover`,`${t}[${Ot}]`,`${t}[${Ot}] :is(${e})`),o.join(",")}function Vy(){let e=jy();return Object.entries(e).filter(([t])=>_d.store[t]).map(([,t])=>{let o=t.selectors.join(",");if(!t.hover)return`:is(${o}){${$d}}`;let n="row"in t?t.row:void 0;return`:is(${o}){${$d}}${Wy(o,n)}{filter:none!important}`}).join(`
`)}function Jy(e,t){for(let o of document.elementsFromPoint(e,t))if(o instanceof Element){let n=o.closest(zy);if(n)return n}return null}function ps(e){for(let t of document.querySelectorAll(`[${Ot}]`))t!==e&&t.removeAttribute(Ot);e&&!e.hasAttribute(Ot)&&e.setAttribute(Ot,"")}var Ao,Zy=Je(()=>{Ao&&ps(Jy(Ao.clientX,Ao.clientY))});function ms(e){Ao=e,Zy()}function $y(e){e.relatedTarget instanceof Node&&document.documentElement.contains(e.relatedTarget)||(Ao=void 0,ps(null))}var fs,$r,em=p({name:"StreamerMode",description:"Blur conversation titles, project names and your account details while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:_d,styles:Vy,start(){fs=Be(),$r=new AbortController;let e={capture:!0,signal:$r.signal,passive:!0};document.addEventListener("pointerover",ms,e),document.addEventListener("pointermove",ms,e),document.addEventListener("pointerout",ms,e),window.addEventListener("pointerleave",$y,e)},stop(){$r?.abort(),$r=void 0,Ao=void 0,ps(null),fs?.(),fs=void 0}});var om=b({openNewAsTemporary:{type:"boolean",description:"Open New chat as a temporary chat.",default:!1}}),Xy=/^(?:new chat|新聊天)$/i,Xr;function _y(e){return e?"/?temporary-chat=true":"/"}function ev(e){let t=_y(e);`${location.pathname}${location.search}`===t||e&&ke()&&location.pathname==="/"||location.assign(t)}function tv(e){if(e.closest("[data-bloom]"))return!1;try{let t=new URL(e.href,location.origin);return t.origin===location.origin&&t.pathname==="/"}catch{return!1}}function ov(e){return e.closest("[data-bloom], [data-app-action-sidebar-project-row]")?!1:Xy.test(e.getAttribute("aria-label")??y(e.textContent??""))}function nv(e){if(!om.store.openNewAsTemporary||ke())return;let{target:t}=e;if(!(t instanceof Element))return;let o=t.closest("a[href], button"),n=o instanceof HTMLAnchorElement?tv(o):!!o&&ov(o);!o||!n||o.closest(`${u.sidebarScroll}, ${u.rail}, ${u.oldSidebar}, nav`)&&(e.preventDefault(),e.stopPropagation(),ev(!0))}function tm(){for(let e of document.querySelectorAll('[data-bloom="temporary-chat"]'))e.remove()}var nm=p({name:"TemporaryChat",description:"Optionally open New chat as a temporary chat. No extra sidebar button.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"ghost",enabledByDefault:!0,settings:om,start(){tm(),Xr=new AbortController,document.addEventListener("pointerdown",nv,{capture:!0,signal:Xr.signal})},stop(){Xr?.abort(),Xr=void 0,tm()}});var dt=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),gs=b({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function rv(){let e=[`${dt}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${dt}>*{margin-block:0!important}`];return gs.store.italic||e.push(`${dt}{font-style:inherit!important}`),gs.store.quotes||(e.push(`${dt}{quotes:none!important}`),e.push(`${dt}::before,${dt}::after,${dt} p::before,${dt} p::after{content:none!important}`)),e.join(`
`)}var rm=p({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:gs,styles:rv});var iv=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],av=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",sv='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',im=b({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function lv(){let e=`${im.store.width}rem`;return`:is(${av}){${iv.map(t=>`${t}:${e}!important`).join(";")}}:is(${sv}){max-width:min(100%, ${e})!important}`}var am=p({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:im,styles:lv});var cv=[Ac,_l,Fc,Jc,au,cu,uu,mu,Au,Lu,Nu,Qu,rd,ad,sd,md,Td,Rd,Kd,jd,Zd,em,nm,rm,am],bs=cv;var uv=new q("Bloom"),sm="2.0.124";var hs=0,_r;function dv(){hs++,_r?.(),_r=void 0,$s(),Eo(),En()}async function ys(){let e=++hs,t=()=>e===hs;Eo(),En(),ul();for(let o of bs)o.updatedAt=Ol[o.name];Us(bs),Rs(),Gs(),indexedDB.deleteDatabase("bloompp"),Pt("base",_s),Ml(),Bn("Init"),Hn().then(()=>{t()&&(Ts(),Bn("DOMContentLoaded"))}),await ml(),t()&&(Bn("HostReady"),_r?.(),_r=Bl(),Zs(),uv.info(`Bloom++ ${sm} ready`))}var mv=new q("Boot");window===window.top&&(Ms(ie.Bloom),ks(vs),ys().catch(e=>mv.error("Startup failed",e)));})();
