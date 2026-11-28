// ==UserScript==
// @name         Bloom++
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.123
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

/* Bloom++ v2.0.123. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var sm=Object.defineProperty;var lm=(e,t)=>{for(var o in t)sm(e,o,{get:t[o],enumerable:!0})};var q=class{constructor(t){this.tag=t}log(t,o){console[t](`[Bloom++] [${this.tag}]`,...o)}debug(...t){this.log("debug",t)}info(...t){this.log("info",t)}warn(...t){this.log("warn",t)}error(...t){this.log("error",t)}};var ue=(e,t,o)=>Math.min(o,Math.max(t,e)),O=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),wo=e=>`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,Ce=(e,t)=>e.length>t?`${e.slice(0,t-1)}\u2026`:e,y=e=>e.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function vn(e,t){return`${e} ${t}${e===1?"":"s"}`}async function An(e){if(typeof GM_setClipboard=="function"){GM_setClipboard(e,"text");return}await navigator.clipboard.writeText(e)}function Me(e){try{return JSON.parse(e)}catch{return}}var ie=typeof unsafeWindow>"u"?window:unsafeWindow,cm=200,um=300;function wn(e){return new Promise((t,o)=>GM_xmlhttpRequest({url:e,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=cm&&n<um?t(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var dm=new q("Styles"),je=new Map,xo=new Set,dt=new Map,ei=!0,vs=e=>e.replaceAll(/[^A-Za-z0-9_-]/g,"_"),mm=e=>`:where(:root){--bloom-sheet-${vs(e)}:1}`,fm=(e,t)=>`${mm(e)}${t}`,As=e=>`bloom-style-${e}`;function ws(e){try{return[...e.cssRules].map(t=>t.cssText).join(`
`)}catch{return""}}function pm(e,t){let o=ws(e);return o?o.includes(`--bloom-sheet-${vs(t)}`)?!0:t==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):t==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):t==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function xs(e){let t=ws(e);return t?!!(t.includes("--bloom-")||t.includes(".bloom-")||t.includes("[data-bloom")||t.includes("--bloom-sheet-")||t.includes("blur(6px)")&&t.includes("data-app-action-sidebar-thread-title")||t.includes("--composer-adjacent-max-width")&&t.includes("--thread-content-max-width")||t.includes("--composer-layout-surface-backdrop-filter")):!1}function Ss(){let e=document.adoptedStyleSheets.filter(t=>!xo.has(t)&&!xs(t));document.adoptedStyleSheets=[...e,...je.values()]}function Es(e){document.readyState==="loading"||e.parentNode===document.head||document.head.append(e)}function gm(e,t){let o=dt.get(e);o||(o=document.createElement("style"),o.id=As(e),dt.set(e,o)),o.textContent!==t&&(o.textContent=t),Es(o)}function Pt(e,t){let o=fm(e,t);if(ei)try{let n=je.get(e);n||(n=new ie.CSSStyleSheet,je.set(e,n),xo.add(n)),n.replaceSync(o),Ss();return}catch(n){dm.warn("Constructed style sheets unavailable, using <style> after parsing",n),ei=!1;let r=je.get(e);r&&xo.delete(r),je.delete(e)}gm(e,o)}function So(e){let t=je.get(e);t&&(xo.delete(t),je.delete(e)),dt.get(e)?.remove(),dt.delete(e);for(let o of document.querySelectorAll(`style[id="${As(e)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==t&&!pm(o,e)),ei&&Ss()}catch{}}function Eo(){je.clear(),xo.clear();for(let e of dt.values())e.remove();dt.clear();for(let e of document.querySelectorAll("style[id^='bloom-style-']"))e.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>!xs(e))}catch{}}function qs(){for(let e of dt.values())Es(e)}var k=e=>(...t)=>t.map(o=>e+o).join(" "),xn=(...e)=>e.filter(Boolean).join(" "),We=e=>e.length?`${e.map(t=>`${t}:not([data-bloom])`).join(",")}{display:none!important}`:"";var Ts="__bloomHost",ti=new q("Boot"),bm=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),hm=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function Sn(){if(!(typeof document>"u"||!document.documentElement)){for(let e of document.querySelectorAll(bm))e.remove();for(let e of hm)for(let t of document.querySelectorAll(`[${e}]`))t.removeAttribute(e);for(let e of document.querySelectorAll("[data-bloom-text]"))e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text")}}function ym(e){if(ti.warn("Replacing another Bloom++ instance",e.VERSION),e.destroy){e.destroy();return}for(let t of e.plugins?.values()??[]){try{t.stop?.()}catch(o){ti.error("Failed to stop previous plugin",o)}t.styles="",t.start=void 0}Eo()}function Cs(e){let t=ie,o=new Set;for(let n of[e,t.Bloom,t[Ts]])if(!(!n||o.has(n))){o.add(n);try{ym(n)}catch(r){ti.error("Failed to retire Bloom++",r)}}Sn()}function Ms(e){let t=ie;try{delete t.Bloom}catch{}Object.defineProperty(t,"Bloom",{value:e,configurable:!0,writable:!0}),Object.defineProperty(t,Ts,{value:e,configurable:!0,writable:!0})}var ys={};lm(ys,{VERSION:()=>am,destroy:()=>av,init:()=>hs,plugins:()=>ee});var vm=new q("Dom");function s(e,t={},...o){let n=document.createElement(e);t.class&&(n.className=t.class),t.text!=null&&(n.textContent=t.text),t.title&&(n.title=t.title);for(let[r,i]of Object.entries(t.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(t.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var ks=document.createElement("template");function Ls(e){return ks.innerHTML=e.trim(),ks.content.firstElementChild.cloneNode(!0)}var mt=e=>e instanceof HTMLElement&&e.isConnected&&e.getClientRects().length>0&&!e.closest("[inert]"),_=(e,t=document)=>[...t.querySelectorAll(e)].find(mt)??null,Am=16,wm="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function Tn(e,t){let o=setInterval(e,t),n;try{n=new Worker(URL.createObjectURL(new Blob([wm],{type:"text/javascript"}))),n.addEventListener("message",e),n.postMessage(t)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function To(e){document.hidden?setTimeout(e,Am):requestAnimationFrame(e)}function Ve(e){let t=!1;return()=>{t||(t=!0,To(()=>{t=!1;try{e()}catch(o){vm.error("Scheduled task failed",o)}}))}}var En=new Set,qn=[],qo,xm=Ve(()=>{let e=qn;qn=[];for(let t of En)t(e)});function I(e){return En.add(e),qo||(qo=new MutationObserver(t=>{qn.push(...t),xm()}),qo.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),e([]),()=>{En.delete(e),!En.size&&(qo?.disconnect(),qo=void 0,qn=[])}}var Sm=e=>e instanceof Element&&(e.hasAttribute("data-bloom")||!!e.closest("[data-bloom]")),$=e=>!e.length||e.some(t=>!Sm(t.target)),Em=e=>`"${e.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function ft(e,t){if(t==null){e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text");return}e.style.setProperty("--bloom-text",Em(t)),e.getAttribute("data-bloom-text")!==t&&e.setAttribute("data-bloom-text",t)}function p(e){return e}var Is=new q("Storage");function Rt(e){try{return localStorage.getItem(e)??void 0}catch{return}}function Dt(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(o){Is.warn("localStorage write failed",o)}}function oi(e){try{localStorage.removeItem(e)}catch(t){Is.warn("localStorage delete failed",t)}}function Bs(e,t){addEventListener("storage",o=>{o.key===e&&t(o.newValue)})}var ni="BloomSettings",qm=100,Je={plugins:{}},Cn=new Set,ri=new Set,Ht;function Os(e){let t=e;for(let o=0;typeof t=="string"&&o<2;o++)t=Me(t);return!O(t)||!O(t.plugins)||!Object.keys(t.plugins).length?null:t}function Ps(){let e=Os(Rt(ni));e&&(Je.plugins=e.plugins)}var Rs=(e,t)=>`${e}
${t}`;function ii(){Ht=void 0,ri.clear(),Dt(ni,Je)}function Tm(e){let t=Os(e);if(!t)return;let o=[];for(let n of new Set([...Object.keys(Je.plugins),...Object.keys(t.plugins)])){let r=Je.plugins[n]??={},i=O(t.plugins[n])?t.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))ri.has(Rs(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of Cn)i(n,r)}function ai(){Ht&&(clearTimeout(Ht),ii())}function Ds(e){let t=Object.keys(Je.plugins).filter(o=>!e.has(o));if(!t.length)return t;for(let o of t)delete Je.plugins[o];return clearTimeout(Ht),ii(),t}var ae=(e,t)=>Je.plugins[e]?.[t];function de(e,t,o){let n=Je.plugins[e]??={};o===void 0?delete n[t]:n[t]=o,ri.add(Rs(e,t)),clearTimeout(Ht),Ht=setTimeout(ii,qm);for(let r of Cn)r(e,t)}function Nt(e){return Cn.add(e),()=>void Cn.delete(e)}function si(e){return e.type==="component"?void 0:e.default}function b(e){let t={def:e,pluginName:"",store:new Proxy({},{get:(o,n)=>ae(t.pluginName,n)??(e[n]&&si(e[n])),set:(o,n,r)=>(de(t.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(e))e[o].type!=="custom"&&ae(t.pluginName,o)!==void 0&&de(t.pluginName,o)}};return t}var Hs=e=>{let t=()=>{let o=ae("Settings",e);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>t().includes(o),list:t,toggle(o){let n=t();de("Settings",e,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},Mn=Hs("pinnedPlugins"),kn=Hs("starredPlugins");addEventListener("pagehide",ai);Bs(ni,Tm);var ko=new q("PluginManager"),ee=new Map,pt=new Set,ci=new Set,li=new Set,Co=new Map,Cm=2880*60*1e3;function Ns(e){for(let t of e)t.settings&&(t.settings.pluginName=t.name),ee.set(t.name,t)}var Us=()=>{let e=ae("Settings","knownPlugins");return O(e)?e:null};function Fs(){let e=Ds(new Set(ee.keys()));e.length&&ko.info(`Dropped settings of removed plugins: ${e.join(", ")}`);let t=Us(),o=Date.now(),n={...t},r=[...ee.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=t?o:0;for(let i of Object.keys(n))ee.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(t)&&de("Settings","knownPlugins",n)}var Gs=e=>{let t=Us()?.[e];return!!t&&Date.now()-t<Cm},Ys=e=>Co.get(e);function Ks(){for(let e of li)e()}function Qs(e,t){let o=Co.get(e);(t?o?.join(`
`)===t.join(`
`):!o)||(t?Co.set(e,t):Co.delete(e),Ks())}var Ze=e=>!!e.required||(ae(e.name,"enabled")??!!e.enabledByDefault);var Mo=e=>`plugin-${e.name}`;function zs(e){if(!e.styles)return;let t=typeof e.styles=="function"?e.styles():e.styles;t?Pt(Mo(e),t):So(Mo(e))}function Mm(e){if(!pt.has(e.name))try{zs(e),e.start?.(),pt.add(e.name)}catch(t){So(Mo(e)),ko.error(`Failed to start ${e.name}`,t)}}function ui(e){pt.delete(e.name),So(Mo(e));try{e.stop?.()}catch(t){ko.error(`Failed to stop ${e.name}`,t)}}var js=e=>e.startAt??"HostReady";function Ws(e){if(Ze(e)){ci.has(js(e))&&Mm(e);return}ui(e)}function In(e){ci.add(e);for(let t of ee.values())js(t)===e&&Ws(t);ko.info(`${e}: ${[...pt].join(", ")}`)}function Vs(e,t){de(e.name,"enabled",t),ai()}function km(){for(let e of ee.values())e.required||Ze(e)||(pt.has(e.name)?ui(e):So(Mo(e)))}var Ln;function Js(){Ln?.(),Ln=I(()=>km())}function Zs(){Ln?.(),Ln=void 0;for(let e of ee.values())ui(e);pt.clear(),ci.clear(),Co.clear()}function $s(e){return li.add(e),()=>void li.delete(e)}Nt((e,t)=>{let o=ee.get(e);if(o){if(t==="enabled"){typeof ae(e,"enabled")=="boolean"&&Ws(o),Ks();return}if(pt.has(e))try{zs(o),o.onSettingsChange?.(t)}catch(n){ko.error(`Settings change failed for ${e}`,n)}}});var Xs=`/*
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
    overflow: clip;
    text-align: center;
    white-space: nowrap;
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
`;var Im=new q("Events");function Bn(){let e=new Map;return{on(t,o){let n=e.get(t);return n||e.set(t,n=new Set),n.add(o),()=>void n.delete(o)},emit(t,o){for(let n of e.get(t)??[])try{n(o)}catch(r){Im.error(`Listener for ${String(t)} failed`,r)}}}}var u={sidebarScroll:"[data-app-action-sidebar-scroll]",rail:"[data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"#stage-slideover-sidebar",oldRail:"#stage-sidebar-tiny-bar",oldProfile:'[data-testid="accounts-profile-button"]',sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail], #stage-slideover-sidebar, #stage-sidebar-tiny-bar, nav",conversationLink:'a[href*="/c/"]',sidebarConversationRow:"[data-sidebar-chatgpt-conversation-key]",sidebarIndicator:"[data-sidebar-indicator]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:'section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',turn:'[data-turn-key], section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",oldThread:"#thread",turnActions:'.turn-action-controls, [data-testid="copy-turn-action-button"], [data-testid="good-response-turn-action-button"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composerInput:'textarea[name="prompt"], #mobile-composer-prompt, #prompt-textarea, form [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:'form[data-type="unified-composer"]',sendButton:'[data-testid="send-button"], [data-testid="composer-submit-button"]:not([aria-label*="top" i]), button[aria-label="Send prompt" i], button[aria-label="Send message" i], form button[aria-label="Send" i], button[aria-label^="\u53D1\u9001"]',stopButton:'[data-testid="stop-button"], button[aria-label^="Stop stream" i], button[aria-label^="Stop generat" i], button[aria-label^="Stop answer" i], form button[aria-label="Stop" i], form button[aria-label="\u505C\u6B62"], button[aria-label^="\u505C\u6B62\u751F\u6210"], button[aria-label^="\u505C\u6B62\u56DE\u7B54"]',composerFooter:"#thread-bottom-container",modelTrigger:'[data-testid="model-switcher-dropdown-button"], button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i]',modelItem:'[role="menu"] [data-testid^="model-switcher-"], [role="menuitem"][data-testid^="model-switcher-"], [role="menu"] [role="menuitemradio"], [role="menu"] [data-reasoning-slider]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [data-testid="home-heading"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var _s=/[​-‍﻿]/g,he=()=>_(u.composerInput),gt=e=>e instanceof HTMLElement&&e.matches(u.composerInput),te=(e=he())=>e?.closest("form")??document.querySelector(u.oldComposerForm);function B(e=he()){if(!e)return"";if(e instanceof HTMLTextAreaElement)return e.value.replace(_s,"").trim();let t=e.cloneNode(!0);for(let n of t.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...t.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:t.textContent??"").replace(_s,"").trim()}var Bm=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function fe(e,t=he()){if(!t)return!1;if(t.focus(),t instanceof HTMLTextAreaElement)return Bm?.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0})),t.setSelectionRange(e.length,e.length),!0;let o=getSelection();return o?.selectAllChildren(t),(e?document.execCommand("insertText",!1,e):document.execCommand("delete"))||(t.textContent=e,t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"insertText",data:e}))),o?.selectAllChildren(t),o?.collapseToEnd(),!0}function el(e){if(e instanceof HTMLTextAreaElement){let{selectionStart:i,selectionEnd:a,value:c}=e;return{first:!c.slice(0,i).includes(`
`),last:!c.slice(a).includes(`
`)}}let t=getSelection();if(!t?.rangeCount)return{first:!0,last:!0};let o=t.getRangeAt(0).getBoundingClientRect(),n=e.getBoundingClientRect(),r=Number.parseFloat(getComputedStyle(e).lineHeight)||24;return o.height?{first:o.top-n.top<r,last:n.bottom-o.bottom<r}:{first:!0,last:!0}}var tl=e=>{let t=te();return(t&&_(e,t))??_(e)},Ut=()=>tl(u.stopButton),Om=()=>{let e=tl(u.sendButton);return e&&!e.matches(u.stopButton)?e:null};function On(){let e=Om();if(e){e.disabled||e.click();return}he()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var ol=()=>mt(Ut());var il=new q("Network"),Pm=/^\/backend-api\/(?:f\/)?conversation(?:\/resume)?\/?$/,Rm=404,Dm=/^\/backend-api\/conversations?\/([0-9a-f]{8}-[0-9a-f-]{20,})\/?$/i,Rn=1e3,Hm=new Set(["stream_handoff","resume_sse_endpoint","subscribe_ws_topic"]),X=Bn(),mi=new Map,nl=new Map,Nm=1,Se=e=>e?mi.get(e)??null:null,pi=e=>e!=null;function Pn(e){let t=mi.get(e);return t||mi.set(e,t={id:e,title:null,chain:[],times:new Map}),t}var al=e=>e==="user"||e==="assistant";function sl(e){let t=e.author?.role;if(!e.id||!al(t)||e.metadata?.is_visually_hidden_from_conversation)return null;let o=e.content?.content_type;if(o!=="text"&&o!=="multimodal_text")return null;let n=e.content?.parts??[],r=n.filter(l=>typeof l=="string").join(`
`).trim(),i=n.filter(l=>O(l)&&l.content_type==="image_asset_pointer").length,a=e.metadata?.attachments,c=Array.isArray(a)&&a.length>0;return!r&&!i&&!c?null:{id:e.id,role:t,createTime:e.create_time?e.create_time*Rn:null,text:r,hasFiles:c,imageCount:i}}var ll=e=>e.filter((t,o)=>t.role==="user"||e[o+1]?.role!=="assistant"),fi=e=>e.map(t=>t.createTime).filter(t=>t!=null);function Um(e,t){let o=fi(e),n=fi(t);return!o.length||!n.length?!1:Math.max(...o)<Math.min(...n)}function Fm(e){let t=fi(e);if(t.length<2)return e;let[o]=t,n=o-e.length;return e.map((i,a)=>(i.createTime!=null&&(n=i.createTime),{message:i,index:a,time:i.createTime??n})).toSorted((i,a)=>i.time-a.time||i.index-a.index).map(i=>i.message)}function Gm(e,t){let o=t.filter(O).map(c=>O(c.message)?c.message:c);for(let c of o)c.id&&c.create_time&&e.times.set(c.id,c.create_time*Rn);let n=o.map(sl).filter(c=>c!=null),r=new Set(n.map(c=>c.id)),i=e.chain.filter(c=>!r.has(c.id)),a=Um(n,i)?[...n,...i]:[...i,...n];return e.chain=ll(Fm(a)),e}function Ym(e,t){if(!O(t)||!(O(t.mapping)||Array.isArray(t.messages)))return null;let o=Pn(e);if(typeof t.title=="string"&&t.title&&(o.title=t.title),Array.isArray(t.messages))return Gm(o,t.messages);let n=t.mapping;for(let c of Object.values(n)){let l=c.message?.create_time;c.message?.id&&l&&o.times.set(c.message.id,l*Rn)}let r=[],i=new Set,a=typeof t.current_node=="string"?t.current_node:null;for(;a&&!i.has(a)&&n[a];){i.add(a);let c=n[a].message,l=c?sl(c):null;l&&r.push(l),a=n[a].parent??null}return r.length&&(o.chain=ll(r.toReversed())),o}function Km(e){try{return new URL(e instanceof Request?e.url:String(e),location.origin)}catch{return null}}var di=e=>typeof e=="string"?e:null;function Qm(e){let t=typeof e?.body=="string"?Me(e.body):null;if(!O(t))return{conversationId:null,parentId:null,userId:null};let[o]=Array.isArray(t.messages)?t.messages:[];return{conversationId:di(t.conversation_id),parentId:di(t.parent_message_id),userId:O(o)?di(o.id):null}}function zm(e,t){if(!O(e))return;typeof e.type=="string"&&Hm.has(e.type)&&(t.handoff=!0);let o=O(e.v)&&(e.v.message||e.v.conversation_id)?e.v:e;typeof o.conversation_id=="string"&&(t.conversationId=o.conversation_id),(e.error||o.error||e.type==="error")&&(t.error=!0),e.type==="title_generation"&&typeof e.title=="string"&&typeof e.conversation_id=="string"&&(Pn(e.conversation_id).title=e.title,X.emit("conversation",Pn(e.conversation_id)));let n=o.message;if(n?.id&&n.create_time&&al(n.author?.role)){let r=n.create_time*Rn;t.conversationId&&Pn(t.conversationId).times.set(n.id,r),X.emit("message-time",{conversationId:t.conversationId,messageId:n.id,time:r})}}async function jm(e,t){let o=e.body?.getReader();if(!o)return;let n=new TextDecoder,r="";for(;;){let{done:i,value:a}=await o.read();if(i)break;r+=n.decode(a,{stream:!0});let c=r.split(`
`);r=c.pop()??"";for(let l of c){if(!l.startsWith("data:"))continue;let d=l.slice(5).trim();d&&d!=="[DONE]"&&zm(Me(d),t)}}}async function Wm(e,t,o){let{conversationId:n}=t,r={conversationId:n,error:!1,handoff:!1};nl.set(e,n),X.emit("generate-start",{requestId:e,...t});try{let i=await o;i.ok?i.headers.get("content-type")?.includes("event-stream")&&await jm(i.clone(),r):r.error=!0}catch(i){let a=i instanceof DOMException&&i.name==="AbortError";r.handoff||=a,r.error||=!a}finally{nl.delete(e),X.emit("generate-end",{requestId:e,...r})}}async function Vm(e,t){try{let o=await t;if(o.status===Rm&&X.emit("conversation-missing",{id:e}),!o.ok)return;let n=Ym(e,await o.clone().json());n&&X.emit("conversation",n)}catch(o){il.debug("Conversation read skipped",o)}}function Jm(e,t,o){let n=Km(e);if(!n||n.origin!==location.origin)return;let r=(t?.method??(e instanceof Request?e.method:"GET")).toUpperCase();if(r==="POST"&&Pm.test(n.pathname)){Wm(Nm++,Qm(t),o);return}let i=r==="GET"&&n.pathname.match(Dm)?.[1];i&&Vm(i,o)}var rl=!1;function cl(){if(rl)return;rl=!0;let e=ie.fetch,t=function(o,n){let r=e.call(this??ie,o,n);try{Jm(o,n,r)}catch(i){il.error("Fetch tap failed",i)}return r};ie.fetch=typeof exportFunction=="function"?exportFunction(t,ie):t}var Zm="__reactContainer$",ul="__reactFiber$";function Dn(){return document.readyState!=="loading"?Promise.resolve():new Promise(e=>document.addEventListener("DOMContentLoaded",()=>e(),{once:!0}))}var gi=(e,t)=>Object.keys(e.wrappedJSObject??e).some(o=>o.startsWith(t)),Ne=e=>!gi(document,Zm)||gi(e,ul);function bt(){return document.body?Promise.resolve():new Promise(e=>{let t=new MutationObserver(()=>{document.body&&(t.disconnect(),e())});t.observe(document,{childList:!0,subtree:!0})})}async function dl(){await bt();let e=Date.now()+8e3;for(;!gi(document.body,ul)&&Date.now()<e;)await new Promise(t=>setTimeout(t,100))}var $m=new q("Route"),ml=/\/c\/(?!local-)([\w-]+)/,Xm=500,yi=e=>{try{return new URL(e,location.origin).pathname.match(ml)?.[1]??null}catch{return null}},v=()=>location.pathname.match(ml)?.[1]??null,Ft=()=>location.pathname==="/",_m=/^\/g\/g-p-[^/]+(?:\/project)?\/?$/,Fn=()=>_m.test(location.pathname),ke=()=>new URLSearchParams(location.search).get("temporary-chat")==="true",Nn=new Set,Un=location.href,hi=v(),Hn;function bi(){if(location.href===Un)return;let e={prevHref:Un,href:location.href,prevId:hi,id:v()};Un=e.href,hi=e.id;for(let t of Nn)try{t(e)}catch(o){$m.error("Route listener failed",o)}}function ef(){let e=new AbortController,{navigation:t}=ie;t?.addEventListener("currententrychange",()=>queueMicrotask(bi),{signal:e.signal}),addEventListener("popstate",bi,{signal:e.signal});let o=setInterval(bi,Xm);return()=>{e.abort(),clearInterval(o)}}function ye(e){return Nn.add(e),Hn||(Un=location.href,hi=v(),Hn=ef()),()=>{Nn.delete(e),!Nn.size&&(Hn?.(),Hn=void 0)}}var tf=["data-turn","data-message-author-role"],of=/:(user|assistant)$/,vi=`${u.messageUnit}, ${u.oldMessage}`,Ai=e=>e==="user"||e==="assistant",bl=()=>!!document.querySelector(u.timelineScroll),hl=()=>!!_(u.timelineScroll),wi=()=>v()??document.querySelector(u.composerConversation)?.getAttribute("data-above-composer-conversation-id")??"",Gt=()=>bl()?_(u.timelineScroll):document;function Io(){if(bl())return _(u.timelineScroll);let e=document.querySelector(u.turn);for(let t=e?.parentElement;t;t=t.parentElement){let{overflowY:o}=getComputedStyle(t);if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return document.scrollingElement}var Yt=e=>e.getAttribute("data-chatgpt-search-unit-key")?.match(of)?.[1]??null,yl=e=>[...e.querySelectorAll(u.searchUnit)].filter(t=>Yt(t)&&!t.parentElement?.closest(u.searchUnit)),fl=e=>(e.getAttribute("data-chatgpt-search-message-ids")??e.getAttribute("data-message-id"))?.split(/\s+/).filter(Boolean)??[];function Lo(e){let t=fl(e);return t.length?t:[...new Set([...e.querySelectorAll(vi)].flatMap(fl))]}function Bo(e=Gt()){if(!e)return[];let t=yl(e);return t.length?t:[...e.querySelectorAll(vi)].filter(o=>!o.parentElement?.closest(vi))}function nf(e,t){for(let o=e.length-1;o>=0;o--){let n=t.find(r=>r.id===e[o]);if(n)return n.role}return null}function rf(e){for(let t of tf){let o=e.getAttribute(t)??e.querySelector(`[${t}]`)?.getAttribute(t);if(Ai(o))return o}return e.querySelector(u.markdown)||e.querySelector(u.generatedImage)?"assistant":null}var af=e=>!e.parentElement?.closest(u.turn);function $e(){let e=Se(v())?.chain??[];return[...Gt()?.querySelectorAll(u.turn)??[]].filter(af).flatMap(o=>{let n=yl(o),r=n.length?n.map(i=>({el:i,known:Yt(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=d=>!n.some(m=>m.contains(d))&&y(d.textContent??""),a=[...o.querySelectorAll(u.assistantMarkdown)].find(d=>i(d)&&!Gn.test(y(d.textContent??""))),c=[...o.querySelectorAll(u.activityHeader)].findLast(i),l=a??c;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?Lo(o):Bo(o).flatMap(Lo),a=n??rf(o)??nf(i,e)??(r%2?"assistant":"user"),c=o.closest(u.turn)??o,l=!o.closest(u.searchUnit)&&!!c.querySelector(u.turnBusy),d=a==="assistant"&&(o.matches(u.turnBusy)||!!o.querySelector(u.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:d}})}var sf="[data-bloom], .sr-only",vl=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,Gn=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,pl=new WeakMap;function Kt(e){let o=(e.el.closest(u.turn)??e.el).textContent?.length??0,n=pl.get(e.el);if(n?.length===o)return n.summary;let r=lf(e);return pl.set(e.el,{length:o,summary:r}),r}function gl(e){let t=new Set,o=[];for(let n of e.querySelectorAll(u.assistantMarkdown)){if(n.closest(u.searchUnit))continue;let r=y(n.textContent??"");!r||Gn.test(r)||vl.test(r)||t.has(r)||(t.add(r),o.push(r))}return o}function lf(e){let t=e.el.querySelectorAll(u.generatedImage).length;if(e.role==="assistant"&&t)return t>1?`Image \xD7${t}`:"Image";let o=e.el.closest(u.turn);if(e.role==="assistant"&&o&&e.el.matches(u.assistantMarkdown)&&!e.el.closest(u.searchUnit)){let l=gl(o);if(l.length)return l.join(" \xB7 ")}let n=e.el.querySelector(e.role==="assistant"?u.markdown:".whitespace-pre-wrap")??e.el,i=[...n.querySelectorAll(sf)].map(l=>y(l.textContent??"")).filter(Boolean).reduce((l,d)=>l.replace(d,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(y).filter(l=>l&&!vl.test(l)&&!Gn.test(l));if(a.length)return a.join(" ");if(e.role==="assistant"&&o){let l=gl(o);if(l.length)return l.join(" \xB7 ")}let c=i.split(`
`).map(y).filter(l=>Gn.test(l));return c.length?c.at(-1)??"":e.role==="user"&&e.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function Yn(e){return e.text?y(e.text):e.imageCount?e.imageCount>1?`Image \xD7${e.imageCount}`:"Image":e.hasFiles?"File":""}var xi=e=>e.matches(u.timelineScroll)&&getComputedStyle(e).flexDirection==="column-reverse";var cf=250,uf=400,df=6e4,mf=5e3,ff=`:is(${u.turn}) :is(${u.turnBusy})`,pf="data-sidebar-chatgpt-conversation-key",Sl="data-sidebar-indicator",gf=/:([0-9a-f-]{36})$/i,T=Bn(),zn=new Set,Si=new Set,Xe=!1,El=0,Qt=null,zt=!1,Kn=!1,Oo=0,jn=!1,Po=null,Al=!1,wl=new Map,K=()=>({generating:Xe,conversationId:v()}),ql=()=>ol()||!!Gt()?.querySelector(ff);function bf(){let e=ql();return e?Kn||(Oo=0,jn=!0):Kn=!1,[...zn].some(t=>!Si.has(t))||e&&!Kn||Date.now()<Oo}function hf(){return Po?.error?"error":zt?"stopped":"done"}function yf(){Qt=null,Xe=!1,jn=!1,T.emit("fall",{conversationId:v(),outcome:hf()}),zt=!1,Po=null}function Tl(){let e=bf();e&&!Xe&&(Xe=!0,El=Date.now(),zt=!1,Po=null,T.emit("rise",{conversationId:v()})),e||!Xe?Qt=null:Qt==null?Qt=Date.now():Date.now()-Qt>=uf&&yf()}function Qn(){Tl(),T.emit("tick",K())}function vf({prevId:e,id:t}){if(e===t)return;let o=!e&&!!t&&(Xe||Date.now()-El<df);if(!o&&Xe){for(let n of zn)Si.add(n);Kn=ql(),Oo=0,jn=!1,Qt=null,Xe=!1,zt=!1,Po=null,T.emit("fall",{conversationId:e,outcome:"left"})}T.emit("context",{prevId:e,id:t,migrated:o}),Qn()}function xl(){let e=v();for(let t of document.querySelectorAll(u.sidebarConversationRow)){let o=t.getAttribute(pf)?.match(gf)?.[1];if(!o)continue;let n=t.querySelector(u.sidebarIndicator)?.getAttribute(Sl)??"",r=wl.get(o);r!==n&&(wl.set(o,n),r==="working"&&n==="unread"&&o!==e&&T.emit("background",{conversationId:o}))}}function Af(e){e.target instanceof Element&&e.target.closest(u.stopButton)&&(zt=!0,Oo=0)}function Cl(){Al||(Al=!0,X.on("generate-start",({requestId:e})=>{zn.add(e),Qn()}),X.on("generate-end",e=>{zn.delete(e.requestId),!Si.delete(e.requestId)&&(Po=e,Oo=e.handoff&&!e.error&&!zt&&!jn?Date.now()+mf:0,Qn())}),ye(vf),document.addEventListener("click",Af,!0),Tn(Qn,cf),Dn().then(()=>{I(Tl),I(xl),new MutationObserver(xl).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[Sl]})}))}var S=e=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,wf="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",xf={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${wf}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:S('<path d="M18 6 6 18M6 6l12 12"/>'),gear:S('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:S('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:S('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:S('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:S('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:S('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:S('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:S('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:S('<path d="m6 9 6 6 6-6"/>'),play:S('<path d="M7 4v16l13-8z"/>'),plus:S('<path d="M12 5v14M5 12h14"/>'),check:S('<path d="m5 12 5 5 9-10"/>'),alert:S('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:S('<path d="M4 5h16v11H9l-5 4z"/>'),layout:S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:S('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:S('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:S('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:S('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:S('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:S('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:S('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:S('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:S('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:S('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:S('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:S('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:S('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:S('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:S('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},C=e=>Ls(xf[e]);function Ei(e){if(typeof e.showPopover=="function"){e.setAttribute("popover","manual");try{e.showPopover()}catch{e.matches(":popover-open")||e.removeAttribute("popover")}}}function ve(e,t=document.body){t.append(e),Ei(e)}var Ml=`/*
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
`;var Ef=6e3,qf=4,Tf={info:"info",success:"check",warning:"alert",error:"alert"},Le=k("bloom-notice-"),jt=new Map,Ro;function Cf(){return!document.body||!Ne(document.body)?null:(Pt("notices",Ml),Ro?.isConnected||(Ro=s("div",{class:`${Le("stack")} bloom-root`,attrs:{"data-bloom":"notices",role:"region","aria-label":"Bloom++ notices","aria-live":"polite"}}),ve(Ro)),Ro)}function kl(e){clearTimeout(e.timer),!(e.remaining<=0)&&(e.startedAt=Date.now(),e.timer=setTimeout(()=>_e(e.key),e.remaining))}function Mf(e){e.timer!==void 0&&(clearTimeout(e.timer),e.timer=void 0,e.remaining=Math.max(1,e.remaining-(Date.now()-e.startedAt)))}function kf(e,t){let o=t.type??"info",n=s("button",{class:Le("close"),attrs:{type:"button","aria-label":"Dismiss","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),_e(e)}}},C("close")),r=t.action&&s("button",{class:Le("action"),text:t.action.label,attrs:{type:"button","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),t.action?.onClick(),_e(e)}}}),i=s("div",{class:`${Le("card")} ${Le(o)}`,attrs:{role:o==="error"?"alert":"status","data-bloom-notice":e}},s("span",{class:Le("icon")},C(Tf[o])),s("div",{class:Le("body")},s("div",{class:Le("title"),text:t.title}),t.message&&s("div",{class:Le("message"),text:t.message})),r,n);return t.onClick&&(i.classList.add(Le("clickable")),i.addEventListener("click",()=>{t.onClick?.(),_e(e)})),i}function Wn(e){let t=e.key??wo("notice"),o=Cf();if(!o)return t;let n=kf(t,e),r=jt.get(t),i={key:t,el:n,options:e,remaining:e.duration??Ef,startedAt:Date.now()};n.addEventListener("pointerenter",()=>Mf(i)),n.addEventListener("pointerleave",()=>kl(i)),r?(clearTimeout(r.timer),r.el.replaceWith(n)):o.append(n),jt.set(t,i),kl(i);for(let[a]of[...jt].slice(0,Math.max(0,jt.size-qf)))_e(a);return t}function _e(e){let t=jt.get(e);t&&(jt.delete(e),clearTimeout(t.timer),t.el.remove(),t.options.onClose?.())}var Lf=new q("Landmarks"),If=2e3,Bf=1e4,Of=1024,Pf=[u.messageUnit,u.oldMessage,u.authorRole].join(", "),Ll={thread:{applies:()=>!!v()&&!!document.querySelector(Pf),selectors:[u.turn]},composer:{applies:()=>Ft()||Fn()||!!v(),selectors:[u.composerInput]},sidebar:{applies:()=>innerWidth>=Of,selectors:[u.sidebarScroll,u.rail,u.oldSidebar,u.oldRail]}},Rf={BetterNavigator:["thread"],BetterQuotes:["thread"],MessageTimestamps:["thread"],StarChats:["thread"],UserQuotes:["thread"],ComposerOpacity:["composer"],Continue:["composer"],InputHistory:["composer"],PromptQueue:["composer"],CustomSidebarIdentity:["sidebar"],NoSidebarIdentity:["sidebar"],SidebarIdentityOpacity:["sidebar"]},Wt=new Map,Vn=new Set;function Df(){let e=Date.now();for(let[t,{applies:o,selectors:n}]of Object.entries(Ll)){if(!o()){Wt.delete(t);continue}if(n.some(i=>document.querySelector(i))){Wt.delete(t),Vn.delete(t);continue}let r=Wt.get(t)??e;Wt.set(t,r),e-r>=Bf&&Vn.add(t)}}function Hf(){let e=[];for(let[o,n]of Object.entries(Rf)){let r=ee.get(o),i=r&&Ze(r)?n.filter(a=>Vn.has(a)):[];Qs(o,i.length?i.flatMap(a=>Ll[a].selectors):null),i.length&&e.push(o)}if(!e.length)return;let t=`2.0.123|${e.join(",")}`;ae("Settings","landmarkNotice")!==t&&(de("Settings","landmarkNotice",t),Lf.warn(`Page anchors missing for ${e.join(", ")}`),Wn({key:"landmarks",type:"warning",title:"Bloom++ can't find parts of this page",message:`${e.join(", ")} may not work until Bloom++ is updated. Details are in Bloom++ settings.`,duration:0}))}function Nf(){if(document.hidden){Wt.clear();return}Df(),Hf()}function Il(){return Wt.clear(),Vn.clear(),Tn(Nf,If)}var Bl={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1795874137e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795874137e3,StreamerMode:1793344667e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var W="data-bloom-tip",ht="data-bloom-tip-side",Uf=6,Ff=4,Ue=8,Gf=200,Ee,Ti=null,qi=null,Jn;function Yf(e,t){if(!Ee)return;let o=e.getBoundingClientRect(),{width:n,height:r}=Ee.getBoundingClientRect(),i=t?Ff:Uf,a=o.left+o.width/2,c=o.top+o.height/2,l=o.left-i-n,d=o.right+i,m=o.top-i-r,f=o.bottom+i,E=j=>ue(j,Ue,innerWidth-n-Ue),h=j=>ue(j,Ue,innerHeight-r-Ue),A,R;if(t==="right"||t==="left"){let j=t==="right",Y=d+n<=innerWidth-Ue,ne=l>=Ue;j&&Y||!j&&!ne&&Y?A=d:ne?A=l:A=E(j?d:l),R=h(c-r/2)}else if(t==="bottom"||t==="top"){let j=t==="bottom",Y=f+r<=innerHeight-Ue,ne=m>=Ue;j&&Y||!j&&!ne&&Y?R=f:ne?R=m:R=h(j?f:m),A=E(a-n/2)}else R=f+r<=innerHeight-Ue?f:m,A=E(a-n/2);Ee.style.left=`${A}px`,Ee.style.top=`${R}px`}function Kf(e){Ti=e,Ee??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),Ee.textContent=e.getAttribute(W);let t=e.getAttribute(ht);t?Ee.setAttribute("data-side",t):Ee.removeAttribute("data-side"),ve(Ee),Yf(e,t)}function Vt(e){if(e===Ti&&Ee?.isConnected||e===qi||(qi=e,clearTimeout(Jn),Jn=void 0,Ti=null,Ee?.remove(),!e))return;let t=e.hasAttribute(ht)?Gf:0,o=()=>{Jn=void 0,qi===e&&Kf(e)};t?Jn=setTimeout(o,t):o()}var Ol=e=>e instanceof Element?e.closest(`[${W}]`):null;function Pl(){let e=new AbortController,t={passive:!0,signal:e.signal};return document.addEventListener("pointerover",o=>Vt(Ol(o.target)),t),document.addEventListener("pointerout",o=>o.relatedTarget||Vt(null),t),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&Vt(Ol(o.target)),t),document.addEventListener("focusout",()=>Vt(null),t),document.addEventListener("pointerdown",()=>Vt(null),t),()=>{e.abort(),Vt(null)}}function et(e,t,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(e),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),t(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function N(e,t,o){return s("button",{class:xn("bloom-button",o&&`bloom-button-${o}`),text:e,attrs:{type:"button","data-bloom":"control"},on:{click:t}})}function U(e,t,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":t,"data-bloom":"control",[W]:t},on:{click:o}},C(e));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function Zn(e,t,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(t),max:String(o),step:String(n)}});a.value=String(e);let c=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{c.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,c)}function Ci(e,t,o){let n=s("select",{class:"bloom-select"},...t.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=e,n.addEventListener("change",()=>o(n.value)),n}function Do(e,t,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=e,r.addEventListener("change",()=>t(r.value)),r}var Qf=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,Rl=/\S+@\S+\.\S+/,zf=3,jf=/^\/g\/(g-p-[^/]+)\//,Wf=/^g-p-[0-9a-f]+-?/i,Dl=e=>!!e.closest(".sr-only"),Mi=e=>!!e?.querySelector(u.menuButton);function Hl(){return[...document.querySelectorAll(u.sidebarScroll)].map(e=>[e.nextElementSibling,e.parentElement?.nextElementSibling].find(Mi)).filter(e=>e!=null)}function Nl(){let e=[...document.querySelectorAll(u.oldProfile)];if(e.length)return e.map(o=>{let n=o.parentElement?.children.length===1?o.parentElement:o;return{kind:"profile",anchor:n,insert:r=>n.before(r)}});let t=Hl().map(o=>({kind:"expanded",anchor:o,insert:n=>o.prepend(n)}));for(let o of document.querySelectorAll(u.rail)){let n=[...o.children].find(Mi);n&&t.push({kind:"rail",anchor:n,insert:r=>n.before(r)})}return t}var ki=e=>!e.closest("[data-bloom]")&&(!!e.querySelector("img, [class*=rounded-full]")||Yl(e).some(t=>!Dl(t))),Ul=e=>[...e.parentElement?.children??[]].find(t=>t!==e&&t instanceof HTMLElement&&ki(t))??null;function Fl(){let e=[...document.querySelectorAll(u.oldProfile)];return e.length?e:[...Hl(),...[...document.querySelectorAll(u.rail)].map(o=>[...o.children].findLast(Mi))].map(o=>[...o?.querySelectorAll(u.menuButton)??[]].findLast(n=>ki(n)||Ul(n))).filter(o=>o!=null)}var Gl=()=>Fl().map(e=>ki(e)?e:Ul(e)).filter(e=>e!=null);function Yl(e){return[...e.querySelectorAll("*")].filter(t=>!t.children.length&&!t.closest("[data-bloom]")&&!!y(t.textContent??"")&&!(t instanceof SVGElement))}var Vf=e=>{if(/rounded-full/.test(e.getAttribute("class")??""))return!0;if(!e.clientWidth)return!1;let{borderRadius:t}=getComputedStyle(e);return t.includes("%")||Number.parseFloat(t)>=e.clientWidth/2};function $n(e,t,o){for(let n of e.querySelectorAll(`[${t}]`))n!==o&&n.removeAttribute(t);o&&!o.hasAttribute(t)&&o.setAttribute(t,"")}function Jf(e,t){if(y(e.textContent??"").length>zf)return null;let o=e.closest("button");for(let n=e;n&&n!==t&&n!==o;n=n.parentElement)if(Vf(n))return n;return null}function Li(e,t){e.hasAttribute(`data-bloom-${t}`)||e.setAttribute(`data-bloom-${t}`,"");let o=e.querySelector("img:not([data-bloom] img)"),n=Yl(e),r=o?null:n.map(m=>Jf(m,e)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==e&&e.contains(i)?i:o??r)??e.querySelector("[class*=rounded-full]:not([data-bloom] *)");$n(e,`data-bloom-${t}-avatar`,a);let c=n.filter(m=>!a?.contains(m)&&!Dl(m)),l=c.find(m=>Qf.test(y(m.textContent??""))),d=c.find(m=>Rl.test(m.textContent??""));$n(e,`data-bloom-${t}-plan`,l),$n(e,`data-bloom-${t}-email`,d),$n(e,`data-bloom-${t}-name`,c.find(m=>m!==l&&m!==d))}function Zf(e){let t=e.getAttribute("aria-expanded")==="true"&&e.getAttribute("aria-controls"),o=t?document.getElementById(t):null;return o?.matches('[role="menu"]')?o:null}function Xn(){return Fl().map(Zf).find(e=>e!=null)??[...document.querySelectorAll('[role="menu"]')].find(e=>!e.closest("[data-bloom]")&&(Rl.test(e.textContent??"")||e.querySelector('[data-testid*="log-out" i], [data-testid*="logout" i]')))??null}var Ho=e=>[...document.querySelectorAll(u.conversationLink)].filter(t=>!t.closest("[data-bloom]")&&yi(t.href)===e);function Kl(e){let t=Ho(e).find(o=>y(o.textContent??""));return t?y(t.textContent??""):null}function Ql(e){let t=new URL(e,location.origin).pathname.match(jf)?.[1];if(!t)return null;let o=[...document.querySelectorAll(`a[href*="/g/${CSS.escape(t)}"]`)].find(n=>!yi(n.href)&&y(n.textContent??""));return o?y(o.textContent??""):t.replace(Wf,"").replaceAll("-"," ")||null}var Ii=0,_n;function $f(e){if(!$(e))return;for(let o of Gl())Li(o,"profile");let t=Xn();t&&Li(t,"menu")}function Ie(){Ii++;let e=!0;return bt().then(()=>{e&&Ii&&!_n&&(_n=I($f))}),()=>{e&&(e=!1,!--Ii&&(_n?.(),_n=void 0))}}var er=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],zl=1,Jt={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Bi=e=>Object.hasOwn(Jt,e),Oi=e=>ae("Settings",e)??Jt[e],jl=(e,t)=>!Bi(e)||t!==!1||er.some(o=>o!==e&&Oi(o));function Wl(){if(ae("Settings","entryRevision")!==zl){for(let e of er)de("Settings",e);de("Settings","entryRevision",zl)}}var Xf=new q("Themes"),_f=/^https:\/\/\S+\.css(?:[?#]|$)/i,ep=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,Q=b({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function Vl(e){let t=new TextDecoder().decode(await wn(e));if(!t.trim())throw new Error("Theme file is empty.");return t}var tr=(e,t)=>{Q.store.themes=Q.store.themes.map(o=>o.id===e?{...o,...t}:o)},Jl=e=>{Q.store.themes=Q.store.themes.filter(t=>t.id!==e)};async function Zl(e){if(!_f.test(e))throw new Error("Enter an https URL that ends in .css.");if(Q.store.themes.some(n=>n.url===e))throw new Error("This theme is already added.");let t=await Vl(e),o=t.match(ep)?.[1]?.trim()||decodeURIComponent(new URL(e).pathname.split("/").pop()??e).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");Q.store.themes=[...Q.store.themes,{id:wo("theme"),name:o,url:e,css:t,enabled:!0}]}function $l(e,t,o){if(!t.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");e?tr(e,{name:t.trim(),css:o}):Q.store.themes=[...Q.store.themes,{id:wo("theme"),name:t.trim(),css:o,enabled:!0}]}async function tp(){await Promise.all(Q.store.themes.filter(e=>e.url&&e.enabled).map(async({id:e,url:t,name:o})=>{try{let n=await Vl(t??"");Q.store.themes.find(r=>r.id===e)?.css!==n&&tr(e,{css:n})}catch(n){Xf.warn(`Failed to refresh theme "${o}"`,n)}}))}var Xl=p({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:Q,styles:()=>[...Q.store.themes.filter(e=>e.enabled).map(e=>e.css),Q.store.quickCssEnabled?Q.store.quickCss:""].join(`
`),start(){tp()}});var z=k("bloom-settings-"),op=3e3,_l=(e,t)=>{let o=s("textarea",{class:`bloom-input ${z("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":t}});return o.value=e,o},Pi=(e,t)=>s("div",{class:z("section-header")},s("div",{class:z("field-label"),text:e}),s("div",{class:z("field-desc"),text:t}));function ec(){let{quickCss:e,quickCssEnabled:t}=Q.store,o=_l(e,"Quick CSS");return o.disabled=!t,o.addEventListener("input",()=>{Q.store.quickCss=o.value}),s("div",{class:z("section")},s("div",{class:z("field","field-inline")},Pi("Quick CSS","Your own CSS, applied on every page as you type."),et(t,n=>{Q.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function tc(){let e=s("div",{class:z("section")}),t=null,o=()=>s("div",{class:z("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),d=o(),m=N("Add",async()=>{m.disabled=!0,d.textContent="";try{await Zl(l.value.trim()),c()}catch(f){d.textContent=f instanceof Error?f.message:String(f),m.disabled=!1}});return s("div",{class:z("section-block")},Pi("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:z("section-row")},l,m),d)}function r(){let l=t==="new"?null:t,d=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});d.value=l?.name??"";let m=_l(l?.css??"","Theme CSS"),f=o();return s("div",{class:z("section-block")},d,m,f,s("div",{class:z("section-row")},N("Save",()=>{try{$l(l?.id??null,d.value,m.value),t=null,c()}catch(E){f.textContent=E instanceof Error?E.message:String(E)}}),N("Cancel",()=>{t=null,c()})))}function i(){return s("div",{class:z("section-block")},s("div",{class:z("field","field-inline")},Pi("Local themes","CSS stored only on this device."),!t&&N("New local theme",()=>{t="new",c()})),t&&r())}function a(l){let d,m=U("trash","Remove",()=>{if(d){clearTimeout(d),Jl(l.id),c();return}m.setAttribute("aria-pressed","true"),m.setAttribute(W,"Click again to remove"),d=setTimeout(()=>{d=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(W,"Remove")},op)});return s("div",{class:z("theme")},s("div",{class:z("theme-text")},s("div",{class:`${z("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${z("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?U("copy","Copy URL",()=>void An(l.url??"")):U("edit","Edit",()=>{t=l,c()}),m,et(l.enabled,f=>tr(l.id,{enabled:f}),`Enable ${l.name}`))}function c(){let{themes:l}=Q.store;e.replaceChildren(n(),i(),l.length?s("div",{class:z("themes")},...l.map(a)):s("div",{class:z("empty"),text:"No themes yet."}))}return c(),e}var np=new q("SettingsPanel"),g=k("bloom-settings-"),rp=10080*60*1e3,ip=3e3,oc="Toggle features. Some need a reload. Click the sliders icon to configure.",ap="Can't find its place on this page. It may need an update.",sp=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],lp=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],cp=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],up={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},rc=new Set(["chat","ui","privacy"]),V=null,No="plugins",vt="all",Ri="all",or="",Di=[],ic=()=>[...ee.values()].filter(e=>!e.hidden),dp=e=>!!e.updatedAt&&Date.now()-e.updatedAt<rp;function mp(e){switch(vt){case"favorites":return kn.has(e.name);case"recent":return dp(e);case"all":return!0;case"other":return!e.tags.some(t=>rc.has(t));case"chat":case"ui":case"privacy":return e.tags.includes(vt)}}function fp(e){switch(Ri){case"all":return!0;case"enabled":return Ze(e);case"disabled":return!Ze(e)}}function pp(e){let t=or.trim().toLowerCase();return!t||[e.name,e.description,...e.tags].some(o=>o.toLowerCase().includes(t))}function gp(e){let t=Mn.list(),o=n=>t.includes(n.name)?t.indexOf(n.name):t.length;return vt==="recent"?e.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):e.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var ac=e=>e.settings?.def??{},Ui=e=>Object.values(ac(e)).some(t=>t.type!=="custom");function bp(e,t,o){let n=ae(e.name,t)??si(o),r=i=>{if(e.name==="Settings"&&!jl(t,i))return!1;de(e.name,t,i)};switch(o.type){case"boolean":return et(n,r,o.description??t);case"slider":return Zn(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Ci(n,o.options,r);case"string":return Do(n,r,o.placeholder);case"number":return Do(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:g("component")});return Di.push(o.render(i)),i}case"custom":return null}}var hp=e=>e.replaceAll(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase());function Fi(e){if(!V)return;let t=Object.entries(ac(e)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let c=bp(e,i,a),l=a.type==="boolean",d=a.type!=="component"&&s("div",{class:g("field-label"),text:hp(i)}),m=a.description&&s("div",{class:g("field-desc"),text:a.description});return s("div",{class:g("field",l?"field-inline":"field-stacked")},(d||m)&&s("div",{class:g("field-text")},d,m),c)}),o,n=N("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},ip);return}clearTimeout(o),e.settings?.reset(),Zt(),Fi(e)},"danger"),r=s("div",{class:g("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&Zt()}},s("div",{class:g("popup"),attrs:{role:"dialog","aria-label":`${e.name} settings`}},s("div",{class:g("popup-header")},s("div",{class:g("card-icon")},C(e.icon)),s("div",{class:g("popup-title")},s("div",{class:g("card-name"),text:e.name}),s("div",{class:g("popup-authors"),text:e.authors.join(", ")})),U("close","Close",Zt)),s("p",{class:g("popup-desc"),text:e.description}),s("div",{class:g("fields")},...t),s("div",{class:g("popup-footer")},n)));V.querySelector(`.${g("modal")}`)?.append(r)}function Zt(){for(let e of Di)e();Di=[],V?.querySelector(`.${g("popup-backdrop")}`)?.remove()}function nc(e){let t=Ze(e),o=kn.has(e.name),n=Mn.has(e.name),r=!!e.required,i=Ys(e.name);return s("div",{class:[g("card",t?"card-on":"card-off"),r?g("card-required"):""].filter(Boolean).join(" ")},s("div",{class:g("card-top")},s("div",{class:g("card-icon")},C(e.icon)),s("div",{class:g("card-actions")},U("star",o?"Unstar":"Star",()=>{kn.toggle(e.name),yt()},o),r?null:U("pin",n?"Unpin":"Pin to top",()=>{Mn.toggle(e.name),yt()},n),r?s("span",{class:g("required-mark"),attrs:{"aria-label":"Required",[W]:"This plugin is required for Bloom++ to work"}},C("alert")):null,Ui(e)&&U("gear","Settings",()=>Fi(e)),et(t,a=>Vs(e,a),r?`${e.name} is required`:`Enable ${e.name}`,r))),s("div",{class:g("card-name")},e.name,Gs(e.name)&&s("span",{class:g("new-badge"),text:"New"})),s("div",{class:g("card-desc"),text:e.description,title:e.description}),i&&s("div",{class:g("card-issue"),attrs:{[W]:`Missing: ${i.join(", ")}`}},C("alert"),s("span",{text:ap})),s("div",{class:g("card-footer"),text:e.authors.join(", ")}))}function sc(){let e=ic().some(o=>!o.tags.some(n=>rc.has(n)));V?.querySelector(`.${g("tabs")}`)?.replaceChildren(...sp.filter(o=>o.id!=="other"||e).map(o=>s("button",{class:g("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===vt)},on:{click:()=>{vt=o.id,sc(),yt()}}})))}function yt(){if(!V)return;let e=ic().filter(mp),t=V.querySelector(`.${g("search")} input`);t&&(t.placeholder=`Search ${vn(e.length,"plugin")}...`);let o=gp(e.filter(d=>pp(d)&&fp(d))),n=vt==="all",r=n?o.filter(d=>!d.required):o,i=n?o.filter(d=>d.required):[],a=[...r.map(nc),...i.length?[s("div",{class:g("required-break"),attrs:{role:"separator"}}),...i.map(nc)]:[]],c=or.trim()?"No plugins match your search.":up[vt]??"No plugins available.";V.querySelector(`.${g("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:g("empty"),text:c})])}function yp(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),V?.querySelector(`.${g("popup-backdrop")}`)?Zt():$t())}var lc,Hi;function Ni(){let e=V?.querySelector(`.${g("body")}`);if(!V||!e)return;for(let o of V.querySelectorAll(`.${g("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===No));if(Zt(),No==="themes"){e.replaceChildren(tc());return}if(No==="css"){e.replaceChildren(ec());return}let t=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});t.value=or,t.addEventListener("input",()=>{or=t.value,yt()}),e.replaceChildren(s("div",{class:g("tabs"),attrs:{role:"tablist"}}),s("div",{class:g("toolbar")},s("label",{class:g("search")},C("search"),t),Ci(Ri,cp,o=>{Ri=o,yt()})),s("div",{class:g("grid")})),sc(),yt(),t.focus()}function Xt(e,t){e&&(No=e),V?(Ni(),Ei(V)):vp();let o=t&&ee.get(t);o&&Fi(o)}function vp(){V=s("div",{class:`bloom-root ${g("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:e=>e.target===e.currentTarget&&$t()}},s("div",{class:g("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:g("header")},s("div",{class:g("logo")},C("bloom")),s("h2",{class:g("title"),text:"Bloom++"}),s("span",{class:g("hint"),attrs:{"aria-label":oc,tabindex:"0",[W]:oc}},C("info")),s("div",{class:g("nav"),attrs:{role:"tablist"}},...lp.map(e=>s("button",{class:g("nav-item"),text:e.label,attrs:{type:"button",role:"tab","data-section":e.id},on:{click:()=>{No=e.id,Ni()}}}))),s("span",{class:g("version"),text:"v2.0.123"}),U("close","Close",$t)),s("div",{class:g("body")}))),V.addEventListener("keydown",e=>e.stopPropagation()),Hi=new AbortController,document.addEventListener("keydown",yp,{capture:!0,signal:Hi.signal}),ve(V),Ni(),lc=$s(yt),np.debug("Opened")}function $t(){Zt(),Hi?.abort(),lc?.(),V?.remove(),V=null}var nr=()=>V?$t():Xt();var cc=`/*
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
`;var pe=k("bloom-entry-"),wp=4,Yi="--bloom-entry-x",Ki=1,uc=4,dc=8,xp=150,Ae=b({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:Jt.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:Jt.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:Jt.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:e=>(e.append(N("Reset position",()=>{Ae.store.entryPosition=Ki})),()=>e.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:e=>(e.append(...pc().map(t=>s("div",{class:pe("menu-pick")},C(t.icon),s("span",{class:"bloom-truncate",text:t.name}),et(gc(t),o=>{Ae.store.menuPicks={...Ae.store.menuPicks,[t.name]:o}},`List ${t.name} in the menu`)))),()=>e.replaceChildren())},entryPosition:{type:"custom",default:Ki},menuPicks:{type:"custom",default:{}}}),At=new Map,tt=null,Uo,pc=()=>[...ee.values()].filter(e=>!e.hidden).toSorted((e,t)=>e.name.localeCompare(t.name)),gc=e=>Ae.store.menuPicks[e.name]??Ui(e),mc=!1,Gi=[];function Sp(e,t,o){let n=e.currentTarget,r=t.clientWidth-n.offsetWidth;if(e.button!==0||r<=0||!t.classList.contains(pe("hover")))return;let i=Ae.store.entryPosition,a=i,c=!1,l=new AbortController;n.setPointerCapture(e.pointerId),n.addEventListener("pointermove",m=>{!c&&Math.abs(m.clientX-e.clientX)<wp||(c=!0,o(),a=ue(i+(m.clientX-e.clientX)/r,0,Ki),t.style.setProperty(Yi,String(a)))},{signal:l.signal});let d=()=>{l.abort(),c&&(Ae.store.entryPosition=a,t.style.removeProperty(Yi))};n.addEventListener("pointerup",d,{signal:l.signal}),n.addEventListener("lostpointercapture",d,{signal:l.signal})}function Ep(e){let t=!1,o=s("button",{class:pe("button"),attrs:{type:"button","aria-label":"Bloom++ settings",...e==="rail"?{[W]:"Bloom++ settings",[ht]:"right"}:{}},on:{click:r=>{r.preventDefault(),r.stopPropagation(),t||nr(),t=!1},pointerdown:r=>{t=!1,e!=="rail"&&Sp(r,n,()=>{t=!0})}}},C("bloom"),e!=="rail"&&s("span",{class:pe("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${pe("wrap")} ${pe(e)}`,attrs:{"data-bloom":"entry"}},o);return n}function Fo(){clearTimeout(Uo),tt?.remove(),tt=null}function bc(){clearTimeout(Uo),Uo=setTimeout(Fo,xp)}var hc=e=>e.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function qp(e,t){if(clearTimeout(Uo),tt?.isConnected||!Ae.store.showBloomMenu)return;let o=(l,d,m)=>s("div",{class:pe("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:f=>{f.button===0&&(f.preventDefault(),f.stopPropagation(),Fo(),hc(t),m())}}},C(d),s("span",{class:"bloom-truncate",text:l})),n=pc().filter(gc);tt=s("div",{class:`bloom-root ${pe("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(Uo),pointerleave:bc}},o("Plugins","bloom",()=>Xt("plugins")),o("Themes","spark",()=>Xt("themes")),o("Quick CSS","edit",()=>Xt("css")),n.length>0&&s("div",{class:pe("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>Xt("plugins",l.name)))),ve(tt);let r=t.getBoundingClientRect(),{width:i,height:a}=tt.getBoundingClientRect(),c=r.right+uc;tt.style.left=`${c+i>innerWidth?r.left-i-uc:c}px`,tt.style.top=`${ue(e.getBoundingClientRect().top,dc,innerHeight-a-dc)}px`}function Tp(e){let t=s("div",{class:`bloom-root ${pe("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),Fo(),hc(e),nr()},pointerenter:()=>qp(t,e),pointerleave:bc}},C("bloom"),s("span",{text:"Bloom++"}),Ae.store.showBloomMenu&&s("span",{class:pe("menu-chevron")},C("chevron"))),o=e.querySelector('[role="menuitem"]');o?.parentElement?o.before(t):e.prepend(t)}function fc(){Fo();for(let e of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))e.remove();At.clear()}function Cp(){for(let e of document.querySelectorAll('[data-bloom="menu-entry"]'))e.remove()}function yc(){let{showSidebarEntry:e,showSidebarEntryOnHover:t,showAccountMenuEntry:o}=Ae.store,n=e||t?Nl():[],r=new Set(n.map(a=>a.anchor));for(let[a,c]of At)a.isConnected&&r.has(a)||(c.remove(),At.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...At.values()].includes(a)||a.remove();for(let a of n){let c=At.get(a.anchor);if(c?.isConnected||!Ne(a.anchor))continue;let l=c??Ep(a.kind);At.set(a.anchor,l),a.insert(l)}for(let a of At.values())a.classList.toggle(pe("hover"),!e);if(!o){Cp();return}let i=Xn();i&&!i.querySelector('[data-bloom="menu-entry"]')&&Tp(i),i||Fo()}function Mp(e){er.some(Oi)||(Ae.store[Bi(e??"")?e:"showSidebarEntry"]=!0),yc()}var vc=p({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:Ae,styles:()=>`${cc}.${pe("hover")}{${Yi}:${Ae.store.entryPosition}}`,start(){Wl(),fc(),Gi=[I(yc),Pl(),Ie()],!mc&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",nr),mc=!0)},stop(){for(let e of Gi)e();Gi=[],fc(),$t()},onSettingsChange:Mp});var kp=80,Lp=420;function Qi(e,t,o){return(e.x-o.x)*(t.y-o.y)-(t.x-o.x)*(e.y-o.y)}function Ip(e,t,o,n){let r=Qi(e,t,o),i=Qi(e,o,n),a=Qi(e,n,t);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function Bp(e,t){let o=(t.left+t.right)/2-(e.left+e.right)/2,n=(t.top+t.bottom)/2-(e.top+e.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?t.right:t.left;return[{x:i,y:t.top},{x:i,y:t.bottom}]}let r=n<0?t.bottom:t.top;return[{x:t.left,y:r},{x:t.right,y:r}]}function Ac(e,t){let o=ue(e.x,t.left,t.right),n=ue(e.y,t.top,t.bottom);return Math.hypot(e.x-o,e.y-n)}function rr(e){let t=e.closeDelay??kp,o=e.towardDelay??Lp,n=0,r=!1,i=null,a=null,c=()=>{document.removeEventListener("pointermove",h,!0)},l=()=>{n&&window.clearTimeout(n),n=0,c(),i=null,a=null},d=()=>{l(),r&&(r=!1,e.setHeld(!1))},m=()=>{r||(r=!0,e.setHeld(!0))},f=A=>{n&&window.clearTimeout(n),n=window.setTimeout(d,A)},E=A=>{let R=e.panel(),j=e.trigger();if(!R||!i)return!1;let Y=R.getBoundingClientRect();if(Y.width<=0&&Y.height<=0)return!1;let ne=j?.getBoundingClientRect(),[be,_r]=ne&&(ne.width||ne.height)?Bp(ne,Y):[{x:Y.left,y:Y.top},{x:Y.right,y:Y.bottom}];return Ip(A,i,be,_r)?!0:a!=null&&Ac(A,Y)<Ac(a,Y)-.25},h=A=>{let R={x:A.clientX,y:A.clientY};if(e.over(A.target)){l();return}E(R)?f(o):d(),a=R};return{enter(){l()},leave(A){if(e.over(A.relatedTarget)){l();return}i={x:A.clientX,y:A.clientY},a=i,m(),document.addEventListener("pointermove",h,!0),f(t)},dispose(){l(),r=!1}}}var wc=`/*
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
`;var M=k("bloom-nav-"),sr=80,Pp=1200,Rp=2,xc=3e4,Dp=200,Hp=.9,Np=.28,Up=24,_t=8,Fp=80,zi=80,kc=`${u.rightPanel}, ${u.summaryPanel}`,Gp={user:"\u2753",assistant:"\u{1F916}"},Yp=["wheel","touchmove","pointerdown"],mr=b({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),w=null,H=[],we=-1,wt=-1,eo=null,xt="",Wi=0,Vi=[],Qo=null,ir=null,ar=new Set,Fe,Go,Ge,Yo="",qe=[],zo=null,lr=new Set,cr=new Map,ot=!1,Kp=e=>mr.store.showAssistant||e.role==="user",Qp=e=>e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||e.messageIds[0]||e.role;function zp(e){return{role:e.role,summary:Kt(e),ids:e.messageIds,turn:e,streaming:e.streaming}}function Lc(e,t){let o=e.entries.at(-1);if(o?.role==="assistant"&&t.role==="assistant"){e.entries[e.entries.length-1]={...t,ids:[...new Set([...o.ids,...t.ids])]};return}e.entries.push(t)}function jp(){let e=[];for(let t of $e()){let o=zp(t),n=Qp(t),r=e.at(-1),i=!t.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Lc(r,o):e.push({key:n,entries:[o]})}return e}function Wp(){let e=[];for(let t of Se(wi()||v())?.chain??[]){let o={role:t.role,summary:Yn(t),ids:[t.id],turn:null,streaming:!1},n=e.at(-1);t.role==="assistant"&&n?Lc(n,o):e.push({key:t.id,entries:[o]})}return e}var to=e=>e.entries.flatMap(t=>t.ids);function ur(e,t){let o=new Set(to(e));return to(t).some(n=>o.has(n))}var Ye=e=>y(e.entries.find(t=>t.role==="user")?.summary??""),ji=(e,t)=>e.filter(o=>Ye(o)===t).length,Ji=e=>({...e,turn:null,streaming:!1});function Vp(e,t){let o=new Set(t.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return e.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return Ji(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?Ji(r):r})}))}function Sc(e,t){let o=t.entries.map((n,r)=>{let i=e.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of e.entries.slice(o.length))o.push(Ji(n));return{key:e.key,entries:o}}function Ic(){let e=Io();if(!e)return!1;let t=e.clientHeight-e.scrollHeight;return e.scrollTop-t<=Math.abs(e.scrollTop)}function Jp(e,t){let o=Vp(e,t).filter(l=>t.some(d=>d.key===l.key)||!t.some(d=>ur(d,l)));if(!t.length)return o;if(!o.length)return t;let n=t.findIndex(l=>o.some(d=>d.key===l.key));if(n<0)return Ic()?t.concat(o):o.concat(t);let r=t[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(t.slice(0,n),o.slice(i)),c=a.findIndex(l=>l.key===r);for(let l=n;l<t.length;l++){let d=t[l];if(!d)continue;let m=a.findIndex(f=>f.key===d.key);if(m>=0){let f=a[m];f&&(a[m]=Sc(f,d)),c=m}else{let f=Ye(d),E=f?a.findIndex((A,R)=>R>c&&!dr(A)&&Ye(A)===f):-1,[h]=E>=0?a.splice(E,1):[];a.splice(c+1,0,h?{...Sc(h,d),key:d.key}:d),c++}}return a}function Zp(e,t){let o=0,n=0,r=0;for(let i=1-e.length;i<t.length;i++){let a=0,c=0;for(let d=0;d<e.length;d++){let m=t[d+i],f=e[d];!m||!f||(ur(f,m)?(a+=3,c++):Ye(f)&&Ye(f)===Ye(m)&&a++)}let l=Ic()?i<r:i>r;(a>o||a===o&&c>n||a===o&&c===n&&l)&&(o=a,n=c,r=i)}return{score:o,offset:r}}function $p(e,t){let o=e.entries.map((n,r)=>{let i=t.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of t.entries.slice(o.length))o.push({...n,turn:null});return{key:e.key,entries:o}}function $i(e){return e.map(t=>({key:t.key,entries:t.entries.map(o=>({...o}))}))}function Xp(e,t,o=!0){if(!t.length)return e;if(!e.length)return t;let{score:n,offset:r}=Zp(e,t),i=$i(e);if(n>0)for(let l=0;l<i.length;l++){let d=t[l+r],m=i[l];if(!d||!m)continue;let f=Ye(m),E=!!f&&f===Ye(d)&&ji(e,f)===1&&ji(t,f)===1;(ur(m,d)||E)&&(i[l]=$p(m,d))}let a=[],c=[];for(let l=0;l<t.length;l++){let d=t[l];if(!d)continue;let m=Ye(d);!m||ji(i,m)>0||i.some(f=>ur(f,d))||o&&(n>0&&l<r?a.push(d):c.push(d))}return a.concat(i,c)}var dr=e=>e.entries.some(t=>t.turn?.el.isConnected);function _p(e,t,o){let n=e.findIndex(i=>to(i).includes(t));if(n>=0)return n+1;let r=e.find(dr);return o&&r&&to(r).includes(o)?0:e.length}function eg(e){if(zo){let{parent:t,user:o}=zo;for(let n of e.slice(_p(e,t,o))){let r=to(n);if(!dr(n)&&!(o&&r.includes(o)))for(let i of r)lr.add(i)}}return e.filter(t=>dr(t)||!to(t).some(o=>lr.has(o)))}function Bc(){qe=[],zo=null,lr.clear()}function Ec(e){return e.reduce((t,o)=>t+o.entries.length,0)}function qc(e,t){if(!e||!t.length)return;let o=cr.get(e);(!o||Ec(t)>=Ec(o))&&cr.set(e,$i(t))}function tg(){let e=wi();if(e!==Yo){Yo&&qe.length&&qc(Yo,qe),Yo=e;let n=e?cr.get(e):void 0;n?.length?(qe=$i(n),zo=null,lr.clear(),ot=!0):(Bc(),ot=!1)}let t=jp(),o=Wp();return!t.length&&!o.length&&!hl()?(qe=[],[]):(ot&&e&&!pi(e)&&(ot=!1),qe=eg(Xp(Jp(qe,t),o,!ot)),e&&qe.length&&qc(e,qe),!ot&&e&&qe.length&&pi(e)&&(ot=!0),qe.flatMap(n=>n.entries).filter(Kp).filter(n=>n.ids.length||n.summary||n.streaming))}function og(e){for(let o of e)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!K().generating||e.some(o=>o.streaming))return;let t=e.at(-1);t&&(t.role==="assistant"||!mr.store.showAssistant?t.streaming=!0:e.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function Oc(){let e=tg();return og(e),e}function Pc(e){let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,n=Math.min(t.bottom,o&&o>t.top?o:t.bottom);return{top:t.top,bottom:n}}function Rc(e){return((e.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?e:e.querySelector(".whitespace-pre-wrap")??e.querySelector(".markdown, .prose, [data-markdown-text-style]"))??e).getBoundingClientRect().top}function Tc(e){let t=H[e]?.turn?.el;return t?.isConnected?t:null}function ng(e){if(!H.length)return null;let t=e.scrollHeight-e.clientHeight,o=xi(e),n=Math.min(e.scrollTop,0),r=o?-n:t-e.scrollTop,i=o?t+n:e.scrollTop,a=t<=_t||r<=_t,c=t>_t&&i<=_t,{top:l,bottom:d}=Pc(e),m=Tc(0),f=m?Rc(m):Number.NaN,E=!!m&&f>=l-_t&&f<=l+48,h=Tc(H.length-1),A=h?.getBoundingClientRect().bottom??Number.NaN,R=!!h&&A<=d+_t&&A>=d-Fp;return a||R?"bottom":c||E?"top":null}function rg(e){let{top:t,bottom:o}=Pc(e),n=t+Math.max(o-t,0)*Np,r=[],i=-1;if(H.forEach((c,l)=>{let d=c.turn?.el;if(!d?.isConnected){r.push(Number.NaN);return}let m=Rc(d);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(H.findIndex(c=>c.turn),0);let a=r[we];return Number.isFinite(a)?i===we?we:i>we?i:a<=n+Up?we:i:i}function ig(e){let t=ng(e);return t==="bottom"?H.length-1:t==="top"?0:rg(e)}function Cc(e){mr.store.jumpEffect==="border"&&(e.classList.add(M("flash")),setTimeout(()=>e.classList.remove(M("flash")),Pp))}function fr(e){let t=H[e],o=Io();if(!t||!o)return;if(!t.turn&&!t.ids.length){wt=e,Ko(),o.scrollTo({top:xi(o)?0:o.scrollHeight});return}wt=e,eo=e?null:{chat:v(),first:t.ids[0],until:Date.now()+xc},Ko();let n=t.turn?.el;if(n?.isConnected){let d=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:d<o.clientHeight*Rp?"smooth":"auto"}),Cc(n);return}let r=H.findIndex(d=>d.turn),i=r>=0&&e<r?-1:1,a=++Wi,c=Date.now()+xc,l=()=>{let d=Io();if(a!==Wi||Date.now()>c||!d)return;H=Oc();let m=H.find(E=>E.ids.some(h=>t.ids.includes(h)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Cc(m),wt=H.findIndex(E=>E.turn?.el===m),Ko();return}let f=d.scrollTop;d.scrollBy({top:i*d.clientHeight*Hp,behavior:"instant"}),d.scrollTop===f?setTimeout(l,Dp):requestAnimationFrame(l)};l()}function ag(e,t){return s("button",{class:M("row"),attrs:{type:"button","data-index":String(t),"data-message-id":e.ids[0]??""},on:{click:()=>fr(t)}},s("span",{text:Gp[e.role]}),s("span",{class:"bloom-truncate",text:Ce(e.summary||"\u2026",sr)}))}function sg(e){let t=1/0;for(let o of document.querySelectorAll(kc)){if(!mt(o))continue;let n=o.getBoundingClientRect();n.width<zi||n.height<zi||n.left<e.left+zi||n.left<t&&(t=n.left)}return Number.isFinite(t)?t:null}function Mc(e){if(!w)return;let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,r=Math.min(t.bottom,o&&o>t.top?o:t.bottom)-t.top,i=Math.min(t.right,sg(t)??1/0);w.style.right=`${document.documentElement.clientWidth-i}px`,w.style.top=`${t.top}px`,w.style.height=r>1?`${r}px`:""}function lg(){let e=Io();if(H=Oc(),!H.length||!e){Ge?.dispose(),Ge=void 0,w?.remove(),w=null,xt="";return}if(Qo!==e){Go?.abort(),Go=new AbortController,e.addEventListener("scroll",Ve(Ko),{passive:!0,signal:Go.signal});for(let n of Yp)e.addEventListener(n,Hc,{passive:!0,signal:Go.signal});Qo=e,Fe?.disconnect(),Fe=new ResizeObserver(()=>{e.isConnected&&Mc(e)}),Fe.observe(e),ir=null,ar=new Set}let t=te();if(t&&t!==ir&&Fe&&(Fe.observe(t),ir=t),Fe)for(let n of document.querySelectorAll(kc))ar.has(n)||(Fe.observe(n),ar.add(n));mg(),Mc(e);let o=JSON.stringify(H.map(n=>[n.role,n.ids]));o!==xt?(xt=o,wt=-1,ug(),eo&&Date.now()<eo.until&&eo.chat===v()&&H[0]?.ids[0]!==eo.first&&fr(0)):cg(),Ko()}function Ko(){if(!w||!Qo)return;we=wt>=0?wt:ig(Qo),w.querySelectorAll(`.${M("tick")}`).forEach((t,o)=>t.classList.toggle(M("tick-current"),o===we)),w.querySelectorAll(`.${M("row")}`).forEach(t=>t.setAttribute("aria-current",String(Number(t.dataset.index)===we)));let e=w.querySelector(`.${M("toc-head")}`);e&&(e.textContent=`${we+1} / ${H.length}`)}function cg(){w?.querySelectorAll(`.${M("tick")}`).forEach((e,t)=>{let o=H[t],n=Ce(o.summary,sr);e.title!==n&&(e.title=n),e.classList.toggle(M("tick-streaming"),o.streaming)}),w?.querySelectorAll(`.${M("row")}`).forEach(e=>{let t=e.lastElementChild,o=Ce(H[Number(e.dataset.index)].summary||"\u2026",sr);t&&t.textContent!==o&&(t.textContent=o)})}function ug(){w?.querySelector(`.${M("rail")}`)?.replaceChildren(...H.map((t,o)=>s("button",{class:xn(M("tick"),M(`tick-${t.role}`),t.streaming&&M("tick-streaming"),o===we&&M("tick-current")),title:Ce(t.summary,sr),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":t.ids[0]??""},on:{click:()=>fr(o)}}))),w?.querySelector(`.${M("toc-list")}`)?.replaceChildren(...H.map(ag))}var Be=Ve(lg);function Zi(e){if(e===w)return;let t=e.__bloomNavStop;if(t&&t!==Xi)try{t()}catch{}e.isConnected&&e!==w&&e.remove()}function Dc(){let e=[...document.querySelectorAll('[data-bloom="navigator"]')];if(w&&!w.isConnected&&(w=null),w&&e.includes(w)){for(let t of e)Zi(t);return}w=e[0]??null;for(let t of e.slice(1))Zi(t)}function dg(){Ge?.dispose(),Ge=rr({over:e=>e instanceof Node&&!!w?.contains(e),trigger:()=>w?.querySelector(`.${M("rail")}`),panel:()=>w?.querySelector(`.${M("toc")}`),setHeld:e=>w?.classList.toggle(M("open"),e)})}function mg(){Dc(),w&&!w.querySelector(`.${M("rail")}`)&&(w.remove(),w=null,xt=""),w||(w=s("div",{class:`bloom-root ${M("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>Ge?.enter(),pointerleave:e=>Ge?.leave(e)}},s("div",{class:M("rail")}),s("div",{class:M("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:M("toc")},s("div",{class:M("toc-head")}),s("div",{class:M("toc-list")}))),xt=""),Ge||dg(),w.isConnected||document.body.append(w),w.querySelector(`.${M("tick")}`)||(xt=""),w.__bloomNavStop=Xi}function Hc(){wt=-1,eo=null,Wi++}function Xi(){for(let e of Vi)e();Vi=[],Go?.abort(),Fe?.disconnect(),Fe=void 0,Qo=null,ir=null,ar=new Set,removeEventListener("keydown",Nc,!0),removeEventListener("resize",Be),Ge?.dispose(),Ge=void 0,w&&delete w.__bloomNavStop,w?.remove(),w=null,xt="",Bc(),cr.clear(),Yo="",ot=!1;for(let e of document.querySelectorAll('[data-bloom="navigator"]'))Zi(e)}var fg=e=>!!e&&(e.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!e.closest("[contenteditable='true']"));function Nc(e){if(!w||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||fg(document.activeElement)||_("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:we-1,ArrowDown:we+1,Home:0,End:H.length-1}[e.key];if(o==null){Hc();return}o<0||o>=H.length||(e.preventDefault(),e.stopPropagation(),fr(o))}var Uc=p({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:mr,styles:wc,start(){Dc(),Vi=[I(e=>$(e)&&Be()),ye(Be),X.on("conversation",Be),X.on("generate-start",({parentId:e,userId:t})=>{e&&(zo={parent:e,user:t},Be())}),T.on("rise",Be),T.on("fall",Be)],addEventListener("keydown",Nc,!0),addEventListener("resize",Be,{passive:!0}),Be()},stop:Xi,onSettingsChange:Be});var Fc=`/*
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
`;var se=k("bloom-quotes-"),sa="BloomBetterQuotes",gg=40,Qc=8,bg=1800,oa=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,Gc=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,St=b({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),_i,ea,oo,ta=!1,na=0,pr=null,gr=null,Ke=null;function la(){return location.pathname.match(/\/c\/(?!local-)([\w-]+)/)?.[1]??(new URLSearchParams(location.search).get("temporary-chat")==="true"?"temporary":"draft")}function hr(){try{let e=JSON.parse(sessionStorage.getItem(sa)??"[]");return Array.isArray(e)?e.filter(t=>!!t&&typeof t=="object"&&typeof t.id=="string"&&typeof t.text=="string"&&!!t.text):[]}catch{return[]}}function ca(e){try{sessionStorage.setItem(sa,JSON.stringify(e.slice(-gg)))}catch{}}function jo(e){return hr().find(t=>t.id===e)?.text??""}function hg(e,t){let o=hr().filter(n=>n.id!==e);o.push({id:e,text:t}),ca(o)}function ra(e=la()){ca(hr().filter(t=>t.id!==e)),br()}function yg(e){let t=jo("draft");if(!t||jo(e))return;let o=hr().filter(n=>n.id!=="draft");o.push({id:e,text:t}),ca(o)}function ia(e){return`${e.getAttribute("aria-label")??""} ${e.getAttribute("title")??""}`}function vg(e){let t=ia(e);return Gc.test(t)&&!/quote|引用/.test(t)?!1:/quote|引用/.test(t)&&oa.test(t)?!0:oa.test(t)&&!Gc.test(t)}function zc(e){let t=e.cloneNode(!0),o=[...t.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of t.querySelectorAll("*"))!r.children.length&&n.has(y(r.textContent??""))&&r.remove();return y(t.textContent??"")}function Ag(e){let t=te(),o=e.parentElement,n=0;for(;o&&o!==t&&n<5;){if(n++,o.matches(u.composerInput)||o.querySelector(u.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=zc(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function yr(){let e=te();if(!e)return null;for(let t of e.querySelectorAll("button, [role='button']")){if(t.closest("[data-bloom]")||!vg(t))continue;let o=Ag(t),n=o?zc(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:t}}return null}function wg(e){let t=e.closest(u.searchUnit)??e.closest(u.oldMessage);return t&&(Yt(t)??t.getAttribute("data-message-author-role"))==="user"?t:null}function ua(e){return y(e).slice(0,48)}function xg(e,t){let o=ua(e);if(o.length<Qc)return null;let n=null;for(let r of Bo()){if(t&&(r===t||t.contains(r)||r.contains(t)))continue;let i=y(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function Sg(e,t){let o=ua(t),n=e;for(let r of e.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&y(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${se("hit")}`)?.classList.remove(se("hit")),n.classList.add(se("hit")),window.clearTimeout(na),na=window.setTimeout(()=>n.classList.remove(se("hit")),bg)}function Yc(e){let t=e.closest(u.timelineScroll)??document.scrollingElement;if(!(t instanceof HTMLElement)&&t!==document.scrollingElement)return;let o=e.getBoundingClientRect();if(o.height<1||!t)return;let n=t.getBoundingClientRect(),r=te()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||t.scrollTo({top:t.scrollTop+a,behavior:"smooth"})}function da(){if(!Ke||!pr?.isConnected)return;let e=pr.getBoundingClientRect();e.width<1||(Ke.style.top=`${Math.max(8,e.top+8)}px`,Ke.style.left=`${Math.max(8,e.right-Ke.offsetWidth-8)}px`)}function Eg(e,t,o){pr=e,gr=t,Ke??=s("button",{class:`bloom-root ${se("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),Ke.isConnected||document.body.append(Ke),Sg(e,o),da()}function Kc(){Ke?.remove(),Ke=null,pr=null,gr=null,document.querySelector(`.${se("hit")}`)?.classList.remove(se("hit"))}function jc(){return document.querySelector('[data-bloom="quote-chip"]')}function br(){jc()?.remove()}function qg(e){let o=te()?.getBoundingClientRect();!o||o.width<8||(e.style.width=`${Math.max(120,o.width-24)}px`,e.style.left=`${o.left+12}px`,e.style.top=`${Math.max(8,o.top-e.offsetHeight-8)}px`)}function Tg(e){let t=jc();t||(t=s("div",{class:`bloom-root ${se("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:se("text")}),s("button",{class:se("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(t));let o=t.querySelector(`.${se("text")}`),n=y(e);o&&o.textContent!==n&&(o.textContent=n),t.dataset.text=e,qg(t)}function aa(){if(!ta){ta=!0;try{let e=la(),t=yr();St.store.persistAcrossChats&&t&&jo(e)!==t.text&&hg(e,t.text);let o=St.store.persistAcrossChats?jo(e):"";!o||t&&y(t.text)===y(o)?br():Tg(o),da()}finally{ta=!1}}}function Cg(e){let t=e.closest('[data-bloom="quote-chip"]');if(t instanceof HTMLElement&&!e.closest(`.${se("x")}`)){let i=t.dataset.text??t.querySelector(`.${se("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:t}:null}let o=e.closest("blockquote");if(o instanceof HTMLElement&&!e.closest("a, button")){let i=wg(o),a=y(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=te();if(!n||!n.contains(e)||gt(e)||e.closest("button, [role='button']"))return null;let r=yr();return!r||!r.row.contains(e)?null:{text:r.text,skip:null,origin:r.row}}function Mg(e){let{target:t}=e;if(!(t instanceof Element))return;if(t.closest('[data-bloom="quote-back"]')){e.preventDefault(),e.stopPropagation(),gr?.isConnected&&Yc(gr);return}if(t.closest(`.${se("x")}`)){e.preventDefault(),e.stopPropagation(),ra();return}let o=yr();if(o&&(t===o.dismiss||o.dismiss.contains(t))){ra();return}if(kg(t)&&Wc(),!St.store.jumpToPassage)return;let n=Cg(t);if(!n)return;let r=xg(n.text,n.skip);r&&(e.preventDefault(),e.stopPropagation(),Eg(r,n.origin,n.text),Yc(r))}function kg(e){let t=e.closest("button, [role='button']");return!(t instanceof HTMLElement)||t.closest("[data-bloom]")||!te()?.contains(t)?!1:/send|submit|发送|提交/i.test(ia(t))&&!oa.test(ia(t))}function Lg(e){return!(e instanceof KeyboardEvent)||e.key!=="Enter"||e.shiftKey||e.isComposing?!1:gt(e.target)}function Wc(){if(!St.store.persistAcrossChats)return;let e=la(),t=jo(e);if(t){if(!yr()){let o=B(),n=ua(t);n.length>=Qc&&!y(o).includes(n)&&fe(`> ${t}

${o}`.trim())}ra(e)}}function Ig(e){Lg(e)&&Wc()}function Bg(e){!e.prevId&&e.id&&yg(e.id),aa()}var Vc=p({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:St,styles:Fc,onSettingsChange(e){e==="jumpToPassage"&&!St.store.jumpToPassage&&Kc(),e==="persistAcrossChats"&&!St.store.persistAcrossChats&&(sessionStorage.removeItem(sa),br()),aa()},start(){oo=new AbortController,document.addEventListener("pointerdown",Mg,{capture:!0,signal:oo.signal}),document.addEventListener("keydown",Ig,{capture:!0,signal:oo.signal}),addEventListener("scroll",da,{capture:!0,passive:!0,signal:oo.signal}),ea=ye(Bg),_i=I(e=>$(e)&&aa())},stop(){oo?.abort(),oo=void 0,ea?.(),ea=void 0,_i?.(),_i=void 0,window.clearTimeout(na),Kc(),br()}});var Zc=[{label:"Emoji",value:"original"},{label:"Badge",value:"badge"},{label:"Dot",value:"dot"},{label:"Tint",value:"hole"},{label:"Fill",value:"bg"}],wr={rotate:"#3B82F6",done:"#22C55E",ready:"#F59E0B",error:"#EF4444"},Og={rotate:"\u{1F504}",done:"\u2714\uFE0F",ready:"\u{1F44D}",error:"\u{1F6AB}"},Pg="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001zm-8.381 11.558a4.199 4.199 0 01-2.675-.954c.034-.018.093-.05.132-.074l4.44-2.53a.71.71 0 00.364-.623v-6.176l1.877 1.069c.02.01.033.029.036.05v5.115c-.003 2.274-1.87 4.118-4.174 4.123zM4.192 17.78a4.059 4.059 0 01-.498-2.763c.032.02.09.055.131.078l4.44 2.53c.225.13.504.13.73 0l5.42-3.088v2.138a.068.068 0 01-.027.057L9.9 19.288c-1.999 1.136-4.552.46-5.707-1.51h-.001zM3.023 8.216A4.15 4.15 0 015.198 6.41l-.002.151v5.06a.711.711 0 00.364.624l5.42 3.087-1.876 1.07a.067.067 0 01-.063.005l-4.489-2.559c-1.995-1.14-2.679-3.658-1.53-5.63h.001zm15.417 3.54l-5.42-3.088L14.896 7.6a.067.067 0 01.063-.006l4.489 2.557c1.998 1.14 2.683 3.662 1.529 5.633a4.163 4.163 0 01-2.174 1.807V12.38a.71.71 0 00-.363-.623zm1.867-2.773a6.04 6.04 0 00-.132-.078l-4.44-2.53a.731.731 0 00-.729 0l-5.42 3.088V7.325a.068.068 0 01.027-.057L14.1 4.713c2-1.137 4.555-.46 5.707 1.513.487.833.664 1.809.499 2.757h.001zm-11.741 3.81l-1.877-1.068a.065.065 0 01-.036-.051V6.559c.001-2.277 1.873-4.122 4.181-4.12.976 0 1.92.338 2.671.954-.034.018-.092.05-.131.073l-4.44 2.53a.71.71 0 00-.365.623l-.003 6.173v.002zm1.02-2.168L12 9.25l2.414 1.375v2.75L12 14.75l-2.415-1.375v-2.75z",ma=32,xr=64,fa="#FCFCFC",pa="#111111",Rg=14,Sr=51.5,Dg=12.5,Hg=9.75,Jc=52,Ng=10.5,Ug=7.75,Fg={rotate:e=>e.arc(Sr,Sr,6,-Math.PI/2,Math.PI*.7),done:e=>{e.moveTo(46.5,51.75),e.lineTo(50,55.25),e.lineTo(56.75,47.5)},ready:e=>{e.moveTo(51.5,56.5),e.lineTo(51.5,46.5),e.moveTo(46.5,51.25),e.lineTo(51.5,46.25),e.lineTo(56.5,51.25)},error:e=>{e.moveTo(47.25,47.25),e.lineTo(55.75,55.75),e.moveTo(55.75,47.25),e.lineTo(47.25,55.75)}};function vr(e){let t=document.createElement("canvas");t.width=t.height=ma;let o=t.getContext("2d");return o?(o.scale(ma/xr,ma/xr),e(o),t.toDataURL("image/png")):""}function Ar(e,t,o){e.save(),e.translate(8,8),e.scale(2,2);let n=new Path2D(Pg);o&&(e.strokeStyle=pa,e.lineWidth=1.35,e.lineJoin="round",e.stroke(n)),e.fillStyle=t,e.fill(n,"evenodd"),e.restore()}function Er(e,t,o,n){e.beginPath(),e.arc(t,t,o,0,Math.PI*2),e.fillStyle=n,e.fill()}function Gg(e,t){Er(e,Sr,Dg,pa),Er(e,Sr,Hg,wr[t]),e.strokeStyle="#fff",e.lineWidth=2.2,e.lineCap="round",e.lineJoin="round",e.beginPath(),Fg[t](e),e.stroke()}function Yg(e,t){e.beginPath(),e.roundRect(0,0,xr,xr,Rg),e.fillStyle=t,e.fill()}var Kg=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${e}</text></svg>`)}`;function $c(e,t){switch(e){case"original":return Kg(Og[t]);case"hole":return vr(o=>Ar(o,wr[t],!0));case"bg":return vr(o=>{Yg(o,wr[t]),Ar(o,fa,!1)});case"dot":return vr(o=>{Ar(o,fa,!0),Er(o,Jc,Ng,pa),Er(o,Jc,Ug,wr[t])});case"badge":return vr(o=>{Ar(o,fa,!0),Gg(o,t)})}}var Vo="bloom-chat-state-favicon",Jo="data-bloom-rel",ha="data-bloom-media",Xc="bloom-parked-icon",Qg="/favicon.ico",eu=b({style:{type:"select",description:"How the tab icon shows the chat state.",options:Zc,default:"bg"}}),nt=null,tu="",qr=null,ou="",_c=new Map,ya,ga=[],nu=()=>[...document.head.querySelectorAll(`link[rel~="icon"], link[${Jo}]`)];function va(){for(let e of nu())e.id!==Vo&&(e.hasAttribute(Jo)||(ou||=e.href,e.setAttribute(Jo,e.rel),e.setAttribute(ha,e.getAttribute("media")??"")),e.rel!==Xc&&(e.rel=Xc),e.media!=="not all"&&(e.media="not all"))}function zg(){for(let e of nu()){let t=e.getAttribute(Jo);if(t==null)continue;e.rel=t;let o=e.getAttribute(ha);o?e.media=o:e.removeAttribute("media"),e.removeAttribute(Jo),e.removeAttribute(ha)}}function ru(){let e=document.getElementById(Vo);return e||(e=document.createElement("link"),e.id=Vo,e.rel="icon"),document.head.lastElementChild!==e&&document.head.append(e),e}function jg(e){if(e==="wait")return ou||Qg;let t=eu.store.style,o=`${t}:${e}`,n=_c.get(o);return n||_c.set(o,n=$c(t,e)),n}function ba(e){if(e)return"rotate";let t=B();return nt&&t&&t!==tu&&(nt=null),nt==="error"?"error":nt==="done"?"done":t?"ready":"wait"}function Wo(e,t=!1){if(e===qr&&!t)return;qr=e;let o=ru(),n=jg(e);o.type=n.startsWith("data:image/png")?"image/png":"",o.href!==n&&(o.href=n)}function Wg(){ya=new MutationObserver(()=>{va(),document.head.lastElementChild?.id!==Vo&&ru()}),ya.observe(document.head,{childList:!0})}var iu=p({name:"ChatStateFavicons",description:"Show the chat state in the tab icon: generating, done, draft ready or error.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"favicon",enabledByDefault:!0,startAt:"HostReady",settings:eu,start(){va(),Wo(ba(K().generating),!0),Wg(),ga=[T.on("rise",()=>{nt=null,Wo("rotate")}),T.on("fall",({outcome:e})=>{nt=e==="done"||e==="error"?e:null,tu=B(),Wo(ba(!1))}),T.on("context",({migrated:e})=>{e||(nt=null)}),T.on("tick",({generating:e})=>{va(),Wo(ba(e))})]},stop(){for(let e of ga)e();ga=[],ya?.disconnect(),document.getElementById(Vo)?.remove(),zg(),qr=null,nt=null},onSettingsChange(){Wo(qr??"wait",!0)}});var rt="data-bloom-invite",Vg=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,au=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',Jg={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${u.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${rt}]`,`div:has(> [${rt}]:only-child)`]},su=b({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),Tr,Aa=!1;function Zg(e){if($(e))for(let t of document.querySelectorAll(`${au}, [${rt}]`))!t.matches(au)||!Vg.test(y(t.textContent??""))?t.removeAttribute(rt):t.hasAttribute(rt)||t.setAttribute(rt,"")}var lu=p({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:su,styles:()=>We(Object.entries(Jg).flatMap(([e,t])=>su.store[e]?t:[])),start(){Aa=!0,bt().then(()=>{Aa&&!Tr&&(Tr=I(Zg))})},stop(){Aa=!1,Tr?.(),Tr=void 0;for(let e of document.querySelectorAll(`[${rt}]`))e.removeAttribute(rt)}});var $g=new Set(["chatgpt","new chat","\u65B0\u804A\u5929"]);function Xg(){let e=y(document.title.replace(/\s*[|–-]\s*ChatGPT$/i,""));return e&&!$g.has(e.toLowerCase())?e:null}function Et(e){return e?Se(e)?.title??Kl(e)??(e===v()?Xg():null):null}var xa="complete-toast",_g=1e3,Sa=b({keepUntilDismissed:{type:"boolean",description:"Don't auto-close the toast. Dismiss with \xD7, or by opening the chat.",default:!1},duration:{type:"slider",description:"Seconds before the toast closes. Ignored when Keep Until Dismissed is on.",min:0,max:20,default:6,unit:"s"}}),Ea=null,wa=[];function eb(e){let t=Ho(e)[0];t?t.click():location.assign(`/c/${e}`)}function tb(e){Ea=e,Wn({key:xa,title:Et(e)??"ChatGPT",message:"Response ready",type:"success",onClick:()=>eb(e),onClose:()=>{Ea=null},duration:Sa.store.keepUntilDismissed?0:Sa.store.duration*_g})}var cu=p({name:"CompleteToast",description:"Show a toast when a chat you left finishes answering. Click it to open that chat.",authors:["Bloom contributors"],tags:["chat"],icon:"check",enabledByDefault:!0,settings:Sa,start(){wa=[T.on("background",({conversationId:e})=>tb(e)),ye(({id:e})=>e===Ea&&_e(xa))]},stop(){for(let e of wa)e();wa=[],_e(xa)}});var no=`form:has(:is(${u.composerInput})), ${u.oldComposerForm}`,Cr='[class*="ComposerLayoutBody"]',Ta='[class*="ComposerLayoutRoot"]',ob='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',nb=`:is(${no}) ${Cr}, :is(${no}):not(:has(${Cr})) ${Ta}, :is(${no}):not(:has(${Cr})):not(:has(${Ta})) :is(${ob})`,rb='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',ib='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',ab="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))";var sb="composer-fill",uu=b({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function lb(){let{opacity:e,blur:t}=uu.store;if(e>=100)return"";let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${ab} ${e}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${t}px)!important;-webkit-backdrop-filter:blur(${t}px)!important`;return`:is(${rb}), :is(${no}){${o}}:is(${ib}){display:none!important}${nb}{${n}}:is(${no}):has(${Cr}) ${Ta}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${no}) :is(${u.composerInput}){background-color:transparent!important}`}function qa(){for(let e of document.querySelectorAll(`[data-bloom="${sb}"]`))e.remove()}var du=p({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:uu,styles:lb,start(){qa()},stop(){qa()},onSettingsChange(){qa()}});var cb=1200,ub=8e3,db=150,mb=20,mu=6,ka="continue where you left",fb=/message delivery timed out|please try again/i,fu=/waiting for the complete answer/i,pu=b({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:ka,placeholder:ka}}),Ca=[],kr=0,Zo=!1,$o=0,io="",Mr="",La=0,ao=!1,Xo=!1,Lr=!0,ro="",Ia=0,Ir=!1,pb=()=>pu.store.prompt.trim()||ka;function gu(){return(_(u.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function bu(){let e=gu();return!e||fu.test(e)||!fb.test(e)?"":e}function gb(){let e=gu();return e&&fu.test(e)?e:""}function bb(){let e=Gt()?.querySelectorAll(u.turn),t=e?.[e.length-1];return`${t?.getAttribute("data-turn-key")??""}:${t?.textContent?.length??0}`}function hu(e,t,o){if(o===kr){if(K().generating||B()!==e||t>=mb){ao=!1,K().generating||(io="");return}On(),setTimeout(()=>hu(e,t+1,o),db)}}function hb(e){let t=kr;if(K().generating||B()&&B()!==e){ao=!1,io="";return}fe(e),Ir=!0,To(()=>{t===kr&&hu(e,0,t)})}function yu(e){return e===io||$o>=mu||K().generating||B()?!1:(io=e,$o+=1,ao=!0,hb(pb()),!0)}function yb(){if(Zo||ao||Xo)return;let e=Date.now(),t=bu();if(t){if(ro="",t!==Mr){Mr=t,La=e;return}if(e-La<cb)return;yu(`${v()??""}:${t}`);return}if(Mr="",!gb()){Lr=!0,ro="";return}if(!Lr||!K().generating||B())return;let n=`${v()??""}:${bb()}`;if(n!==ro){ro=n,Ia=e;return}if(e-Ia<ub||$o>=mu)return;let r=Ut();r&&(Xo=!0,r.click())}function Ma(){kr+=1,Zo=!1,$o=0,io="",Mr="",La=0,ao=!1,Xo=!1,Lr=!0,ro="",Ia=0,Ir=!1}var vu=p({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:pu,start(){Ma(),Ca=[T.on("rise",()=>{Zo=!1,io="",ao=!1,Ir&&(Ir=!1,Lr=!1,ro="")}),T.on("fall",({outcome:e})=>{if(Xo){Xo=!1,e==="left"?Zo=!0:yu(`${v()??""}:stall`);return}(e==="stopped"||e==="left")&&(Zo=!0),e==="done"&&!bu()&&($o=0)}),T.on("context",({migrated:e})=>{e||Ma()}),T.on("tick",yb)]},stop(){for(let e of Ca)e();Ca=[],Ma()}});var Qe=k("bloom-csi-"),vb=256,Ab=160,Br=1,Au=4,wb=.1,xb=.0015,Sb=250;function Eb(e){return new Promise((t,o)=>{let n=new FileReader;n.onload=()=>t(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(e)})}function qb(e){return new Promise((t,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=e})}function Tb(e,t){let o=Math.max(1/e.naturalWidth,1/e.naturalHeight)*t.zoom,n=1/(2*e.naturalWidth*o),r=1/(2*e.naturalHeight*o);return{zoom:t.zoom,x:ue(t.x,n,1-n),y:ue(t.y,r,1-r)}}function wu(e,t,o){let n=e.width,r=e.getContext("2d");if(!r)return;let i=Math.max(n/t.naturalWidth,n/t.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(t,n/2-o.x*t.naturalWidth*i,n/2-o.y*t.naturalHeight*i,t.naturalWidth*i,t.naturalHeight*i)}function Cb(e,t){let o=s("canvas");return o.width=o.height=vb,wu(o,e,t),o.toDataURL("image/png")}function xu(e){let t=null,o={x:J.store.cropX,y:J.store.cropY,zoom:J.store.cropZoom},n,r=s("canvas",{class:Qe("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=Ab*devicePixelRatio;let i=s("div",{class:`bloom-muted ${Qe("status")}`}),a=s("div",{class:Qe("zoom")}),c=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(h,A=!0){t&&(o=Tb(t,h),wu(r,t,o),A&&(clearTimeout(n),n=setTimeout(()=>{t&&(J.store.cropX=o.x,J.store.cropY=o.y,J.store.cropZoom=o.zoom,J.store.avatarUrl=Cb(t,o))},Sb)))}function d(){a.replaceChildren(Zn(o.zoom,Br,Au,wb,"\xD7",h=>l({...o,zoom:h})))}async function m(h,A){i.textContent="";try{t=await qb(h),A&&(J.store.avatarSource=h,o={x:.5,y:.5,zoom:Br}),e.classList.add(Qe("has-image")),d(),l(o,A)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let f=h=>{h?.type.startsWith("image/")&&Eb(h).then(A=>m(A,!0))};c.addEventListener("change",()=>f(c.files?.[0])),r.addEventListener("wheel",h=>{t&&(h.preventDefault(),l({...o,zoom:ue(o.zoom*(1-h.deltaY*xb),Br,Au)}),d())},{passive:!1}),r.addEventListener("pointerdown",h=>{if(!t)return;r.setPointerCapture(h.pointerId);let A={...o},R=r.getBoundingClientRect(),j=Y=>{if(!t)return;let ne=Math.max(R.width/t.naturalWidth,R.height/t.naturalHeight)*o.zoom;l({...o,x:A.x-(Y.clientX-h.clientX)/(t.naturalWidth*ne),y:A.y-(Y.clientY-h.clientY)/(t.naturalHeight*ne)})};r.addEventListener("pointermove",j),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",j),{once:!0})});let E=s("div",{class:Qe("cropper"),attrs:{tabindex:"0"},on:{paste:h=>f([...h.clipboardData?.files??[]].find(A=>A.type.startsWith("image/"))),dragover:h=>h.preventDefault(),drop:h=>{h.preventDefault(),f(h.dataTransfer?.files[0])}}},s("div",{class:Qe("stage")},r),s("div",{class:Qe("controls")},Do("",h=>h.trim()&&void m(h.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:Qe("buttons")},N("Choose file",()=>c.click()),N("Reset crop",()=>{l({x:.5,y:.5,zoom:Br}),d()}),N("Clear",()=>{t=null,e.classList.remove(Qe("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),J.store.avatarUrl="",J.store.avatarSource=""},"danger")),a,i,c));return e.append(E),J.store.avatarSource&&m(J.store.avatarSource,!1),()=>{clearTimeout(n),e.replaceChildren()}}var Su=`/*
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
`;var _o="data-bloom-csi-avatar",Ba="data-bloom-csi-sized",Cu="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",kb=32,J=b({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:e=>xu(e)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),Eu=[];function Mu(e){e.removeAttribute(_o),e.removeAttribute(Ba)}function qu(e){return(J.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${e}]`)])}function Tu(e=[]){if(!$(e))return;let t=J.store.displayName.trim()||null,o=!!J.store.avatarUrl,n=new Set(t?qu("name"):[]);for(let i of document.querySelectorAll(Cu))n.has(i)||ft(i,null);for(let i of n)ft(i,t);let r=new Set(o?qu("avatar"):[]);for(let i of document.querySelectorAll(`[${_o}]`))r.has(i)||Mu(i);for(let i of r)i.hasAttribute(_o)||i.setAttribute(_o,""),i.toggleAttribute(Ba,!i.closest('[role="menu"]'))}function Lb(){let e=J.store.avatarUrl;return e?`:root{--bloom-csi-url:url("${e.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${J.store.avatarSize}px}:is(${u.rail}, ${u.oldRail}) [${Ba}]{--bloom-csi-size:${kb}px}`:""}var ku=p({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:J,styles:()=>`${Lb()}
${Su}`,start(){Eu=[Ie(),I(Tu)]},stop(){for(let e of Eu)e();for(let e of document.querySelectorAll(`[${_o}]`))Mu(e);for(let e of document.querySelectorAll(Cu))ft(e,null)},onSettingsChange(){Tu()}});var so=k("bloom-greeting-"),Lu=30,Iu=100;function Bu(e){let t=-1,o=s("textarea",{class:`bloom-input ${so("input")}`,attrs:{maxlength:String(Iu),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=N("Add",i),r=s("div",{class:so("list")});function i(){let l=o.value.trim().slice(0,Iu);if(!l)return;let d=[...P.store.greetings];t>=0?d[t]=l:d.length<Lu&&d.push(l),P.store.greetings=d,t=-1,o.value="",a()}function a(){let{greetings:l}=P.store;n.textContent=t>=0?"Save":"Add",n.disabled=t<0&&l.length>=Lu,r.replaceChildren(...l.length?l.map((d,m)=>s("div",{class:so("row",m===t?"row-editing":"row-idle")},s("div",{class:so("text"),text:d}),U("edit","Edit",()=>{t=m,o.value=d,o.focus(),a()}),U("trash","Delete",()=>{P.store.greetings=l.filter((f,E)=>E!==m),t===m&&(t=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),e.append(s("div",{class:so("editor")},r,s("div",{class:so("form")},o,n))),a();let c=Nt((l,d)=>l==="GreetingCustomizer"&&d==="greetings"&&a());return()=>{c(),e.replaceChildren()}}var Ou=`/*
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
`;var Pr="data-bloom-greeting",Bb=1e3,Ob=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],P=b({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:e=>Bu(e)},greetings:{type:"custom",default:Ob},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),Or,Pu=[],Oa,nn=()=>Ft()&&!ke(),Pb=e=>e.replaceAll(/\s*\n\s*/g," ").trim(),Du=()=>P.store.greetings.filter(e=>typeof e=="string"&&e.trim());function rn(){let e=Du();if(e.length)if(P.store.order==="random"&&e.length>1){let t=P.store.lastRandom;for(;t===P.store.lastRandom;)t=Math.floor(Math.random()*e.length);P.store.lastRandom=t,P.store.index=t}else P.store.index=(P.store.index+1)%e.length}function Rb(){return nn()&&he()?_(u.homeHeading):null}function en(){for(let e of document.querySelectorAll(`[${Pr}]`))e.removeAttribute(Pr),ft(e,null)}function tn(){for(let e of document.querySelectorAll("[data-bloom-placeholder]"))e.removeAttribute("data-bloom-placeholder")}function Ru(e){let t=he(),o=Pb(e);if(!t||!o||B(t)){tn();return}t.getAttribute("data-bloom-placeholder")!==o&&t.setAttribute("data-bloom-placeholder",o)}function on(){let e=Du(),t=Fn(),o=nn();if(!e.length||!t&&!o){en(),tn();return}if(t){en(),Ru(e[0]??"");return}let n=Rb();n?((P.store.index<0||P.store.index>=e.length)&&rn(),n.setAttribute(Pr,""),ft(n,e[Math.max(0,P.store.index)%e.length]??"")):en(),P.store.heroOnlyOutsideProject?tn():Ru(e[Math.max(0,P.store.index)%e.length]??"")}function Pa(){clearInterval(Or),Or=void 0,P.store.mode==="interval"&&nn()&&(Or=setInterval(()=>{rn(),on()},P.store.intervalSec*Bb))}function Db(e){P.store.mode!=="manual"||!(e.target instanceof Element)||!e.target.closest(`[${Pr}]`)||getSelection()?.toString()||(rn(),on())}function Hb(){nn()&&P.store.mode==="refresh"&&rn(),Pa(),on()}var Hu=p({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:P,styles:Ou,start(){en(),tn(),Oa=new AbortController,document.addEventListener("click",Db,{signal:Oa.signal}),nn()&&P.store.mode==="refresh"&&rn(),Pa(),Pu=[I(e=>$(e)&&on()),ye(Hb)]},stop(){Oa?.abort();for(let e of Pu)e();clearInterval(Or),en(),tn()},onSettingsChange(e){(e==="mode"||e==="intervalSec")&&Pa(),on()}});var an=k("bloom-history-"),Ra=10,Nb=3e3;function Da(e,t){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:an("list")}),c=s("div",{class:an("pager")}),l,d=N("Clear all",()=>{if(!l){d.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,d.textContent="Clear all"},Nb);return}clearTimeout(l),l=void 0,d.textContent="Clear all",sn([])},"danger");function m(){let E=[...qt.store.entries].toReversed(),h=o.trim().toLowerCase(),A=h?E.filter(be=>be.toLowerCase().includes(h)):E,R=Math.max(1,Math.ceil(A.length/Ra));n=Math.min(n,R-1);let j=A.slice(n*Ra,(n+1)*Ra).map(be=>s("div",{class:an("row")},s("button",{class:an("text",r.has(be)?"text-open":"text-closed"),text:be,title:r.has(be)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(be)||r.add(be),m()}}}),t&&U("edit","Use",()=>t(be)),U("copy","Copy",()=>void An(be)),U("trash","Delete",()=>sn(qt.store.entries.filter(_r=>_r!==be)))));a.replaceChildren(...j.length?j:[s("div",{class:"bloom-muted",text:h?"No matching prompts.":"No saved prompts yet."})]),c.replaceChildren(s("span",{class:"bloom-muted",text:`${A.length} ${h?"matching":"saved"} \xB7 page ${n+1} of ${R}`}),N("Previous",()=>{n--,m()}),N("Next",()=>{n++,m()}),d);let[Y,ne]=c.querySelectorAll("button");Y.disabled=n===0,ne.disabled=n>=R-1,d.disabled=!E.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),e.append(s("div",{class:an("manager")},i,a,c)),m();let f=Nt((E,h)=>E==="InputHistory"&&h==="entries"&&m());return()=>{f(),clearTimeout(l),e.replaceChildren()}}var Nu=`/*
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
`;var ze=k("bloom-history-"),Fb=2e3,qt=b({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:e=>Da(e)},entries:{type:"custom",default:[]}}),F=null,Ha={text:"",at:0},Oe=null,it=null,Na,co=()=>qt.store.entries.filter(e=>typeof e=="string");function sn(e){qt.store.entries=e.slice(-qt.store.maxEntries)}function Ua(e){let t=e.trim();if(!t)return;let o=Date.now();t===Ha.text&&o-Ha.at<Fb||(Ha={text:t,at:o},sn([...co().filter(n=>n!==t),t]))}function Uu(e){e.preventDefault()}function Gb(){let e=s("button",{class:ze("hud-count"),attrs:{type:"button"},on:{mousedown:Uu,click:zb}}),t=s("button",{class:ze("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Uu,click:Yb}});return s("div",{class:`bloom-root ${ze("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},e,t)}function Fu(e,t){let o=he();if(!o||it)return;Oe??=Gb();let n=`${e+1} / ${t}`,r=Oe.querySelector(`.${ze("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();Oe.style.left=`${i.left+i.width/2}px`,Oe.style.top=`${i.top}px`,Oe.isConnected||document.body.append(Oe)}function lo(){F=null,Oe?.remove()}function Yb(){F&&fe(F.draft),lo(),he()?.focus()}function Gu(e){let t=co();if(!F)return;let o=t[e];F.index=e,F.shown=o,fe(o),Fu(t.length-1-e,t.length)}function Kb(e){let t=co();if(!t.length)return!1;if(!F){if(e===1)return!1;F={index:t.length,draft:B(),shown:""}}let o=F.index+e;return o<0?!0:o>=t.length?(fe(F.draft),lo(),!0):(Gu(o),!0)}function Qb(e){let t=co().indexOf(e);ln(),!(t<0)&&(F??={index:t,draft:B(),shown:""},Gu(t),he()?.focus())}function ln(){if(!it)return;it.release(),it.controller.abort(),it.root.remove(),it=null;let e=co();F&&e[F.index]===F.shown?Fu(e.length-1-F.index,e.length):F=null}function zb(){if(it)return;Oe?.remove();let e=s("div",{class:ze("dialog-body")}),t=s("div",{class:`bloom-root ${ze("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&ln()}},s("div",{class:ze("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:ze("dialog-header")},s("h2",{class:ze("dialog-title"),text:"Input history"}),U("close","Close",ln)),e));t.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),ln())},{capture:!0,signal:o.signal}),ve(t),it={root:t,release:Da(e,Qb),controller:o},e.querySelector("input")?.focus()}function Yu(e){return gt(e)?e:e instanceof HTMLElement?e.closest(u.composerInput):null}function jb(){if(he()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let t of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(t instanceof HTMLElement)||t.closest("[data-bloom]"))continue;let o=getComputedStyle(t);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function Wb(e){if(e.isComposing||e.key==="Process"||e.keyCode===229)return;let t=Yu(e.target);if(!t)return;if(e.key==="Enter"&&!e.shiftKey){Ua(B(t)),lo();return}if(e.key==="Escape"&&F){fe(F.draft),lo(),e.preventDefault(),e.stopPropagation();return}if(e.key!=="ArrowUp"&&e.key!=="ArrowDown"||e.ctrlKey||e.metaKey||e.shiftKey||jb())return;let o=el(t),n=e.key==="ArrowUp";!e.altKey&&!(n?o.first:o.last)||!n&&!F||Kb(n?-1:1)&&(e.preventDefault(),e.stopPropagation())}function Vb(e){F&&Yu(e.target)&&B()!==F.shown.trim()&&lo()}function Jb(e){e.target instanceof Element&&e.target.closest(u.sendButton)&&Ua(B())}var Ku=p({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:qt,styles:Nu,start(){for(let t of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))t.remove();Oe=null,Na=new AbortController;let{signal:e}=Na;document.addEventListener("keydown",Wb,{capture:!0,signal:e}),document.addEventListener("input",Vb,{capture:!0,signal:e}),document.addEventListener("click",Jb,{capture:!0,signal:e}),document.addEventListener("submit",()=>Ua(B()),{capture:!0,signal:e})},stop(){Na?.abort(),ln(),lo();for(let e of document.querySelectorAll('[data-bloom="history-hud"]'))e.remove();Oe=null},onSettingsChange(e){e==="maxEntries"&&sn(co())}});var Qu=`/*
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
`;var $b=1500,Xb=5e3,_b=2e3,Zu=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],uo=b({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:Zu,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),Rr=new Map,Fa=new Set,$u=0,Dr,zu=[],ju="",Hr=new Map;function Xu(e,t){Rr.get(e)!==t&&(Rr.set(e,t),clearTimeout(Dr),Dr=setTimeout(_u,_b))}function _u(){let e={...uo.store.stamps,...Object.fromEntries(Rr)};uo.store.stamps=Object.fromEntries(Object.entries(e).toSorted((t,o)=>o[1]-t[1]).slice(0,$b))}function eh(e){let t=Se(v())?.times;for(let o=e.length-1;o>=0;o--){let n=Rr.get(e[o])??t?.get(e[o])??uo.store.stamps[e[o]];if(n)return n}return null}var th=()=>K().generating||Date.now()-$u<Xb;function Ya(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function ed(){let e=uo.store.sourceTimeZone;if(!e||e==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:e}),e}catch{return"UTC"}}function td(e,t){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(e)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function od(e){return Date.UTC(e.y,e.m-1,e.d,e.h,e.mi,e.s)}function Wu(e,t){let o=e;for(let n=0;n<4;n++){let r=e-od(td(o,t));if(r===0)return o;o+=r}return o}function oh(e,t){if(t==="UTC")return e;let o=(e%1e3+1e3)%1e3,n=e-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=Wu(i,t),c=3600*1e3,l=Number.POSITIVE_INFINITY;for(let d of[-c,0,c]){let m=a+d;od(td(m,t))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:Wu(i+c,t)+o}function nh(e,t){let o=ed();return t||o==="UTC"?e:oh(e,o)}function Ga(e,t){return new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e)}function rh(e){let t=Ya(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:t};if(Ga(e,t)===Ga(o,t))return new Intl.DateTimeFormat(void 0,n).format(e);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric"}).format(a),i=r(e)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(e)}function ih(e,t){let o=new Date(t).toLocaleString(void 0,{timeZone:Ya()}),n=ed();if(n==="UTC"||t===e)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(e);return`${Zu.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function ah(e){let t=Yt(e)??e.getAttribute("data-message-author-role")??e.closest(u.turn)?.getAttribute("data-turn")??e.querySelector(u.authorRole)?.getAttribute("data-message-author-role");if(Ai(t))return t;let o=Lo(e).at(-1);return Se(v())?.chain.find(n=>n.id===o)?.role??null}var Vu='[class*="group/activity-header"]';function sh(e){let t=e.parentElement;if(!t)return null;let o=e.closest(u.turn);return o&&t!==o&&!o.contains(t)?null:t}function lh(e){let t=e;for(let o=0;o<8&&t;o++){let n=sh(t);if(!n)return null;let r=[...n.children],i=r.indexOf(t);for(let a=i-1;a>=0;a--){let c=r[a],l=c.matches(Vu)?c:c.querySelector(Vu);if(l)return l;if(c.matches(u.searchUnit)||c.querySelector(u.searchUnit))return null}if(n===t.closest(u.turn))return null;t=n}return null}function ch(e){let t=e.parentElement;for(let o=0;o<4&&t;o++){if(t.classList.contains("flex-col"))return t;t=t.parentElement}return e.parentElement??e}function uh(e,t){if(t==="assistant"){let o=lh(e);if(o)return ch(o)}return e}function Ju(e){return e.querySelector(':scope > time[data-bloom="timestamp"]')}function dh(e,t){let o=`${e}:${t}`,n=Hr.get(o);if(n)return n;let r=nh(e,t),i={instant:r,text:rh(r)};return Hr.set(o,i),i}function mh({unit:e,role:t,target:o},n,r){let i=Lo(e);if(!i.length||!Ne(e)||e.querySelector("time:not([data-bloom])"))return;if(!n){Ju(e)?.remove();return}let a=eh(i),c=!1;if(!a&&th()){a=Date.now();let E=i.at(-1);Fa.add(E),Xu(E,a),c=!0}else a&&Fa.has(i.at(-1))&&(c=!0);if(t==="assistant"&&r?.contains(e))return;let l=o.querySelector('time[data-bloom="timestamp"]')??Ju(e);if(!a||uo.store.hideOwnMessages&&t==="user"){l?.remove();return}let{instant:d,text:m}=dh(a,c);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let f=s("time",{class:`bloom-timestamp bloom-timestamp-${t??"assistant"}`,text:m,title:ih(a,d),attrs:{"data-bloom":"timestamp",datetime:new Date(d).toISOString()}});l&&l.replaceWith(f),(f.parentElement!==o||f!==o.firstElementChild)&&o.prepend(f)}var cn=Ve(()=>{let e=Ga(Date.now(),Ya());e!==ju&&(Hr.clear(),ju=e);let t=K().generating?[...document.querySelectorAll(u.turn)].at(-1):void 0,o=Bo().map(r=>{let i=ah(r);return{unit:r,role:i,target:uh(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)mh(r,n.get(r.target)===r.unit,t)}),nd=p({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:uo,styles:Qu,start(){zu=[I(e=>$(e)&&cn()),X.on("conversation",cn),X.on("message-time",({messageId:e,time:t})=>{Fa.delete(e),Xu(e,t),cn()}),T.on("fall",()=>{$u=Date.now(),cn()})]},stop(){for(let e of zu)e();Dr&&(clearTimeout(Dr),_u());for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove()},onSettingsChange(e){if(e!=="stamps"){Hr.clear();for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove();cn()}}});var fh=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],ph=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],rd=b({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),id=p({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:rd,styles:()=>We([...fh,...rd.store.hideDictationSettings?ph:[]])});var Tt="data-bloom-share",gh=/^\/g\/g-p-/,bh=/^(?:share|分享)$/i,hh=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],yh=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${Tt}="project"]`],Ka=b({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),Nr,Qa=!1;function vh(e){if(!$(e))return;let t=gh.test(location.pathname)&&!v();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${Tt}]`))!t||!bh.test(y(o.textContent??""))?o.removeAttribute(Tt):o.hasAttribute(Tt)||o.setAttribute(Tt,"project")}var ad=p({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:Ka,styles:()=>We([...Ka.store.hideShareChat?hh:[],...Ka.store.hideShareProject?yh:[]]),start(){Qa=!0,bt().then(()=>{Qa&&!Nr&&(Nr=I(vh))})},stop(){Qa=!1,Nr?.(),Nr=void 0;for(let e of document.querySelectorAll(`[${Tt}]`))e.removeAttribute(Tt)}});var sd='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',Ah='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',wh="[data-bloom-profile-plan]",ld="visibility:hidden!important;user-select:none!important",ud=b({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function xh(){let{hideUsername:e,hideEmail:t,enlargePlan:o,alignPlanWithAvatar:n}=ud.store,r=[];return e&&r.push(n?`:is(${sd}){display:none!important}`:`:is(${sd}){${ld}}`),t&&r.push(`:is(${Ah}){${ld}}`),e&&o&&r.push(`${wh}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var cd,dd=p({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:ud,styles:xh,start(){cd=Ie()},stop(){cd?.()}});var Sh="model-switcher-dropdown-button",za="data-selected-reasoning-effort",Ur="ArrowLeft",md=e=>e.startsWith("model-switcher-")&&e!==Sh?e.slice(15):"",un=(e,t)=>e.id===t.id||!!e.label&&e.label===t.label;function fd(){let e=te();return(e&&_(u.modelTrigger,e))??_(u.modelTrigger)}function Pe(){let e=fd();if(!e)return null;let t=e.getAttribute("aria-expanded")==="true",o=e.getAttribute(za),n=o&&t?"":y(e.innerText),r=o||md(e.getAttribute("data-testid")??"")||n;return r?{id:r,label:n||r}:null}function Eh(e){return[...document.querySelectorAll(u.modelItem)].find(t=>{let o=md(t.getAttribute("data-testid")??""),n=y(t.textContent??"");return o===e.id||n===e.label||n===e.id})??null}function qh(e){let t=e.querySelector("[role=slider]"),o=Number(t?.getAttribute("aria-valuenow")),n=Number(t?.getAttribute("aria-valuemax"));o<=0?Ur="ArrowRight":o>=n&&(Ur="ArrowLeft"),e.focus(),e.dispatchEvent(new KeyboardEvent("keydown",{key:Ur,code:Ur,bubbles:!0,cancelable:!0}))}function ja(e){let t=Pe(),o=fd();if(t&&un(t,e))return o?.hasAttribute(za)&&o.getAttribute("aria-expanded")==="true"&&document.querySelector("[role=menu]")?.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!0;if(o?.hasAttribute(za)){let r=document.querySelector(u.effortSlider);return r?qh(r):o.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,button:0,pointerType:"mouse",isPrimary:!0})),!1}let n=Eh(e);if(n){n.click();let r=Pe();return!!r&&un(r,e)}return o?.getAttribute("aria-expanded")!=="true"&&o?.click(),!1}var pd=`/*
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
`;var Z=k("bloom-queue-"),Ch=6,Mh=8,le=null,dn="",mo=!1,fo=!1;function Wa(e,t,o){let n=U(e,t,r=>{r.stopPropagation(),o()});return n.removeAttribute(W),n.addEventListener("mouseenter",()=>gd(t)),n.addEventListener("mouseleave",()=>gd("")),n}function gd(e){let t=le?.querySelector(`.${Z("tip")}`);t&&(t.textContent=e)}function kh(e,t,o,n){fo=!0;let r=s("textarea",{class:`bloom-input ${Z("editor")}`,attrs:{"aria-label":"Edit queued message"}});r.value=o;let i=new AbortController,a=c=>{i.abort(),fo=!1,dn="",c?n.edit(t,r.value):r.replaceWith(s("div",{class:Z("text"),text:o}))};addEventListener("keydown",c=>{if(!(c.target!==r||c.isComposing)){if(c.key==="Enter"&&!c.shiftKey)a(!0);else if(c.key==="Escape")a(!1);else return;c.preventDefault(),c.stopImmediatePropagation()}},{capture:!0,signal:i.signal}),r.addEventListener("keydown",c=>c.stopPropagation(),{signal:i.signal}),r.addEventListener("blur",()=>a(!0),{signal:i.signal}),e.querySelector(`.${Z("text")}`)?.replaceWith(r),r.focus(),r.setSelectionRange(r.value.length,r.value.length)}function Lh(e,t,o){e.addEventListener("pointerdown",n=>{if(n.button!==0||n.target.closest("button, textarea"))return;let r=e.parentElement;if(!r)return;let i=!1,a=l=>{!i&&Math.abs(l.clientY-n.clientY)<Ch||(i||(i=fo=!0,e.classList.add(Z("dragging"))),e.style.transform=`translateY(${l.clientY-n.clientY}px)`)},c=l=>{if(removeEventListener("pointermove",a),!i)return;fo=!1,dn="";let m=[...r.children].filter(f=>f!==e).filter(f=>f.getBoundingClientRect().top+f.getBoundingClientRect().height/2<l.clientY).length;o.move(t,m)};addEventListener("pointermove",a),addEventListener("pointerup",c,{once:!0})})}function Ih(e,t,o,n){let r=s("li",{class:Z("row")},s("div",{class:Z("text"),text:e.text}),n&&e.label?s("span",{class:Z("model"),title:e.label,text:e.label}):null,s("div",{class:Z("actions")},Wa("trash","Remove from queue",()=>o.remove(t)),Wa("edit","Edit",()=>kh(r,t,e.text,o)),Wa("send","Send now",()=>o.sendNow(t))));return Lh(r,t,o),r}function Bh(e){if(!le)return;let t=e.getBoundingClientRect();le.style.left=`${t.left}px`,le.style.width=`${t.width}px`,le.style.bottom=`${innerHeight-t.top+Mh}px`}function Va(){le?.remove(),le=null,dn="",fo=!1}function Ct(e,t,o=!0){let n=te();if(!e.length||!mt(n)){Va();return}le||(le=s("div",{class:`bloom-root ${Z("tray")}`,attrs:{"data-bloom":"queue"}},s("div",{class:Z("header")},s("button",{class:Z("toggle"),attrs:{type:"button","aria-expanded":String(!mo)},on:{click:a=>{mo=!mo,le?.classList.toggle(Z("collapsed"),mo),a.currentTarget.setAttribute("aria-expanded",String(!mo))}}},s("span",{class:Z("count")}),C("chevron")),s("span",{class:Z("tip")})),s("ol",{class:Z("list")})),le.classList.toggle(Z("collapsed"),mo),document.body.append(le)),Bh(n);let r=JSON.stringify([o,...e.map(a=>[a.text,o?a.label:""])]);if(fo||r===dn)return;dn=r;let i=le.querySelector(`.${Z("count")}`);i&&(i.textContent=vn(e.length,"Queued message")),le.querySelector(`.${Z("list")}`)?.replaceChildren(...e.map((a,c)=>Ih(a,c,t,o)))}var Kr=new q("PromptQueue"),Oh=8,fn=150,Fr=20,Ph=300,Re="BloomPromptQueue",Za="BloomPromptQueueClaim",bd="BloomPromptQueueTab",Rh=4e3,re=b({replacePending:{type:"boolean",description:"Enter replaces the last queued message instead of adding another.",default:!1},showQueueMode:{type:"boolean",description:"Show the model that was selected when each message was queued.",default:!0},stickyOnNavigate:{type:"boolean",description:"Keep the selected model when switching chats.",default:!0},persistAcrossRefresh:{type:"boolean",description:"Restore unsent queued messages in this browser after a refresh. Other tabs show the same queue; only one of them sends it.",default:!0}}),De=new Map,mn=!1,Mt=null,po,hd=[],at=null,Lt=!1,pn,Gr="draft",gn=()=>v()??Gr,ce=()=>De.get(gn())??[],$a=e=>({id:e.model||e.label,label:e.label||e.model});function Dh(e){return typeof e=="string"?e.trim()?{text:e,model:"",label:""}:null:!O(e)||typeof e.text!="string"||!e.text.trim()?null:{text:e.text,model:typeof e.model=="string"?e.model:"",label:typeof e.label=="string"?e.label:""}}function Xa(){let e=sessionStorage.getItem(bd);if(e)return e;let t=globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random()}`;return sessionStorage.setItem(bd,t),t}function Ad(){let e=Me(localStorage.getItem(Za)??"");return!O(e)||typeof e.tab!="string"||typeof e.at!="number"||typeof e.key!="string"?null:{tab:e.tab,at:e.at,key:e.key}}function wd(){let e={tab:Xa(),at:Date.now(),key:gn()};try{localStorage.setItem(Za,JSON.stringify(e))}catch(t){Kr.warn("Could not claim the queue",t)}}function Hh(){let e=Ad();if(e?.tab===Xa())try{localStorage.setItem(Za,JSON.stringify({...e,at:Date.now()}))}catch(t){Kr.warn("Could not refresh the queue claim",t)}}function Nh(){let e=Ad();return!e||e.tab===Xa()||e.key!==gn()?!0:Date.now()-e.at<=Rh?!1:(wd(),!0)}function Uh(){return Object.fromEntries([...De].filter(([e])=>e!==Gr))}function Ja(e){let t=typeof e=="string"?Me(e):e;if(!O(t))return!1;let o=!1;for(let[n,r]of Object.entries(t)){if(!Array.isArray(r))continue;let i=r.map(Dh).filter(a=>a!=null);i.length&&(De.set(n,i),o=!0)}return o}function Fh(){if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(Re),oi(Re);return}Ja(sessionStorage.getItem(Re))||Ja(Rt(Re))&&Yr()}function Yr(){try{if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(Re),oi(Re);return}let e=Uh();sessionStorage.setItem(Re,JSON.stringify(e)),Dt(Re,e)}catch(e){Kr.warn("Could not save the queue",e)}}function Gh(e){if(!(e.key!==Re||!re.store.persistAcrossRefresh||e.newValue==null)){De.clear(),Ja(e.newValue);try{sessionStorage.setItem(Re,e.newValue)}catch(t){Kr.warn("Could not mirror the queue",t)}Ct(ce(),go,re.store.showQueueMode)}}function kt(e){e.length?De.set(gn(),e):De.delete(gn()),wd(),Yr(),Ct(ce(),go,re.store.showQueueMode)}function Yh(e){if(!e.model&&!e.label)return!0;let t=Pe();return t?un(t,$a(e)):!0}function xd(e,t=0){t>=Fr||K().generating||B()!==e||(On(),setTimeout(()=>xd(e,t+1),fn))}function Kh(e,t){let o=e??at;if(!o||!t.model&&!t.label||un(o,$a(t))){Lt=!1;return}re.store.stickyOnNavigate&&(at=o),clearTimeout(pn),pn=setTimeout(()=>Ed(o),fn)}function bn(e,t=0,o=Pe()){if(K().generating||B()){t<Fr&&setTimeout(()=>bn(e,t+1,o),fn);return}if(!Yh(e)&&t<Fr){Lt=!0,ja($a(e)),setTimeout(()=>bn(e,t+1,o),fn);return}fe(e.text),To(()=>xd(e.text)),Kh(o,e)}function yd(){if(Mt!=null){let o=Mt;Mt=null,bn(o);return}if(!mn||K().generating||B())return;if(!Nh()){mn=!1;return}let[e,...t]=ce();e!=null&&(mn=!1,kt(t),bn(e))}function Sd(e){let t=ce(),o=t[e];if(o!=null){if(kt(t.filter((n,r)=>r!==e)),!K().generating){bn(o);return}Mt=o,Ut()?.click()}}var go={remove:e=>kt(ce().filter((t,o)=>o!==e)),edit:(e,t)=>kt(t.trim()?ce().map((o,n)=>n===e?{...o,text:t}:o):ce().filter((o,n)=>n!==e)),sendNow:Sd,move(e,t){let o=[...ce()],[n]=o.splice(e,1);n&&(o.splice(t,0,n),kt(o))}};function Qh(e){let t=Pe(),o={text:e,model:t?.id??"",label:t?.label??""},n=ce();return re.store.replacePending&&n.length?(kt([...n.slice(0,-1),o]),!0):n.length>=Oh?!1:(kt([...n,o]),!0)}function zh(e){if(e.key!=="Enter"||e.shiftKey||e.isComposing||!gt(e.target)||!K().generating)return;let t=B(e.target);if(e.preventDefault(),e.stopImmediatePropagation(),e.altKey){if(!t)return;let o=Pe();fe(""),Mt={text:t,model:o?.id??"",label:o?.label??""},Ut()?.click();return}if(!t){ce().length&&Sd(0);return}Qh(t)&&fe("")}function jh(){if(Lt||!re.store.stickyOnNavigate)return;let e=Pe();e&&(at=e)}function Ed(e){Lt=!0;let t=0,o=()=>{if(ja(e)||t>=Fr){Lt=!1;return}t++,pn=setTimeout(o,fn)};clearTimeout(pn),o()}function Wh(){re.store.stickyOnNavigate&&at&&Ed(at)}function vd(e){let{target:t}=e;!(t instanceof Element)||Lt||t.closest(`${u.modelTrigger}, ${u.modelItem}`)&&setTimeout(jh,Ph)}var qd=p({name:"PromptQueue",description:"Press Enter while ChatGPT is answering to queue your next message. Queued messages send one by one.",authors:["Bloom contributors"],tags:["chat"],icon:"queue",settings:re,styles:pd,start(){po=new AbortController,Fh(),at=Pe(),document.addEventListener("keydown",zh,{capture:!0,signal:po.signal}),document.addEventListener("pointerup",vd,{signal:po.signal}),document.addEventListener("keyup",vd,{signal:po.signal}),hd=[T.on("fall",({outcome:e})=>{mn=e==="done",e==="left"&&(Mt=null),yd()}),T.on("context",({prevId:e,id:t,migrated:o})=>{let n=De.get(Gr);De.delete(Gr),o&&!e&&t&&n&&De.set(t,n),o||(mn=!1,Wh()),Yr(),Ct(ce(),go,re.store.showQueueMode)}),T.on("tick",()=>{Hh(),yd(),Ct(ce(),go,re.store.showQueueMode)})],addEventListener("storage",Gh,{signal:po.signal}),Ct(ce(),go,re.store.showQueueMode)},stop(){po?.abort(),clearTimeout(pn);for(let e of hd)e();Va(),De.clear(),Mt=null,at=null,Lt=!1},onSettingsChange(e){e==="persistAcrossRefresh"&&Yr(),e==="stickyOnNavigate"&&re.store.stickyOnNavigate&&(at=Pe()),Ct(ce(),go,re.store.showQueueMode)}});var Td=`/*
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
`;var ge=k("bloom-recent-"),He="home",Jh=50,Cd=140,Zh=new Set(["Backquote"]),$h=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),x=b({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(e=>({label:e,value:e})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),st=null,xe=[],Te=0,_a,Md=[],zr=()=>ke()?null:v()??(Ft()?He:null);function kd(e,t){return Object.fromEntries(Object.entries(e).filter(([o])=>t.has(o)))}function Id(e){let t=Et(e);t&&x.store.titles[e]!==t&&(x.store.titles={...x.store.titles,[e]:t});let o=Ql(location.href);o&&e===v()&&x.store.projects[e]!==o&&(x.store.projects={...x.store.projects,[e]:o})}function Ld(e){if(!e)return;let t=[e,...x.store.visits.filter(n=>n!==e)].slice(0,Jh),o=new Set(t);x.store.visits=t,Object.keys(x.store.previews).some(n=>!o.has(n))&&(x.store.previews=kd(x.store.previews,o)),Object.keys(x.store.titles).some(n=>!o.has(n))&&(x.store.titles=kd(x.store.titles,o)),e!==He&&Id(e)}function Xh(e){if(!x.store.visits.includes(e))return;let{[e]:t,...o}=x.store.titles,{[e]:n,...r}=x.store.previews,{[e]:i,...a}=x.store.projects;x.store.visits=x.store.visits.filter(c=>c!==e),x.store.titles=o,x.store.previews=r,x.store.projects=a}function Qr(e){if(!e||!x.store.visits.includes(e))return;let t={},o=Se(e)?.chain??[];for(let r of o)t[r.role]=Ce(Yn(r),Cd);if(e===v())for(let r of $e()){let i=Kt(r);i&&(t[r.role]=Ce(i,Cd))}let n=x.store.previews[e];!t.user&&!t.assistant||n?.user===t.user&&n?.assistant===t.assistant||(x.store.previews={...x.store.previews,[e]:t})}function _h(){let e=Number(x.store.maxRecent);return x.store.visits.filter(t=>t!==He||x.store.includeHome).slice(0,e)}function Bd(e){if(ho(),e===zr())return;let t=e===He?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):Ho(e)[0];t?t.click():location.assign(e===He?"/":`/c/${e}`)}function ey(e){let t=e===He?null:x.store.previews[e],o=t&&["user","assistant"].filter(n=>t[n]).map(n=>s("span",{class:ge("preview"),attrs:{"data-role":n},text:t[n]}));return s("span",{class:ge("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:ge("page")},...o):s("span",{class:ge("fallback")},C(e===He?"plus":"bloom")))}function ty(e,t){let o=e===He?"New chat":x.store.titles[e]??Et(e)??"Untitled chat",n=e===He?null:x.store.projects[e];return s("button",{class:ge("item"),attrs:{type:"button",role:"option","aria-selected":String(t===Te),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>Bd(e),pointerenter:()=>t!==Te&&bo(t)}},ey(e),s("span",{class:ge("meta")},s("span",{class:`${ge("title")} bloom-truncate`,text:o}),n&&s("span",{class:ge("project")},C("folder"),s("span",{class:"bloom-truncate",text:n}))))}function Od(){xe.length?Bd(xe[Te]):ho()}function bo(e){xe.length&&(Te=(e+xe.length)%xe.length,st?.querySelectorAll(`.${ge("item")}`).forEach((t,o)=>t.setAttribute("aria-selected",String(o===Te))))}function oy(){Qr(v());let e=zr();xe=_h(),e&&(xe=[e,...xe.filter(o=>o!==e)].slice(0,Number(x.store.maxRecent))),Te=xe.length>1?1:0;let t=xe.length?s("div",{class:ge("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...xe.map(ty)):s("div",{class:ge("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});t.style.setProperty("--bloom-recent-count",String(xe.length)),st=s("div",{class:`bloom-root ${ge("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&ho()}},s("div",{class:ge("panel")},t)),ve(st)}function ho(){st?.remove(),st=null}var ny=e=>Zh.has(e.code)||$h.has(e.key);function ry(e){if(e.ctrlKey&&!e.altKey&&!e.metaKey&&ny(e)){e.preventDefault(),e.stopPropagation(),st?bo(Te+(e.shiftKey?-1:1)):oy();return}if(!st)return;let o={Escape:ho,Enter:Od,ArrowRight:()=>bo(Te+1),ArrowDown:()=>bo(Te+1),ArrowLeft:()=>bo(Te-1),ArrowUp:()=>bo(Te-1)}[e.key];o&&(e.preventDefault(),e.stopPropagation(),o())}function iy(e){st&&e.key==="Control"&&Od()}var Pd=p({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:x,styles:Td,start(){_a=new AbortController;let{signal:e}=_a;addEventListener("keydown",ry,{capture:!0,signal:e}),addEventListener("keyup",iy,{capture:!0,signal:e}),addEventListener("blur",ho,{signal:e}),document.addEventListener("visibilitychange",()=>document.hidden&&Qr(v()),{signal:e}),Md=[ye(({prevId:i})=>{Qr(i),Ld(zr())}),X.on("conversation",({id:i})=>{x.store.visits.includes(i)&&Id(i),Qr(i)}),X.on("conversation-missing",({id:i})=>Xh(i))];let{visits:t,titles:o,previews:n}=x.store,r=t.filter(i=>i!==He&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(x.store.visits=t.filter(i=>!r.includes(i))),Ld(zr())},stop(){_a?.abort();for(let e of Md)e();ho()}});var es="data:audio/mpeg;base64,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";var Rd=new q("ResponseNotification"),ay=.5,Dd="BloomNoticeClaim",sy=3e4,hn=b({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:e=>(e.append(N("Preview",Gd)),()=>e.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),Hd=null,ts=new Map,Nd=[],os,ly=e=>Uint8Array.from(atob(e.slice(e.indexOf(",")+1)),t=>t.charCodeAt(0)).buffer;function cy(e,t){let o=ts.get(t);return o||(o=(t.startsWith("data:")?Promise.resolve(ly(t)):wn(t)).then(n=>e.decodeAudioData(n)),o.catch(()=>ts.delete(t)),ts.set(t,o)),o}async function Ud(e){Hd??=new AudioContext;let t=Hd;t.state==="suspended"&&t.resume();let o=t.createBufferSource(),n=t.createGain();o.buffer=await cy(t,e),n.gain.value=ay,o.connect(n).connect(t.destination),o.start()}function Gd(){let e=hn.store.soundUrl.trim();Ud(e||es).catch(t=>{Rd.warn("Sound failed",t),e&&Ud(es).catch(o=>Rd.warn("Default chime failed",o))})}function uy(e){let t=`${e??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:t,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:t,silent:!0});o.onclick=()=>{focus(),o.close()}}function dy(e){let t=Me(Rt(Dd)??"");return e&&O(t)&&t.id===e&&Date.now()-Number(t.at)<sy?!1:(Dt(Dd,{id:e,at:Date.now()}),!0)}function Fd(e){hn.store.onlyWhenHidden&&!document.hidden||dy(e)&&(hn.store.sound&&Gd(),hn.store.browserNotification&&uy(Et(e)))}function my(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(os=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:os.signal}))}var Yd=p({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:hn,start(){my(),Nd=[T.on("fall",({conversationId:e,outcome:t})=>t==="done"&&Fd(e)),T.on("background",({conversationId:e})=>Fd(e))]},stop(){for(let e of Nd)e();os?.abort()}});var fy=`:is(${u.sidebarScroll}, :has(> ${u.sidebarScroll})) + :has(${u.menuButton})`,py=`${u.rail} > :has(${u.menuButton})`,rs=`:is(${fy}, ${py}, ${u.oldProfile}):not(:hover)`,ns="[data-bloom-profile-avatar]",gy=`:is(${rs}, ${rs} :has(${ns})) > :not(${ns}, :has(${ns}))`,Qd=b({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function by(){let{opacity:e,fadeAvatar:t}=Qd.store;return e>=100?"":`${t?rs:gy}{opacity:${e/100}!important}`}var Kd,zd=p({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:Qd,styles:by,start(){Kd=Ie()},stop(){Kd?.()}});var jd=`/*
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
`;var G=k("bloom-star-chats"),yy=80,vy=60,Ay=1200,wy=120,yn=b({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),xy=`:is(${u.turnActions}) ${u.readAloud}`,is,as=!1,lt=!1,Bt=!1,jr=0,oe=null,Wr="",D=null,ss,ct;function cs(){let e=yn.store.messages;return Array.isArray(e)?e.filter(t=>O(t)&&typeof t.conversationId=="string"&&typeof t.messageId=="string"&&(t.role==="user"||t.role==="assistant")&&typeof t.snippet=="string"&&typeof t.starredAt=="number"):[]}function us(){let e=v();return e?cs().filter(t=>t.conversationId===e):[]}function Sy(e,t){return cs().some(o=>o.conversationId===e&&o.messageId===t)}function Wd(e){let t=cs(),o=t.some(n=>n.conversationId===e.conversationId&&n.messageId===e.messageId);yn.store.messages=o?t.filter(n=>!(n.conversationId===e.conversationId&&n.messageId===e.messageId)):[{...e,starredAt:Date.now()},...t].slice(0,yy)}function ls(e){return e.messageIds[0]||e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||e.el.getAttribute("data-turn-key")||""}function Ey(e){return Ce(Kt(e)||y(e.el.textContent??""),vy)}function qy(e){let t=e.closest(u.turn);if(!t)return null;let o=$e().filter(n=>t.contains(n.el));return o.find(n=>n.el.contains(e)||n.el===t)??o.findLast(n=>n.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function Ty(){let e=[...document.querySelectorAll(u.turnActions)].filter(t=>!t.closest(`[data-bloom], [role="dialog"], [inert], pre, ${u.sidebars}`));return e.filter(t=>!e.some(o=>o!==t&&o.contains(t)))}function Cy(e,t){let o=yn.store.replaceReadAloud?t.querySelector(u.readAloud):null;if(o&&!o.closest("[data-bloom]")){e.nextElementSibling!==o&&o.before(e);return}let n=My(t);(e.parentElement!==n||n.lastElementChild!==e)&&n.append(e)}function My(e){let t=[...e.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return t.length?[...e.children].find(n=>n instanceof HTMLElement&&n!==t[0]&&t.every(r=>n.contains(r)))??e:e}function ky(){let e=new Set,t=[],o=n=>{!(n instanceof HTMLButtonElement)||e.has(n)||(e.add(n),t.push(n))};for(let n of document.querySelectorAll(u.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=y(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return t}function Ly(){return ky().filter(t=>{if(t.dataset.bloom==="message-star"||t.closest("[data-bloom], [role='dialog'], [inert]")||t.closest(u.sidebars))return!1;let o=t.getBoundingClientRect();return o.width===0&&o.height===0?!!t.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((t,o)=>o.getBoundingClientRect().left-t.getBoundingClientRect().left||(t.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function Vd(e,t,o,n){return s("button",{class:t,attrs:{type:"button","aria-label":e,[W]:e,...n?{[ht]:n}:{}},on:{pointerdown:r=>r.stopPropagation(),mousedown:r=>r.stopPropagation(),click:r=>{r.preventDefault(),r.stopPropagation(),o(r)}}},C("star"))}function Iy(e,t){let o=t?"Unstar":"Star";e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",o),e.setAttribute(W,o)}function Vr(){return lt||Bt}function yo(){jr&&window.clearTimeout(jr),jr=0}function vo(){lt=!1,Bt=!1,yo(),ct?.enter(),oe?.remove(),oe=null,Wr="",D?.classList.remove(G("-open")),D?.setAttribute("aria-expanded","false")}function Jr(e){return e instanceof Node&&!!(D?.contains(e)||oe?.contains(e))}function By(e){e.classList.add(G("-flash")),window.setTimeout(()=>e.classList.remove(G("-flash")),Ay)}function Oy(e){let t=$e().find(n=>ls(n)===e),o=t?.el.closest(u.turn)??t?.el;o&&(o.scrollIntoView({block:"start"}),By(o))}function Py(){let e=v(),t=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!e||ke()){for(let n of o)n.remove();return}for(let n of Ty()){if(!Ne(n))continue;let r=qy(n),i=r?ls(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=Vd("Star",G("-star"),()=>{let c=v(),l=$e().find(d=>ls(d)===i);!c||!l||Wd({conversationId:c,messageId:i,role:l.role,snippet:Ey(l)})},"top"),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),Iy(a,Sy(e,i)),Cy(a,n),t.add(a)}for(let n of o)t.has(n)||n.remove()}function Ry(){if(!oe||!D)return;let e=D.getBoundingClientRect(),t=oe.offsetWidth||288,o=oe.offsetHeight||120,n=e.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,e.top-o-6));let r=Math.max(8,Math.min(e.right-t,window.innerWidth-t-8));oe.dataset.place=n>=e.bottom?"below":"above",oe.style.left=`${Math.round(r)}px`,oe.style.top=`${Math.round(n)}px`}function Dy(){if(!Vr()||!D){oe?.remove(),oe=null,Wr="",D?.classList.remove(G("-open")),D?.setAttribute("aria-expanded","false");return}let e=us(),t=e.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!oe||Wr!==t){oe?.remove();let o=e.map(n=>s("div",{class:G("-row")},s("button",{class:G("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),vo(),Oy(n.messageId)}}},s("span",{class:G("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:G("-snip"),text:n.snippet||"Message"})),Vd("Unstar",G("-unstar"),()=>Wd(n))));oe=s("div",{class:`bloom-root ${G("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{yo(),ct?.enter(),Bt=!0},pointerleave:n=>{Jr(n.relatedTarget)||lt||ct?.leave(n)}}},s("div",{class:G("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:G("-head"),text:"Starred"}),s("div",{class:G("-body")},...o.length?o:[s("div",{class:G("-empty"),text:"No starred messages in this chat"})])),document.body.append(oe),Wr=t}Ry(),D.classList.add(G("-open")),D.setAttribute("aria-expanded","true")}function Hy(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let e=Ly(),t=e?.parentElement??null,o=v();if(!e||!t||t.closest(u.sidebars)||!o||ke()||!Ne(t)){D?.remove(),D=null,vo();return}D||(D=s("button",{class:G("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false",[W]:"Starred messages",[ht]:"bottom"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{yo(),ct?.enter(),jr=window.setTimeout(()=>{Bt=!0,It()},wy)},pointerleave:r=>{Jr(r.relatedTarget)||(yo(),Vr()&&ct?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),lt=!lt,Bt=lt,yo(),lt||vo(),It()}}},C("star"))),(D.parentElement!==t||D.nextElementSibling!==e)&&e.before(D);let n=e.getBoundingClientRect();n.width>0&&(D.style.width=`${n.width}px`,D.style.height=`${n.height}px`),D.classList.toggle(G("-here"),us().length>0),Dy()}function Ny(){let e=new Set(us().map(t=>t.messageId));for(let t of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))t.classList.toggle(G("-mark"),!!t.dataset.messageId&&e.has(t.dataset.messageId))}function It(){if(!as){as=!0;try{for(let e of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();Py(),Hy(),Ny()}finally{as=!1}}}function Uy(){vo(),D?.remove(),D=null;for(let e of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();for(let e of document.querySelectorAll(`.${G("-mark")}`))e.classList.remove(G("-mark"))}var Jd=p({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:yn,styles:()=>`${jd}${yn.store.replaceReadAloud?We([xy]):""}`,onSettingsChange(e){(e==="messages"||e==="replaceReadAloud")&&It()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();ct=rr({over:Jr,trigger:()=>D,panel:()=>oe,setHeld(o){if(o){Bt=!0,It();return}lt||(Bt=!1,It())}}),is=I(o=>$(o)&&It());let e=o=>{Jr(o.target)||Vr()&&vo()};document.addEventListener("pointerdown",e,!0);let t=o=>{o.key!=="Escape"||!Vr()||(o.preventDefault(),vo())};document.addEventListener("keydown",t,!0),ss=()=>{document.removeEventListener("pointerdown",e,!0),document.removeEventListener("keydown",t,!0)},It()},stop(){is?.(),is=void 0,ss?.(),ss=void 0,yo(),ct?.dispose(),ct=void 0,Uy()}});var Zd="filter:blur(6px)!important;transition:filter 0.2s ease",$d=`:is(${u.sidebars})`,Ot="data-bloom-streamer-open",Fy="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item";function Gy(){return{conversations:{selectors:[`${$d} a[href*="/c/"]`,".bloom-recent-title",".bloom-recent-preview"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:[`${$d} a:is([href*="/project"], [href*="/g/g-p-"])`,"[data-app-action-sidebar-project-row]",".bloom-recent-project"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile-avatar]","[data-bloom-menu-avatar]","[data-bloom-profile] img","[data-bloom-csi-avatar]"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]"],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]'],hover:!1},headerTitle:{selectors:["#page-header h1",'[data-testid="conversation-title"]','[data-testid="thread-title"]',"header [data-conversation-title]"],hover:!1}}}var Xd=b({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar.",default:!0},accountName:{type:"boolean",description:"Blur the account name.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function Yy(e,t){let o=[`:is(${e}):hover`,`.bloom-recent-item:hover :is(${e})`,`:is(${e})[${Ot}]`];return t&&o.push(`${t}:hover`,`${t}:hover :is(${e})`,`${t}:is(${e}):hover`,`${t}[${Ot}]`,`${t}[${Ot}] :is(${e})`),o.join(",")}function Ky(){let e=Gy();return Object.entries(e).filter(([t])=>Xd.store[t]).map(([,t])=>{let o=t.selectors.join(",");if(!t.hover)return`:is(${o}){${Zd}}`;let n="row"in t?t.row:void 0;return`:is(${o}){${Zd}}${Yy(o,n)}{filter:none!important}`}).join(`
`)}function Qy(e,t){for(let o of document.elementsFromPoint(e,t))if(o instanceof Element){let n=o.closest(Fy);if(n)return n}return null}function fs(e){for(let t of document.querySelectorAll(`[${Ot}]`))t!==e&&t.removeAttribute(Ot);e&&!e.hasAttribute(Ot)&&e.setAttribute(Ot,"")}var Ao,zy=Ve(()=>{Ao&&fs(Qy(Ao.clientX,Ao.clientY))});function ds(e){Ao=e,zy()}function jy(e){e.relatedTarget instanceof Node&&document.documentElement.contains(e.relatedTarget)||(Ao=void 0,fs(null))}var ms,Zr,_d=p({name:"StreamerMode",description:"Blur conversation titles, project names and your account details while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:Xd,styles:Ky,start(){ms=Ie(),Zr=new AbortController;let e={capture:!0,signal:Zr.signal,passive:!0};document.addEventListener("pointerover",ds,e),document.addEventListener("pointermove",ds,e),document.addEventListener("pointerout",ds,e),window.addEventListener("pointerleave",jy,e)},stop(){Zr?.abort(),Zr=void 0,Ao=void 0,fs(null),ms?.(),ms=void 0}});var tm=b({openNewAsTemporary:{type:"boolean",description:"Open New chat as a temporary chat.",default:!1}}),Wy=/^(?:new chat|新聊天)$/i,$r;function Vy(e){return e?"/?temporary-chat=true":"/"}function Jy(e){let t=Vy(e);`${location.pathname}${location.search}`===t||e&&ke()&&location.pathname==="/"||location.assign(t)}function Zy(e){if(e.closest("[data-bloom]"))return!1;try{let t=new URL(e.href,location.origin);return t.origin===location.origin&&t.pathname==="/"}catch{return!1}}function $y(e){return e.closest("[data-bloom], [data-app-action-sidebar-project-row]")?!1:Wy.test(e.getAttribute("aria-label")??y(e.textContent??""))}function Xy(e){if(!tm.store.openNewAsTemporary||ke())return;let{target:t}=e;if(!(t instanceof Element))return;let o=t.closest("a[href], button"),n=o instanceof HTMLAnchorElement?Zy(o):!!o&&$y(o);!o||!n||o.closest(`${u.sidebarScroll}, ${u.rail}, ${u.oldSidebar}, nav`)&&(e.preventDefault(),e.stopPropagation(),Jy(!0))}function em(){for(let e of document.querySelectorAll('[data-bloom="temporary-chat"]'))e.remove()}var om=p({name:"TemporaryChat",description:"Optionally open New chat as a temporary chat. No extra sidebar button.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"ghost",enabledByDefault:!0,settings:tm,start(){em(),$r=new AbortController,document.addEventListener("pointerdown",Xy,{capture:!0,signal:$r.signal})},stop(){$r?.abort(),$r=void 0,em()}});var ut=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),ps=b({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function _y(){let e=[`${ut}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${ut}>*{margin-block:0!important}`];return ps.store.italic||e.push(`${ut}{font-style:inherit!important}`),ps.store.quotes||(e.push(`${ut}{quotes:none!important}`),e.push(`${ut}::before,${ut}::after,${ut} p::before,${ut} p::after{content:none!important}`)),e.join(`
`)}var nm=p({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:ps,styles:_y});var ev=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],tv=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",ov='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',rm=b({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function nv(){let e=`${rm.store.width}rem`;return`:is(${tv}){${ev.map(t=>`${t}:${e}!important`).join(";")}}:is(${ov}){max-width:min(100%, ${e})!important}`}var im=p({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:rm,styles:nv});var rv=[vc,Xl,Uc,Vc,iu,lu,cu,du,vu,ku,Hu,Ku,nd,id,ad,dd,qd,Pd,Yd,zd,Jd,_d,om,nm,im],gs=rv;var iv=new q("Bloom"),am="2.0.123";var bs=0,Xr;function av(){bs++,Xr?.(),Xr=void 0,Zs(),Eo(),Sn()}async function hs(){let e=++bs,t=()=>e===bs;Eo(),Sn(),cl();for(let o of gs)o.updatedAt=Bl[o.name];Ns(gs),Ps(),Fs(),indexedDB.deleteDatabase("bloompp"),Pt("base",Xs),Cl(),In("Init"),Dn().then(()=>{t()&&(qs(),In("DOMContentLoaded"))}),await dl(),t()&&(In("HostReady"),Xr?.(),Xr=Il(),Js(),iv.info(`Bloom++ ${am} ready`))}var sv=new q("Boot");window===window.top&&(Cs(ie.Bloom),Ms(ys),hs().catch(e=>sv.error("Startup failed",e)));})();
