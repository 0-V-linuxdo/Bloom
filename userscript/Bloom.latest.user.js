// ==UserScript==
// @name         Bloom++
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.130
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

/* Bloom++ v2.0.130. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var xm=Object.defineProperty;var Em=(e,t)=>{for(var o in t)xm(e,o,{get:t[o],enumerable:!0})};var q=class{constructor(t){this.tag=t}log(t,o){console[t](`[Bloom++] [${this.tag}]`,...o)}debug(...t){this.log("debug",t)}info(...t){this.log("info",t)}warn(...t){this.log("warn",t)}error(...t){this.log("error",t)}};var de=(e,t,o)=>Math.min(o,Math.max(t,e)),P=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),qo=e=>`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,Ce=(e,t)=>e.length>t?`${e.slice(0,t-1)}\u2026`:e,p=e=>e.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function qn(e,t){return`${e} ${t}${e===1?"":"s"}`}async function Tn(e){if(typeof GM_setClipboard=="function"){GM_setClipboard(e,"text");return}await navigator.clipboard.writeText(e)}function Me(e){try{return JSON.parse(e)}catch{return}}var ie=typeof unsafeWindow>"u"?window:unsafeWindow,qm=200,Tm=300;function Cn(e){return new Promise((t,o)=>GM_xmlhttpRequest({url:e,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=qm&&n<Tm?t(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var Cm=new q("Styles"),Ze=new Map,To=new Set,gt=new Map,li=!0,Ls=e=>e.replaceAll(/[^A-Za-z0-9_-]/g,"_"),Mm=e=>`:where(:root){--bloom-sheet-${Ls(e)}:1}`,Lm=(e,t)=>`${Mm(e)}${t}`,ks=e=>`bloom-style-${e}`;function Is(e){try{return[...e.cssRules].map(t=>t.cssText).join(`
`)}catch{return""}}function km(e,t){let o=Is(e);return o?o.includes(`--bloom-sheet-${Ls(t)}`)?!0:t==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):t==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):t==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function Bs(e){let t=Is(e);return t?!!(t.includes("--bloom-")||t.includes(".bloom-")||t.includes("[data-bloom")||t.includes("--bloom-sheet-")||t.includes("blur(6px)")&&t.includes("data-app-action-sidebar-thread-title")||t.includes("--composer-adjacent-max-width")&&t.includes("--thread-content-max-width")||t.includes("--composer-layout-surface-backdrop-filter")):!1}function Os(){let e=document.adoptedStyleSheets.filter(t=>!To.has(t)&&!Bs(t));document.adoptedStyleSheets=[...e,...Ze.values()]}function Ps(e){document.readyState==="loading"||e.parentNode===document.head||document.head.append(e)}function Im(e,t){let o=gt.get(e);o||(o=document.createElement("style"),o.id=ks(e),gt.set(e,o)),o.textContent!==t&&(o.textContent=t),Ps(o)}function Nt(e,t){let o=Lm(e,t);if(li)try{let n=Ze.get(e);n||(n=new ie.CSSStyleSheet,Ze.set(e,n),To.add(n)),n.replaceSync(o),Os();return}catch(n){Cm.warn("Constructed style sheets unavailable, using <style> after parsing",n),li=!1;let r=Ze.get(e);r&&To.delete(r),Ze.delete(e)}Im(e,o)}function Co(e){let t=Ze.get(e);t&&(To.delete(t),Ze.delete(e)),gt.get(e)?.remove(),gt.delete(e);for(let o of document.querySelectorAll(`style[id="${ks(e)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==t&&!km(o,e)),li&&Os()}catch{}}function Mo(){Ze.clear(),To.clear();for(let e of gt.values())e.remove();gt.clear();for(let e of document.querySelectorAll("style[id^='bloom-style-']"))e.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>!Bs(e))}catch{}}function Rs(){for(let e of gt.values())Ps(e)}var B=e=>(...t)=>t.map(o=>e+o).join(" "),Mn=(...e)=>e.filter(Boolean).join(" "),Le=e=>e.length?`${e.map(t=>`${t}:not([data-bloom])`).join(",")}{display:none!important}`:"";var Ds="__bloomHost",ci=new q("Boot"),Bm=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),Om=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function Ln(){if(!(typeof document>"u"||!document.documentElement)){for(let e of document.querySelectorAll(Bm))e.remove();for(let e of Om)for(let t of document.querySelectorAll(`[${e}]`))t.removeAttribute(e);for(let e of document.querySelectorAll("[data-bloom-text]"))e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text")}}function Pm(e){if(ci.warn("Replacing another Bloom++ instance",e.VERSION),e.destroy){e.destroy();return}for(let t of e.plugins?.values()??[]){try{t.stop?.()}catch(o){ci.error("Failed to stop previous plugin",o)}t.styles="",t.start=void 0}Mo()}function Hs(e){let t=ie,o=new Set;for(let n of[e,t.Bloom,t[Ds]])if(!(!n||o.has(n))){o.add(n);try{Pm(n)}catch(r){ci.error("Failed to retire Bloom++",r)}}Ln()}function Ns(e){let t=ie;try{delete t.Bloom}catch{}Object.defineProperty(t,"Bloom",{value:e,configurable:!0,writable:!0}),Object.defineProperty(t,Ds,{value:e,configurable:!0,writable:!0})}var Ms={};Em(Ms,{VERSION:()=>Sm,destroy:()=>Nv,init:()=>Cs,plugins:()=>ee});var Rm=new q("Dom");function s(e,t={},...o){let n=document.createElement(e);t.class&&(n.className=t.class),t.text!=null&&(n.textContent=t.text),t.title&&(n.title=t.title);for(let[r,i]of Object.entries(t.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(t.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var Us=document.createElement("template");function Fs(e){return Us.innerHTML=e.trim(),Us.content.firstElementChild.cloneNode(!0)}var bt=e=>e instanceof HTMLElement&&e.isConnected&&e.getClientRects().length>0&&!e.closest("[inert]"),_=(e,t=document)=>[...t.querySelectorAll(e)].find(bt)??null,Dm=16,Hm="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function Bn(e,t){let o=setInterval(e,t),n;try{n=new Worker(URL.createObjectURL(new Blob([Hm],{type:"text/javascript"}))),n.addEventListener("message",e),n.postMessage(t)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function ko(e){document.hidden?setTimeout(e,Dm):requestAnimationFrame(e)}function Xe(e){let t=!1;return()=>{t||(t=!0,ko(()=>{t=!1;try{e()}catch(o){Rm.error("Scheduled task failed",o)}}))}}var kn=new Set,In=[],Lo,Nm=Xe(()=>{let e=In;In=[];for(let t of kn)t(e)});function C(e){return kn.add(e),Lo||(Lo=new MutationObserver(t=>{In.push(...t),Nm()}),Lo.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),e([]),()=>{kn.delete(e),!kn.size&&(Lo?.disconnect(),Lo=void 0,In=[])}}var Um=e=>e instanceof Element&&(e.hasAttribute("data-bloom")||!!e.closest("[data-bloom]")),Q=e=>!e.length||e.some(t=>!Um(t.target)),Fm=e=>`"${e.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function ht(e,t){if(t==null){e.removeAttribute("data-bloom-text"),e.style.removeProperty("--bloom-text-size"),e.style.removeProperty("--bloom-text");return}e.style.setProperty("--bloom-text",Fm(t)),e.getAttribute("data-bloom-text")!==t&&e.setAttribute("data-bloom-text",t)}function g(e){return e}var Gs=new q("Storage");function Ut(e){try{return localStorage.getItem(e)??void 0}catch{return}}function Ft(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(o){Gs.warn("localStorage write failed",o)}}function ui(e){try{localStorage.removeItem(e)}catch(t){Gs.warn("localStorage delete failed",t)}}function Ys(e,t){addEventListener("storage",o=>{o.key===e&&t(o.newValue)})}var di="BloomSettings",Gm=100,_e={plugins:{}},On=new Set,mi=new Set,Gt;function Ks(e){let t=e;for(let o=0;typeof t=="string"&&o<2;o++)t=Me(t);return!P(t)||!P(t.plugins)||!Object.keys(t.plugins).length?null:t}function Qs(){let e=Ks(Ut(di));e&&(_e.plugins=e.plugins)}var zs=(e,t)=>`${e}
${t}`;function fi(){Gt=void 0,mi.clear(),Ft(di,_e)}function Ym(e){let t=Ks(e);if(!t)return;let o=[];for(let n of new Set([...Object.keys(_e.plugins),...Object.keys(t.plugins)])){let r=_e.plugins[n]??={},i=P(t.plugins[n])?t.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))mi.has(zs(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of On)i(n,r)}function pi(){Gt&&(clearTimeout(Gt),fi())}function js(e){let t=Object.keys(_e.plugins).filter(o=>!e.has(o));if(!t.length)return t;for(let o of t)delete _e.plugins[o];return clearTimeout(Gt),fi(),t}var ae=(e,t)=>_e.plugins[e]?.[t];function me(e,t,o){let n=_e.plugins[e]??={};o===void 0?delete n[t]:n[t]=o,mi.add(zs(e,t)),clearTimeout(Gt),Gt=setTimeout(fi,Gm);for(let r of On)r(e,t)}function Yt(e){return On.add(e),()=>void On.delete(e)}function gi(e){return e.type==="component"?void 0:e.default}function b(e){let t={def:e,pluginName:"",store:new Proxy({},{get:(o,n)=>ae(t.pluginName,n)??(e[n]&&gi(e[n])),set:(o,n,r)=>(me(t.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(e))e[o].type!=="custom"&&ae(t.pluginName,o)!==void 0&&me(t.pluginName,o)}};return t}var Ws=e=>{let t=()=>{let o=ae("Settings",e);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>t().includes(o),list:t,toggle(o){let n=t();me("Settings",e,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},Pn=Ws("pinnedPlugins"),Rn=Ws("starredPlugins");addEventListener("pagehide",pi);Ys(di,Ym);var Oo=new q("PluginManager"),ee=new Map,yt=new Set,hi=new Set,bi=new Set,Io=new Map,Km=2880*60*1e3;function Vs(e){for(let t of e)t.settings&&(t.settings.pluginName=t.name),ee.set(t.name,t)}var Js=()=>{let e=ae("Settings","knownPlugins");return P(e)?e:null};function $s(){let e=js(new Set(ee.keys()));e.length&&Oo.info(`Dropped settings of removed plugins: ${e.join(", ")}`);let t=Js(),o=Date.now(),n={...t},r=[...ee.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=t?o:0;for(let i of Object.keys(n))ee.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(t)&&me("Settings","knownPlugins",n)}var Zs=e=>{let t=Js()?.[e];return!!t&&Date.now()-t<Km},Xs=e=>Io.get(e);function _s(){for(let e of bi)e()}function el(e,t){let o=Io.get(e);(t?o?.join(`
`)===t.join(`
`):!o)||(t?Io.set(e,t):Io.delete(e),_s())}var et=e=>!!e.required||(ae(e.name,"enabled")??!!e.enabledByDefault);var Bo=e=>`plugin-${e.name}`;function tl(e){if(!e.styles)return;let t=typeof e.styles=="function"?e.styles():e.styles;t?Nt(Bo(e),t):Co(Bo(e))}function Qm(e){if(!yt.has(e.name))try{tl(e),e.start?.(),yt.add(e.name)}catch(t){Co(Bo(e)),Oo.error(`Failed to start ${e.name}`,t)}}function yi(e){yt.delete(e.name),Co(Bo(e));try{e.stop?.()}catch(t){Oo.error(`Failed to stop ${e.name}`,t)}}var ol=e=>e.startAt??"HostReady";function nl(e){if(et(e)){hi.has(ol(e))&&Qm(e);return}yi(e)}function Hn(e){hi.add(e);for(let t of ee.values())ol(t)===e&&nl(t);Oo.info(`${e}: ${[...yt].join(", ")}`)}function rl(e,t){me(e.name,"enabled",t),pi()}function zm(){for(let e of ee.values())e.required||et(e)||(yt.has(e.name)?yi(e):Co(Bo(e)))}var Dn;function il(){Dn?.(),Dn=C(()=>zm())}function al(){Dn?.(),Dn=void 0;for(let e of ee.values())yi(e);yt.clear(),hi.clear(),Io.clear()}function sl(e){return bi.add(e),()=>void bi.delete(e)}Yt((e,t)=>{let o=ee.get(e);if(o){if(t==="enabled"){typeof ae(e,"enabled")=="boolean"&&nl(o),_s();return}if(yt.has(e))try{tl(o),o.onSettingsChange?.(t)}catch(n){Oo.error(`Settings change failed for ${e}`,n)}}});var ll=`/*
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
`;var Wm=new q("Events");function Nn(){let e=new Map;return{on(t,o){let n=e.get(t);return n||e.set(t,n=new Set),n.add(o),()=>void n.delete(o)},emit(t,o){for(let n of e.get(t)??[])try{n(o)}catch(r){Wm.error(`Listener for ${String(t)} failed`,r)}}}}var c={sidebarScroll:"[data-app-action-sidebar-scroll]",rail:"[data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"#stage-slideover-sidebar",oldRail:"#stage-sidebar-tiny-bar",oldProfile:'[data-testid="accounts-profile-button"]',sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail], #stage-slideover-sidebar, #stage-sidebar-tiny-bar, nav",conversationLink:'a[href*="/c/"]',sidebarConversationRow:"[data-sidebar-chatgpt-conversation-key]",sidebarIndicator:"[data-sidebar-indicator]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:'section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',turn:'[data-turn-key], section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",oldThread:"#thread",turnActions:'.turn-action-controls, [data-testid="copy-turn-action-button"], [data-testid="good-response-turn-action-button"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composerInput:'textarea[name="prompt"], #mobile-composer-prompt, #prompt-textarea, form [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:'form[data-type="unified-composer"]',sendButton:'[data-testid="send-button"], [data-testid="composer-submit-button"]:not([aria-label*="top" i]), button[aria-label="Send prompt" i], button[aria-label="Send message" i], form button[aria-label="Send" i], button[aria-label^="\u53D1\u9001"]',stopButton:'[data-testid="stop-button"], button[aria-label^="Stop stream" i], button[aria-label^="Stop generat" i], button[aria-label^="Stop answer" i], form button[aria-label="Stop" i], form button[aria-label="\u505C\u6B62"], button[aria-label^="\u505C\u6B62\u751F\u6210"], button[aria-label^="\u505C\u6B62\u56DE\u7B54"]',composerFooter:"#thread-bottom-container",modelTrigger:'[data-testid="model-switcher-dropdown-button"], button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i]',modelItem:'[role="menu"] [data-testid^="model-switcher-"], [role="menuitem"][data-testid^="model-switcher-"], [role="menu"] [role="menuitemradio"], [role="menu"] [data-reasoning-slider]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [data-testid="home-heading"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',settingsNav:'nav[aria-label="Settings" i], nav[aria-label="\u8BBE\u7F6E"], nav[aria-label="\u8A2D\u5B9A"]',settingsAccountName:"#account-name",settingsAccountUsername:"#account-username",settingsAccountEmail:"#account-email",settingsAccountPlan:"#account-plan",settingsAccountAge:"#account-age-verification",rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var cl=/[​-‍﻿]/g,be=()=>_(c.composerInput),vt=e=>e instanceof HTMLElement&&e.matches(c.composerInput),te=(e=be())=>e?.closest("form")??document.querySelector(c.oldComposerForm);function O(e=be()){if(!e)return"";if(e instanceof HTMLTextAreaElement)return e.value.replace(cl,"").trim();let t=e.cloneNode(!0);for(let n of t.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...t.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:t.textContent??"").replace(cl,"").trim()}var Vm=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function fe(e,t=be()){if(!t)return!1;if(t.focus(),t instanceof HTMLTextAreaElement)return Vm?.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0})),t.setSelectionRange(e.length,e.length),!0;let o=getSelection();return o?.selectAllChildren(t),(e?document.execCommand("insertText",!1,e):document.execCommand("delete"))||(t.textContent=e,t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"insertText",data:e}))),o?.selectAllChildren(t),o?.collapseToEnd(),!0}function ul(e){if(e instanceof HTMLTextAreaElement){let{selectionStart:i,selectionEnd:a,value:u}=e;return{first:!u.slice(0,i).includes(`
`),last:!u.slice(a).includes(`
`)}}let t=getSelection();if(!t?.rangeCount)return{first:!0,last:!0};let o=t.getRangeAt(0).getBoundingClientRect(),n=e.getBoundingClientRect(),r=Number.parseFloat(getComputedStyle(e).lineHeight)||24;return o.height?{first:o.top-n.top<r,last:n.bottom-o.bottom<r}:{first:!0,last:!0}}var dl=e=>{let t=te();return(t&&_(e,t))??_(e)},Kt=()=>dl(c.stopButton),Jm=()=>{let e=dl(c.sendButton);return e&&!e.matches(c.stopButton)?e:null};function Un(){let e=Jm();if(e){e.disabled||e.click();return}be()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var ml=()=>bt(Kt());var gl=new q("Network"),$m=/^\/backend-api\/(?:f\/)?conversation(?:\/resume)?\/?$/,Zm=404,Xm=/^\/backend-api\/conversations?\/([0-9a-f]{8}-[0-9a-f-]{20,})\/?$/i,Gn=1e3,_m=new Set(["stream_handoff","resume_sse_endpoint","subscribe_ws_topic"]),X=Nn(),Ai=new Map,fl=new Map,ef=1,xe=e=>e?Ai.get(e)??null:null,Si=e=>e!=null;function Fn(e){let t=Ai.get(e);return t||Ai.set(e,t={id:e,title:null,chain:[],times:new Map}),t}var bl=e=>e==="user"||e==="assistant";function hl(e){let t=e.author?.role;if(!e.id||!bl(t)||e.metadata?.is_visually_hidden_from_conversation)return null;let o=e.content?.content_type;if(o!=="text"&&o!=="multimodal_text")return null;let n=e.content?.parts??[],r=n.filter(l=>typeof l=="string").join(`
`).trim(),i=n.filter(l=>P(l)&&l.content_type==="image_asset_pointer").length,a=e.metadata?.attachments,u=Array.isArray(a)&&a.length>0;return!r&&!i&&!u?null:{id:e.id,role:t,createTime:e.create_time?e.create_time*Gn:null,text:r,hasFiles:u,imageCount:i}}var yl=e=>e.filter((t,o)=>t.role==="user"||e[o+1]?.role!=="assistant"),wi=e=>e.map(t=>t.createTime).filter(t=>t!=null);function tf(e,t){let o=wi(e),n=wi(t);return!o.length||!n.length?!1:Math.max(...o)<Math.min(...n)}function of(e){let t=wi(e);if(t.length<2)return e;let[o]=t,n=o-e.length;return e.map((i,a)=>(i.createTime!=null&&(n=i.createTime),{message:i,index:a,time:i.createTime??n})).toSorted((i,a)=>i.time-a.time||i.index-a.index).map(i=>i.message)}function nf(e,t){let o=t.filter(P).map(u=>P(u.message)?u.message:u);for(let u of o)u.id&&u.create_time&&e.times.set(u.id,u.create_time*Gn);let n=o.map(hl).filter(u=>u!=null),r=new Set(n.map(u=>u.id)),i=e.chain.filter(u=>!r.has(u.id)),a=tf(n,i)?[...n,...i]:[...i,...n];return e.chain=yl(of(a)),e}function rf(e,t){if(!P(t)||!(P(t.mapping)||Array.isArray(t.messages)))return null;let o=Fn(e);if(typeof t.title=="string"&&t.title&&(o.title=t.title),Array.isArray(t.messages))return nf(o,t.messages);let n=t.mapping;for(let u of Object.values(n)){let l=u.message?.create_time;u.message?.id&&l&&o.times.set(u.message.id,l*Gn)}let r=[],i=new Set,a=typeof t.current_node=="string"?t.current_node:null;for(;a&&!i.has(a)&&n[a];){i.add(a);let u=n[a].message,l=u?hl(u):null;l&&r.push(l),a=n[a].parent??null}return r.length&&(o.chain=yl(r.toReversed())),o}function af(e){try{return new URL(e instanceof Request?e.url:String(e),location.origin)}catch{return null}}var vi=e=>typeof e=="string"?e:null;function sf(e){let t=typeof e?.body=="string"?Me(e.body):null;if(!P(t))return{conversationId:null,parentId:null,userId:null};let[o]=Array.isArray(t.messages)?t.messages:[];return{conversationId:vi(t.conversation_id),parentId:vi(t.parent_message_id),userId:P(o)?vi(o.id):null}}function lf(e,t){if(!P(e))return;typeof e.type=="string"&&_m.has(e.type)&&(t.handoff=!0);let o=P(e.v)&&(e.v.message||e.v.conversation_id)?e.v:e;typeof o.conversation_id=="string"&&(t.conversationId=o.conversation_id),(e.error||o.error||e.type==="error")&&(t.error=!0),e.type==="title_generation"&&typeof e.title=="string"&&typeof e.conversation_id=="string"&&(Fn(e.conversation_id).title=e.title,X.emit("conversation",Fn(e.conversation_id)));let n=o.message;if(n?.id&&n.create_time&&bl(n.author?.role)){let r=n.create_time*Gn;t.conversationId&&Fn(t.conversationId).times.set(n.id,r),X.emit("message-time",{conversationId:t.conversationId,messageId:n.id,time:r})}}async function cf(e,t){let o=e.body?.getReader();if(!o)return;let n=new TextDecoder,r="";for(;;){let{done:i,value:a}=await o.read();if(i)break;r+=n.decode(a,{stream:!0});let u=r.split(`
`);r=u.pop()??"";for(let l of u){if(!l.startsWith("data:"))continue;let d=l.slice(5).trim();d&&d!=="[DONE]"&&lf(Me(d),t)}}}async function uf(e,t,o){let{conversationId:n}=t,r={conversationId:n,error:!1,handoff:!1};fl.set(e,n),X.emit("generate-start",{requestId:e,...t});try{let i=await o;i.ok?i.headers.get("content-type")?.includes("event-stream")&&await cf(i.clone(),r):r.error=!0}catch(i){let a=i instanceof DOMException&&i.name==="AbortError";r.handoff||=a,r.error||=!a}finally{fl.delete(e),X.emit("generate-end",{requestId:e,...r})}}async function df(e,t){try{let o=await t;if(o.status===Zm&&X.emit("conversation-missing",{id:e}),!o.ok)return;let n=rf(e,await o.clone().json());n&&X.emit("conversation",n)}catch(o){gl.debug("Conversation read skipped",o)}}function mf(e,t,o){let n=af(e);if(!n||n.origin!==location.origin)return;let r=(t?.method??(e instanceof Request?e.method:"GET")).toUpperCase();if(r==="POST"&&$m.test(n.pathname)){uf(ef++,sf(t),o);return}let i=r==="GET"&&n.pathname.match(Xm)?.[1];i&&df(i,o)}var pl=!1;function vl(){if(pl)return;pl=!0;let e=ie.fetch,t=function(o,n){let r=e.call(this??ie,o,n);try{mf(o,n,r)}catch(i){gl.error("Fetch tap failed",i)}return r};ie.fetch=typeof exportFunction=="function"?exportFunction(t,ie):t}var ff="__reactContainer$",Al="__reactFiber$";function Yn(){return document.readyState!=="loading"?Promise.resolve():new Promise(e=>document.addEventListener("DOMContentLoaded",()=>e(),{once:!0}))}var xi=(e,t)=>Object.keys(e.wrappedJSObject??e).some(o=>o.startsWith(t)),Ge=e=>!xi(document,ff)||xi(e,Al);function Ye(){return document.body?Promise.resolve():new Promise(e=>{let t=new MutationObserver(()=>{document.body&&(t.disconnect(),e())});t.observe(document,{childList:!0,subtree:!0})})}async function wl(){await Ye();let e=Date.now()+8e3;for(;!xi(document.body,Al)&&Date.now()<e;)await new Promise(t=>setTimeout(t,100))}var pf=new q("Route"),Sl=/\/c\/(?!local-)([\w-]+)/,gf=500,Ti=e=>{try{return new URL(e,location.origin).pathname.match(Sl)?.[1]??null}catch{return null}},v=()=>location.pathname.match(Sl)?.[1]??null,Qt=()=>location.pathname==="/",bf=/^\/g\/g-p-[^/]+(?:\/project)?\/?$/,jn=()=>bf.test(location.pathname),ke=()=>new URLSearchParams(location.search).get("temporary-chat")==="true",Qn=new Set,zn=location.href,qi=v(),Kn;function Ei(){if(location.href===zn)return;let e={prevHref:zn,href:location.href,prevId:qi,id:v()};zn=e.href,qi=e.id;for(let t of Qn)try{t(e)}catch(o){pf.error("Route listener failed",o)}}function hf(){let e=new AbortController,{navigation:t}=ie;t?.addEventListener("currententrychange",()=>queueMicrotask(Ei),{signal:e.signal}),addEventListener("popstate",Ei,{signal:e.signal});let o=setInterval(Ei,gf);return()=>{e.abort(),clearInterval(o)}}function he(e){return Qn.add(e),Kn||(zn=location.href,qi=v(),Kn=hf()),()=>{Qn.delete(e),!Qn.size&&(Kn?.(),Kn=void 0)}}var yf=["data-turn","data-message-author-role"],vf=/:(user|assistant)$/,Ci=`${c.messageUnit}, ${c.oldMessage}`,Mi=e=>e==="user"||e==="assistant",Tl=()=>!!document.querySelector(c.timelineScroll),Cl=()=>!!_(c.timelineScroll),Li=()=>v()??document.querySelector(c.composerConversation)?.getAttribute("data-above-composer-conversation-id")??"",zt=()=>Tl()?_(c.timelineScroll):document;function Ro(){if(Tl())return _(c.timelineScroll);let e=document.querySelector(c.turn);for(let t=e?.parentElement;t;t=t.parentElement){let{overflowY:o}=getComputedStyle(t);if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return document.scrollingElement}var jt=e=>e.getAttribute("data-chatgpt-search-unit-key")?.match(vf)?.[1]??null,Ml=e=>[...e.querySelectorAll(c.searchUnit)].filter(t=>jt(t)&&!t.parentElement?.closest(c.searchUnit)),xl=e=>(e.getAttribute("data-chatgpt-search-message-ids")??e.getAttribute("data-message-id"))?.split(/\s+/).filter(Boolean)??[];function Po(e){let t=xl(e);return t.length?t:[...new Set([...e.querySelectorAll(Ci)].flatMap(xl))]}function Do(e=zt()){if(!e)return[];let t=Ml(e);return t.length?t:[...e.querySelectorAll(Ci)].filter(o=>!o.parentElement?.closest(Ci))}function Af(e,t){for(let o=e.length-1;o>=0;o--){let n=t.find(r=>r.id===e[o]);if(n)return n.role}return null}function wf(e){for(let t of yf){let o=e.getAttribute(t)??e.querySelector(`[${t}]`)?.getAttribute(t);if(Mi(o))return o}return e.querySelector(c.markdown)||e.querySelector(c.generatedImage)?"assistant":null}var Sf=e=>!e.parentElement?.closest(c.turn);function tt(){let e=xe(v())?.chain??[];return[...zt()?.querySelectorAll(c.turn)??[]].filter(Sf).flatMap(o=>{let n=Ml(o),r=n.length?n.map(i=>({el:i,known:jt(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=d=>!n.some(m=>m.contains(d))&&p(d.textContent??""),a=[...o.querySelectorAll(c.assistantMarkdown)].find(d=>i(d)&&!Wn.test(p(d.textContent??""))),u=[...o.querySelectorAll(c.activityHeader)].findLast(i),l=a??u;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?Po(o):Do(o).flatMap(Po),a=n??wf(o)??Af(i,e)??(r%2?"assistant":"user"),u=o.closest(c.turn)??o,l=!o.closest(c.searchUnit)&&!!u.querySelector(c.turnBusy),d=a==="assistant"&&(o.matches(c.turnBusy)||!!o.querySelector(c.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:d}})}var xf="[data-bloom], .sr-only",Ll=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,Wn=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,El=new WeakMap;function Wt(e){let o=(e.el.closest(c.turn)??e.el).textContent?.length??0,n=El.get(e.el);if(n?.length===o)return n.summary;let r=Ef(e);return El.set(e.el,{length:o,summary:r}),r}function ql(e){let t=new Set,o=[];for(let n of e.querySelectorAll(c.assistantMarkdown)){if(n.closest(c.searchUnit))continue;let r=p(n.textContent??"");!r||Wn.test(r)||Ll.test(r)||t.has(r)||(t.add(r),o.push(r))}return o}function Ef(e){let t=e.el.querySelectorAll(c.generatedImage).length;if(e.role==="assistant"&&t)return t>1?`Image \xD7${t}`:"Image";let o=e.el.closest(c.turn);if(e.role==="assistant"&&o&&e.el.matches(c.assistantMarkdown)&&!e.el.closest(c.searchUnit)){let l=ql(o);if(l.length)return l.join(" \xB7 ")}let n=e.el.querySelector(e.role==="assistant"?c.markdown:".whitespace-pre-wrap")??e.el,i=[...n.querySelectorAll(xf)].map(l=>p(l.textContent??"")).filter(Boolean).reduce((l,d)=>l.replace(d,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(p).filter(l=>l&&!Ll.test(l)&&!Wn.test(l));if(a.length)return a.join(" ");if(e.role==="assistant"&&o){let l=ql(o);if(l.length)return l.join(" \xB7 ")}let u=i.split(`
`).map(p).filter(l=>Wn.test(l));return u.length?u.at(-1)??"":e.role==="user"&&e.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function Vn(e){return e.text?p(e.text):e.imageCount?e.imageCount>1?`Image \xD7${e.imageCount}`:"Image":e.hasFiles?"File":""}var ki=e=>e.matches(c.timelineScroll)&&getComputedStyle(e).flexDirection==="column-reverse";var qf=250,Tf=400,Cf=6e4,Mf=5e3,Lf=`:is(${c.turn}) :is(${c.turnBusy})`,kf="data-sidebar-chatgpt-conversation-key",Ol="data-sidebar-indicator",If=/:([0-9a-f-]{36})$/i,T=Nn(),Zn=new Set,Ii=new Set,ot=!1,Pl=0,Vt=null,Jt=!1,Jn=!1,Ho=0,Xn=!1,No=null,kl=!1,Il=new Map,z=()=>({generating:ot,conversationId:v()}),Rl=()=>ml()||!!zt()?.querySelector(Lf);function Bf(){let e=Rl();return e?Jn||(Ho=0,Xn=!0):Jn=!1,[...Zn].some(t=>!Ii.has(t))||e&&!Jn||Date.now()<Ho}function Of(){return No?.error?"error":Jt?"stopped":"done"}function Pf(){Vt=null,ot=!1,Xn=!1,T.emit("fall",{conversationId:v(),outcome:Of()}),Jt=!1,No=null}function Dl(){let e=Bf();e&&!ot&&(ot=!0,Pl=Date.now(),Jt=!1,No=null,T.emit("rise",{conversationId:v()})),e||!ot?Vt=null:Vt==null?Vt=Date.now():Date.now()-Vt>=Tf&&Pf()}function $n(){Dl(),T.emit("tick",z())}function Rf({prevId:e,id:t}){if(e===t)return;let o=!e&&!!t&&(ot||Date.now()-Pl<Cf);if(!o&&ot){for(let n of Zn)Ii.add(n);Jn=Rl(),Ho=0,Xn=!1,Vt=null,ot=!1,Jt=!1,No=null,T.emit("fall",{conversationId:e,outcome:"left"})}T.emit("context",{prevId:e,id:t,migrated:o}),$n()}function Bl(){let e=v();for(let t of document.querySelectorAll(c.sidebarConversationRow)){let o=t.getAttribute(kf)?.match(If)?.[1];if(!o)continue;let n=t.querySelector(c.sidebarIndicator)?.getAttribute(Ol)??"",r=Il.get(o);r!==n&&(Il.set(o,n),r==="working"&&n==="unread"&&o!==e&&T.emit("background",{conversationId:o}))}}function Df(e){e.target instanceof Element&&e.target.closest(c.stopButton)&&(Jt=!0,Ho=0)}function Hl(){kl||(kl=!0,X.on("generate-start",({requestId:e})=>{Zn.add(e),$n()}),X.on("generate-end",e=>{Zn.delete(e.requestId),!Ii.delete(e.requestId)&&(No=e,Ho=e.handoff&&!e.error&&!Jt&&!Xn?Date.now()+Mf:0,$n())}),he(Rf),document.addEventListener("click",Df,!0),Bn($n,qf),Yn().then(()=>{C(Dl),C(Bl),new MutationObserver(Bl).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:[Ol]})}))}var x=e=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Hf="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",Nf={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${Hf}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:x('<path d="M18 6 6 18M6 6l12 12"/>'),gear:x('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:x('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:x('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:x('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:x('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:x('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:x('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:x('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:x('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:x('<path d="m6 9 6 6 6-6"/>'),play:x('<path d="M7 4v16l13-8z"/>'),plus:x('<path d="M12 5v14M5 12h14"/>'),check:x('<path d="m5 12 5 5 9-10"/>'),alert:x('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:x('<path d="M4 5h16v11H9l-5 4z"/>'),layout:x('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:x('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:x('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:x('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:x('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:x('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:x('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:x('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:x('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:x('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:x('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:x('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:x('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:x('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:x('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:x('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:x('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:x('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},L=e=>Fs(Nf[e]);function Bi(e){if(typeof e.showPopover=="function"){e.setAttribute("popover","manual");try{e.showPopover()}catch{e.matches(":popover-open")||e.removeAttribute("popover")}}}function ye(e,t=document.body){t.append(e),Bi(e)}var Nl=`/*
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
`;var Ff=6e3,Gf=4,Yf={info:"info",success:"check",warning:"alert",error:"alert"},Ie=B("bloom-notice-"),$t=new Map,Uo;function Kf(){return!document.body||!Ge(document.body)?null:(Nt("notices",Nl),Uo?.isConnected||(Uo=s("div",{class:`${Ie("stack")} bloom-root`,attrs:{"data-bloom":"notices",role:"region","aria-label":"Bloom++ notices","aria-live":"polite"}}),ye(Uo)),Uo)}function Ul(e){clearTimeout(e.timer),!(e.remaining<=0)&&(e.startedAt=Date.now(),e.timer=setTimeout(()=>nt(e.key),e.remaining))}function Qf(e){e.timer!==void 0&&(clearTimeout(e.timer),e.timer=void 0,e.remaining=Math.max(1,e.remaining-(Date.now()-e.startedAt)))}function zf(e,t){let o=t.type??"info",n=s("button",{class:Ie("close"),attrs:{type:"button","aria-label":"Dismiss","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),nt(e)}}},L("close")),r=t.action&&s("button",{class:Ie("action"),text:t.action.label,attrs:{type:"button","data-bloom":"control"},on:{click:a=>{a.stopPropagation(),t.action?.onClick(),nt(e)}}}),i=s("div",{class:`${Ie("card")} ${Ie(o)}`,attrs:{role:o==="error"?"alert":"status","data-bloom-notice":e}},s("span",{class:Ie("icon")},L(Yf[o])),s("div",{class:Ie("body")},s("div",{class:Ie("title"),text:t.title}),t.message&&s("div",{class:Ie("message"),text:t.message})),r,n);return t.onClick&&(i.classList.add(Ie("clickable")),i.addEventListener("click",()=>{t.onClick?.(),nt(e)})),i}function _n(e){let t=e.key??qo("notice"),o=Kf();if(!o)return t;let n=zf(t,e),r=$t.get(t),i={key:t,el:n,options:e,remaining:e.duration??Ff,startedAt:Date.now()};n.addEventListener("pointerenter",()=>Qf(i)),n.addEventListener("pointerleave",()=>Ul(i)),r?(clearTimeout(r.timer),r.el.replaceWith(n)):o.append(n),$t.set(t,i),Ul(i);for(let[a]of[...$t].slice(0,Math.max(0,$t.size-Gf)))nt(a);return t}function nt(e){let t=$t.get(e);t&&($t.delete(e),clearTimeout(t.timer),t.el.remove(),t.options.onClose?.())}var jf=new q("Landmarks"),Wf=2e3,Vf=1e4,Jf=1024,$f=[c.messageUnit,c.oldMessage,c.authorRole].join(", "),Fl={thread:{applies:()=>!!v()&&!!document.querySelector($f),selectors:[c.turn]},composer:{applies:()=>Qt()||jn()||!!v(),selectors:[c.composerInput]},sidebar:{applies:()=>innerWidth>=Jf,selectors:[c.sidebarScroll,c.rail,c.oldSidebar,c.oldRail]}},Zf={BetterNavigator:["thread"],BetterQuotes:["thread"],MessageTimestamps:["thread"],StarChats:["thread"],UserQuotes:["thread"],ComposerOpacity:["composer"],Continue:["composer"],InputHistory:["composer"],PromptQueue:["composer"],CustomSidebarIdentity:["sidebar"],NoSidebarIdentity:["sidebar"],SidebarIdentityOpacity:["sidebar"]},Zt=new Map,er=new Set;function Xf(){let e=Date.now();for(let[t,{applies:o,selectors:n}]of Object.entries(Fl)){if(!o()){Zt.delete(t);continue}if(n.some(i=>document.querySelector(i))){Zt.delete(t),er.delete(t);continue}let r=Zt.get(t)??e;Zt.set(t,r),e-r>=Vf&&er.add(t)}}function _f(){let e=[];for(let[o,n]of Object.entries(Zf)){let r=ee.get(o),i=r&&et(r)?n.filter(a=>er.has(a)):[];el(o,i.length?i.flatMap(a=>Fl[a].selectors):null),i.length&&e.push(o)}if(!e.length)return;let t=`2.0.130|${e.join(",")}`;ae("Settings","landmarkNotice")!==t&&(me("Settings","landmarkNotice",t),jf.warn(`Page anchors missing for ${e.join(", ")}`),_n({key:"landmarks",type:"warning",title:"Bloom++ can't find parts of this page",message:`${e.join(", ")} may not work until Bloom++ is updated. Details are in Bloom++ settings.`,duration:0}))}function ep(){if(document.hidden){Zt.clear();return}Xf(),_f()}function Gl(){return Zt.clear(),er.clear(),Bn(ep,Wf)}var Yl={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,NoSidebarNewChat:1795877163e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1795876174e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795890025e3,StreamerMode:1795879567e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var N="data-bloom-tip",Be="data-bloom-tip-side",tp=6,op=4,Ke=8,np=200,ve,Pi=null,Oi=null,tr;function rp(e){let t=Number(getComputedStyle(e).zoom);return Number.isFinite(t)&&t>0?t:1}function ip(e,t){if(!ve)return;let o=e.getBoundingClientRect(),{width:n,height:r}=ve.getBoundingClientRect(),i=t?op:tp,a=o.left+o.width/2,u=o.top+o.height/2,l=o.left-i-n,d=o.right+i,m=o.top-i-r,f=o.bottom+i,E=I=>de(I,Ke,innerWidth-n-Ke),y=I=>de(I,Ke,innerHeight-r-Ke),A,D;if(t==="right"||t==="left"){let I=t==="right",ne=d+n<=innerWidth-Ke,Z=l>=Ke;I&&ne||!I&&!Z&&ne?A=d:Z?A=l:A=E(I?d:l),D=y(u-r/2)}else if(t==="bottom"||t==="top"){let I=t==="bottom",ne=f+r<=innerHeight-Ke,Z=m>=Ke;I&&ne||!I&&!Z&&ne?D=f:Z?D=m:D=y(I?f:m),A=E(a-n/2)}else D=f+r<=innerHeight-Ke?f:m,A=E(a-n/2);let Te=rp(ve);ve.style.left=`${A/Te}px`,ve.style.top=`${D/Te}px`}function ap(e){Pi=e,ve??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),ve.textContent=e.getAttribute(N);let t=e.getAttribute(Be);t?ve.setAttribute("data-side",t):ve.removeAttribute("data-side"),ye(ve),ip(e,t)}function Xt(e){if(e===Pi&&ve?.isConnected||e===Oi||(Oi=e,clearTimeout(tr),tr=void 0,Pi=null,ve?.remove(),!e))return;let t=e.hasAttribute(Be)?np:0,o=()=>{tr=void 0,Oi===e&&ap(e)};t?tr=setTimeout(o,t):o()}var Kl=e=>e instanceof Element?e.closest(`[${N}]`):null;function Ql(){let e=new AbortController,t={passive:!0,signal:e.signal};return document.addEventListener("pointerover",o=>Xt(Kl(o.target)),t),document.addEventListener("pointerout",o=>o.relatedTarget||Xt(null),t),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&Xt(Kl(o.target)),t),document.addEventListener("focusout",()=>Xt(null),t),document.addEventListener("pointerdown",()=>Xt(null),t),()=>{e.abort(),Xt(null)}}function rt(e,t,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(e),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),t(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function F(e,t,o){return s("button",{class:Mn("bloom-button",o&&`bloom-button-${o}`),text:e,attrs:{type:"button","data-bloom":"control"},on:{click:t}})}function G(e,t,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":t,"data-bloom":"control",[N]:t},on:{click:o}},L(e));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function or(e,t,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(t),max:String(o),step:String(n)}});a.value=String(e);let u=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{u.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,u)}function Ri(e,t,o){let n=s("select",{class:"bloom-select"},...t.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=e,n.addEventListener("change",()=>o(n.value)),n}function Fo(e,t,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=e,r.addEventListener("change",()=>t(r.value)),r}var sp=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,zl=/\S+@\S+\.\S+/,lp=3,cp=/^\/g\/(g-p-[^/]+)\//,up=/^g-p-[0-9a-f]+-?/i,jl=e=>!!e.closest(".sr-only"),Di=e=>!!e?.querySelector(c.menuButton);function Wl(){return[...document.querySelectorAll(c.sidebarScroll)].map(e=>[e.nextElementSibling,e.parentElement?.nextElementSibling].find(Di)).filter(e=>e!=null)}function Vl(){let e=[...document.querySelectorAll(c.oldProfile)];if(e.length)return e.map(o=>{let n=o.parentElement?.children.length===1?o.parentElement:o;return{kind:"profile",anchor:n,insert:r=>n.before(r)}});let t=Wl().map(o=>({kind:"expanded",anchor:o,insert:n=>o.prepend(n)}));for(let o of document.querySelectorAll(c.rail)){let n=[...o.children].find(Di);n&&t.push({kind:"rail",anchor:n,insert:r=>n.before(r)})}return t}var Hi=e=>!e.closest("[data-bloom]")&&(!!e.querySelector("img, [class*=rounded-full]")||Go(e).some(t=>!jl(t))),Jl=e=>[...e.parentElement?.children??[]].find(t=>t!==e&&t instanceof HTMLElement&&Hi(t))??null;function $l(){let e=[...document.querySelectorAll(c.oldProfile)];return e.length?e:[...Wl(),...[...document.querySelectorAll(c.rail)].map(o=>[...o.children].findLast(Di))].map(o=>[...o?.querySelectorAll(c.menuButton)??[]].findLast(n=>Hi(n)||Jl(n))).filter(o=>o!=null)}var Zl=()=>$l().map(e=>Hi(e)?e:Jl(e)).filter(e=>e!=null);function Go(e){return[...e.querySelectorAll("*")].filter(t=>!t.children.length&&!t.closest("[data-bloom]")&&!!p(t.textContent??"")&&!(t instanceof SVGElement))}var dp=e=>{if(/rounded-full/.test(e.getAttribute("class")??""))return!0;if(!e.clientWidth)return!1;let{borderRadius:t}=getComputedStyle(e);return t.includes("%")||Number.parseFloat(t)>=e.clientWidth/2};function nr(e,t,o){for(let n of e.querySelectorAll(`[${t}]`))n!==o&&n.removeAttribute(t);o&&!o.hasAttribute(t)&&o.setAttribute(t,"")}function mp(e,t){if(p(e.textContent??"").length>lp)return null;let o=e.closest("button");for(let n=e;n&&n!==t&&n!==o;n=n.parentElement)if(dp(n))return n;return null}function Ni(e,t){e.hasAttribute(`data-bloom-${t}`)||e.setAttribute(`data-bloom-${t}`,"");let o=e.querySelector("img:not([data-bloom] img)"),n=Go(e),r=o?null:n.map(m=>mp(m,e)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==e&&e.contains(i)?i:o??r)??e.querySelector("[class*=rounded-full]:not([data-bloom] *)");nr(e,`data-bloom-${t}-avatar`,a);let u=n.filter(m=>!a?.contains(m)&&!jl(m)),l=u.find(m=>sp.test(p(m.textContent??""))),d=u.find(m=>zl.test(m.textContent??""));nr(e,`data-bloom-${t}-plan`,l),nr(e,`data-bloom-${t}-email`,d),nr(e,`data-bloom-${t}-name`,u.find(m=>m!==l&&m!==d))}function fp(e){let t=e.getAttribute("aria-expanded")==="true"&&e.getAttribute("aria-controls"),o=t?document.getElementById(t):null;return o?.matches('[role="menu"]')?o:null}function rr(){return $l().map(fp).find(e=>e!=null)??[...document.querySelectorAll('[role="menu"]')].find(e=>!e.closest("[data-bloom]")&&(zl.test(e.textContent??"")||e.querySelector('[data-testid*="log-out" i], [data-testid*="logout" i]')))??null}var Yo=e=>[...document.querySelectorAll(c.conversationLink)].filter(t=>!t.closest("[data-bloom]")&&Ti(t.href)===e);function Xl(e){let t=Yo(e).find(o=>p(o.textContent??""));return t?p(t.textContent??""):null}function _l(e){let t=new URL(e,location.origin).pathname.match(cp)?.[1];if(!t)return null;let o=[...document.querySelectorAll(`a[href*="/g/${CSS.escape(t)}"]`)].find(n=>!Ti(n.href)&&p(n.textContent??""));return o?p(o.textContent??""):t.replace(up,"").replaceAll("-"," ")||null}var pp=/\S+@\S+\.\S+/,Ui=/^(?:settings|设置|設定)$/i,ec=/^(?:account|profile|账户|帳戶|账号|帳號|个人资料|個人資料)$/i,tc={name:/^(?:name|姓名|名称|顯示名稱|显示名称)$/i,username:/^(?:username|user name|用户名|用戶名|使用者名稱)$/i,email:/^(?:email|e-mail|邮箱|電子郵件|电子邮箱)$/i,plan:/^(?:plan|套餐|方案|订阅|訂閱)$/i,age:/^(?:age|birth year|date of birth|年龄|年齡|出生年份|出生日期|age verification|年龄验证|年齡驗證)$/i},Oe={name:[c.settingsAccountName],username:[c.settingsAccountUsername],email:[c.settingsAccountEmail],plan:[c.settingsAccountPlan],age:[c.settingsAccountAge,"#age"]},At={avatar:"data-bloom-settings-avatar",name:"data-bloom-settings-name",username:"data-bloom-settings-username",email:"data-bloom-settings-email",plan:"data-bloom-settings-plan",age:"data-bloom-settings-age"},Fi=0,ir;function wt(e,t,o){for(let n of e.querySelectorAll(`[${t}]`))n!==o&&n.removeAttribute(t);o&&!o.hasAttribute(t)&&o.setAttribute(t,"")}function gp(){let e=document.querySelector(c.settingsNav);return e&&!e.closest("[data-bloom]")?e.closest("aside")?.parentElement??e.parentElement:[...document.querySelectorAll("[role=dialog], [role=alertdialog], dialog")].find(t=>{if(t.closest("[data-bloom]"))return!1;let o=t.getAttribute("aria-label")||"",n=t.getAttribute("aria-labelledby"),r=n?p(document.getElementById(n)?.textContent??""):"",i=[...t.querySelectorAll("h1, h2, [role=heading]")].map(a=>p(a.textContent??"")).find(a=>Ui.test(a)||ec.test(a));return Ui.test(p(o))||Ui.test(r)||!!i})??null}function oc(e){for(let t of e){let o=document.querySelector(t);if(o instanceof HTMLElement&&!o.closest("[data-bloom]"))return o}return null}function bp(e){let t=[...e.querySelectorAll("h1, h2, [role=heading]")].find(r=>ec.test(p(r.textContent??""))&&!r.closest(c.settingsNav));if(t)return t.closest("form, [role=tabpanel], main")??t.parentElement??e;let o=[...Oe.name,...Oe.username,...Oe.email,...Oe.plan,...Oe.age].map(r=>oc([r])).filter(r=>!!r&&e.contains(r));if(!o.length)return null;let n=o[0];for(;n&&n!==e&&!o.every(r=>n.contains(r));)n=n.parentElement;return n??e}function nc(e,t){let o=e.querySelector("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, [contenteditable=true]");if(o&&!o.closest("[data-bloom]"))return o;let n=Go(e).filter(i=>!i.closest(".sr-only"));if(t==="email"){let i=n.find(a=>pp.test(a.textContent??""));if(i)return i}return n.find(i=>!tc[t].test(p(i.textContent??"")))??n.at(-1)??e}function hp(e,t){let o=Go(e).find(r=>tc[t].test(p(r.textContent??"")));if(!o)return null;let n=o.closest("section, li, tr, [class*='row']")??o.parentElement;return n?nc(n,t):null}function yp(e){let t=e.querySelector("img:not([data-bloom] img)");if(!(t instanceof HTMLElement))return[...e.querySelectorAll("[class*=rounded-full]")].find(r=>!r.closest("[data-bloom]")&&p(r.textContent??"").length>0&&p(r.textContent??"").length<=3)??null;let o=t.closest("[class*=rounded-full]");return o instanceof HTMLElement&&e.contains(o)?o:t}function vp(){let e=document.documentElement,t=gp(),o=t?bp(t):null;if(!o){for(let r of Object.values(At))wt(e,r,null);return}let n=(r,i)=>{let a=oc(i);return a&&(o.contains(a)||a.contains(o)||t?.contains(a))?nc(a,r):hp(o,r)};wt(e,At.avatar,yp(o)),wt(e,At.name,n("name",Oe.name)),wt(e,At.username,n("username",Oe.username)),wt(e,At.email,n("email",Oe.email)),wt(e,At.plan,n("plan",Oe.plan)),wt(e,At.age,n("age",Oe.age))}function Ap(e){if(!Q(e))return;for(let o of Zl())Ni(o,"profile");let t=rr();t&&Ni(t,"menu"),vp()}function Pe(){Fi++;let e=!0;return Ye().then(()=>{e&&Fi&&!ir&&(ir=C(Ap))}),()=>{e&&(e=!1,!--Fi&&(ir?.(),ir=void 0))}}var ar=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],rc=1,_t={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Gi=e=>Object.hasOwn(_t,e),Yi=e=>ae("Settings",e)??_t[e],ic=(e,t)=>!Gi(e)||t!==!1||ar.some(o=>o!==e&&Yi(o));function ac(){if(ae("Settings","entryRevision")!==rc){for(let e of ar)me("Settings",e);me("Settings","entryRevision",rc)}}var wp=new q("Themes"),Sp=/^https:\/\/\S+\.css(?:[?#]|$)/i,xp=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,j=b({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function sc(e){let t=new TextDecoder().decode(await Cn(e));if(!t.trim())throw new Error("Theme file is empty.");return t}var sr=(e,t)=>{j.store.themes=j.store.themes.map(o=>o.id===e?{...o,...t}:o)},lc=e=>{j.store.themes=j.store.themes.filter(t=>t.id!==e)};async function cc(e){if(!Sp.test(e))throw new Error("Enter an https URL that ends in .css.");if(j.store.themes.some(n=>n.url===e))throw new Error("This theme is already added.");let t=await sc(e),o=t.match(xp)?.[1]?.trim()||decodeURIComponent(new URL(e).pathname.split("/").pop()??e).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");j.store.themes=[...j.store.themes,{id:qo("theme"),name:o,url:e,css:t,enabled:!0}]}function uc(e,t,o){if(!t.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");e?sr(e,{name:t.trim(),css:o}):j.store.themes=[...j.store.themes,{id:qo("theme"),name:t.trim(),css:o,enabled:!0}]}async function Ep(){await Promise.all(j.store.themes.filter(e=>e.url&&e.enabled).map(async({id:e,url:t,name:o})=>{try{let n=await sc(t??"");j.store.themes.find(r=>r.id===e)?.css!==n&&sr(e,{css:n})}catch(n){wp.warn(`Failed to refresh theme "${o}"`,n)}}))}var dc=g({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:j,styles:()=>[...j.store.themes.filter(e=>e.enabled).map(e=>e.css),j.store.quickCssEnabled?j.store.quickCss:""].join(`
`),start(){Ep()}});var W=B("bloom-settings-"),qp=3e3,mc=(e,t)=>{let o=s("textarea",{class:`bloom-input ${W("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":t}});return o.value=e,o},Ki=(e,t)=>s("div",{class:W("section-header")},s("div",{class:W("field-label"),text:e}),s("div",{class:W("field-desc"),text:t}));function fc(){let{quickCss:e,quickCssEnabled:t}=j.store,o=mc(e,"Quick CSS");return o.disabled=!t,o.addEventListener("input",()=>{j.store.quickCss=o.value}),s("div",{class:W("section")},s("div",{class:W("field","field-inline")},Ki("Quick CSS","Your own CSS, applied on every page as you type."),rt(t,n=>{j.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function pc(){let e=s("div",{class:W("section")}),t=null,o=()=>s("div",{class:W("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),d=o(),m=F("Add",async()=>{m.disabled=!0,d.textContent="";try{await cc(l.value.trim()),u()}catch(f){d.textContent=f instanceof Error?f.message:String(f),m.disabled=!1}});return s("div",{class:W("section-block")},Ki("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:W("section-row")},l,m),d)}function r(){let l=t==="new"?null:t,d=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});d.value=l?.name??"";let m=mc(l?.css??"","Theme CSS"),f=o();return s("div",{class:W("section-block")},d,m,f,s("div",{class:W("section-row")},F("Save",()=>{try{uc(l?.id??null,d.value,m.value),t=null,u()}catch(E){f.textContent=E instanceof Error?E.message:String(E)}}),F("Cancel",()=>{t=null,u()})))}function i(){return s("div",{class:W("section-block")},s("div",{class:W("field","field-inline")},Ki("Local themes","CSS stored only on this device."),!t&&F("New local theme",()=>{t="new",u()})),t&&r())}function a(l){let d,m=G("trash","Remove",()=>{if(d){clearTimeout(d),lc(l.id),u();return}m.setAttribute("aria-pressed","true"),m.setAttribute(N,"Click again to remove"),d=setTimeout(()=>{d=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(N,"Remove")},qp)});return s("div",{class:W("theme")},s("div",{class:W("theme-text")},s("div",{class:`${W("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${W("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?G("copy","Copy URL",()=>void Tn(l.url??"")):G("edit","Edit",()=>{t=l,u()}),m,rt(l.enabled,f=>sr(l.id,{enabled:f}),`Enable ${l.name}`))}function u(){let{themes:l}=j.store;e.replaceChildren(n(),i(),l.length?s("div",{class:W("themes")},...l.map(a)):s("div",{class:W("empty"),text:"No themes yet."}))}return u(),e}var Tp=new q("SettingsPanel"),h=B("bloom-settings-"),Cp=10080*60*1e3,Mp=3e3,gc="Toggle features. Some need a reload. Click the sliders icon to configure.",Lp="Can't find its place on this page. It may need an update.",kp=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],Ip=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],Bp=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],Op={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},hc=new Set(["chat","ui","privacy"]),V=null,Ko="plugins",xt="all",Qi="all",lr="",zi=[],yc=()=>[...ee.values()].filter(e=>!e.hidden),Pp=e=>!!e.updatedAt&&Date.now()-e.updatedAt<Cp;function Rp(e){switch(xt){case"favorites":return Rn.has(e.name);case"recent":return Pp(e);case"all":return!0;case"other":return!e.tags.some(t=>hc.has(t));case"chat":case"ui":case"privacy":return e.tags.includes(xt)}}function Dp(e){switch(Qi){case"all":return!0;case"enabled":return et(e);case"disabled":return!et(e)}}function Hp(e){let t=lr.trim().toLowerCase();return!t||[e.name,e.description,...e.tags].some(o=>o.toLowerCase().includes(t))}function Np(e){let t=Pn.list(),o=n=>t.includes(n.name)?t.indexOf(n.name):t.length;return xt==="recent"?e.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):e.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var vc=e=>e.settings?.def??{},Vi=e=>Object.values(vc(e)).some(t=>t.type!=="custom");function Up(e,t,o){let n=ae(e.name,t)??gi(o),r=i=>{if(e.name==="Settings"&&!ic(t,i))return!1;me(e.name,t,i)};switch(o.type){case"boolean":return rt(n,r,o.description??t);case"slider":return or(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Ri(n,o.options,r);case"string":return Fo(n,r,o.placeholder);case"number":return Fo(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:h("component")});return zi.push(o.render(i)),i}case"custom":return null}}var Fp=e=>e.replaceAll(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase());function Ji(e){if(!V)return;let t=Object.entries(vc(e)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let u=Up(e,i,a),l=a.type==="boolean",d=a.type!=="component"&&s("div",{class:h("field-label"),text:Fp(i)}),m=a.description&&s("div",{class:h("field-desc"),text:a.description});return s("div",{class:h("field",l?"field-inline":"field-stacked")},(d||m)&&s("div",{class:h("field-text")},d,m),u)}),o,n=F("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},Mp);return}clearTimeout(o),e.settings?.reset(),eo(),Ji(e)},"danger"),r=s("div",{class:h("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&eo()}},s("div",{class:h("popup"),attrs:{role:"dialog","aria-label":`${e.name} settings`}},s("div",{class:h("popup-header")},s("div",{class:h("card-icon")},L(e.icon)),s("div",{class:h("popup-title")},s("div",{class:h("card-name"),text:e.name}),s("div",{class:h("popup-authors"),text:e.authors.join(", ")})),G("close","Close",eo)),s("p",{class:h("popup-desc"),text:e.description}),s("div",{class:h("fields")},...t),s("div",{class:h("popup-footer")},n)));V.querySelector(`.${h("modal")}`)?.append(r)}function eo(){for(let e of zi)e();zi=[],V?.querySelector(`.${h("popup-backdrop")}`)?.remove()}function bc(e){let t=et(e),o=Rn.has(e.name),n=Pn.has(e.name),r=!!e.required,i=Xs(e.name);return s("div",{class:[h("card",t?"card-on":"card-off"),r?h("card-required"):""].filter(Boolean).join(" ")},s("div",{class:h("card-top")},s("div",{class:h("card-icon")},L(e.icon)),s("div",{class:h("card-actions")},G("star",o?"Unstar":"Star",()=>{Rn.toggle(e.name),St()},o),r?null:G("pin",n?"Unpin":"Pin to top",()=>{Pn.toggle(e.name),St()},n),r?s("span",{class:h("required-mark"),attrs:{"aria-label":"Required",[N]:"This plugin is required for Bloom++ to work"}},L("alert")):null,Vi(e)&&G("gear","Settings",()=>Ji(e)),rt(t,a=>rl(e,a),r?`${e.name} is required`:`Enable ${e.name}`,r))),s("div",{class:h("card-name")},e.name,Zs(e.name)&&s("span",{class:h("new-badge"),text:"New"})),s("div",{class:h("card-desc"),text:e.description,title:e.description}),i&&s("div",{class:h("card-issue"),attrs:{[N]:`Missing: ${i.join(", ")}`}},L("alert"),s("span",{text:Lp})),s("div",{class:h("card-footer"),text:e.authors.join(", ")}))}function Ac(){let e=yc().some(o=>!o.tags.some(n=>hc.has(n)));V?.querySelector(`.${h("tabs")}`)?.replaceChildren(...kp.filter(o=>o.id!=="other"||e).map(o=>s("button",{class:h("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===xt)},on:{click:()=>{xt=o.id,Ac(),St()}}})))}function St(){if(!V)return;let e=yc().filter(Rp),t=V.querySelector(`.${h("search")} input`);t&&(t.placeholder=`Search ${qn(e.length,"plugin")}...`);let o=Np(e.filter(d=>Hp(d)&&Dp(d))),n=xt==="all",r=n?o.filter(d=>!d.required):o,i=n?o.filter(d=>d.required):[],a=[...r.map(bc),...i.length?[s("div",{class:h("required-break"),attrs:{role:"separator"}}),...i.map(bc)]:[]],u=lr.trim()?"No plugins match your search.":Op[xt]??"No plugins available.";V.querySelector(`.${h("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:h("empty"),text:u})])}function Gp(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),V?.querySelector(`.${h("popup-backdrop")}`)?eo():to())}var wc,ji;function Wi(){let e=V?.querySelector(`.${h("body")}`);if(!V||!e)return;for(let o of V.querySelectorAll(`.${h("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===Ko));if(eo(),Ko==="themes"){e.replaceChildren(pc());return}if(Ko==="css"){e.replaceChildren(fc());return}let t=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});t.value=lr,t.addEventListener("input",()=>{lr=t.value,St()}),e.replaceChildren(s("div",{class:h("tabs"),attrs:{role:"tablist"}}),s("div",{class:h("toolbar")},s("label",{class:h("search")},L("search"),t),Ri(Qi,Bp,o=>{Qi=o,St()})),s("div",{class:h("grid")})),Ac(),St(),t.focus()}function oo(e,t){e&&(Ko=e),V?(Wi(),Bi(V)):Yp();let o=t&&ee.get(t);o&&Ji(o)}function Yp(){V=s("div",{class:`bloom-root ${h("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:e=>e.target===e.currentTarget&&to()}},s("div",{class:h("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:h("header")},s("div",{class:h("logo")},L("bloom")),s("h2",{class:h("title"),text:"Bloom++"}),s("span",{class:h("hint"),attrs:{"aria-label":gc,tabindex:"0",[N]:gc}},L("info")),s("div",{class:h("nav"),attrs:{role:"tablist"}},...Ip.map(e=>s("button",{class:h("nav-item"),text:e.label,attrs:{type:"button",role:"tab","data-section":e.id},on:{click:()=>{Ko=e.id,Wi()}}}))),s("span",{class:h("version"),text:"v2.0.130"}),G("close","Close",to)),s("div",{class:h("body")}))),V.addEventListener("keydown",e=>e.stopPropagation()),ji=new AbortController,document.addEventListener("keydown",Gp,{capture:!0,signal:ji.signal}),ye(V),Wi(),wc=sl(St),Tp.debug("Opened")}function to(){eo(),ji?.abort(),wc?.(),V?.remove(),V=null}var cr=()=>V?to():oo();var Sc=`/*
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
`;var pe=B("bloom-entry-"),Qo="data-bloom-host-tip",Qp=4,Zi="--bloom-entry-x",Xi=1,xc=4,Ec=8,zp=150,Ae=b({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:_t.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:_t.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:_t.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:e=>(e.append(F("Reset position",()=>{Ae.store.entryPosition=Xi})),()=>e.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:e=>(e.append(...Cc().map(t=>s("div",{class:pe("menu-pick")},L(t.icon),s("span",{class:"bloom-truncate",text:t.name}),rt(Mc(t),o=>{Ae.store.menuPicks={...Ae.store.menuPicks,[t.name]:o}},`List ${t.name} in the menu`)))),()=>e.replaceChildren())},entryPosition:{type:"custom",default:Xi},menuPicks:{type:"custom",default:{}}}),Et=new Map,it=null,zo,Cc=()=>[...ee.values()].filter(e=>!e.hidden).toSorted((e,t)=>e.name.localeCompare(t.name)),Mc=e=>Ae.store.menuPicks[e.name]??Vi(e),qc=!1,$i=[];function jp(e,t,o){let n=e.currentTarget,r=t.clientWidth-n.offsetWidth;if(e.button!==0||r<=0||!t.classList.contains(pe("hover")))return;let i=Ae.store.entryPosition,a=i,u=!1,l=new AbortController;n.setPointerCapture(e.pointerId),n.addEventListener("pointermove",m=>{!u&&Math.abs(m.clientX-e.clientX)<Qp||(u=!0,o(),a=de(i+(m.clientX-e.clientX)/r,0,Xi),t.style.setProperty(Zi,String(a)))},{signal:l.signal});let d=()=>{l.abort(),u&&(Ae.store.entryPosition=a,t.style.removeProperty(Zi))};n.addEventListener("pointerup",d,{signal:l.signal}),n.addEventListener("lostpointercapture",d,{signal:l.signal})}function Wp(e){let t=!1,o=s("button",{class:pe("button"),attrs:{type:"button","aria-label":"Bloom++ settings",...e==="rail"?{[N]:"Bloom++",[Be]:"right"}:{}},on:{click:r=>{r.preventDefault(),r.stopPropagation(),t||cr(),t=!1},pointerdown:r=>{t=!1,e!=="rail"&&jp(r,n,()=>{t=!0})}}},L("bloom"),e!=="rail"&&s("span",{class:pe("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${pe("wrap")} ${pe(e)}`,attrs:{"data-bloom":"entry"}},o);return n}function jo(){clearTimeout(zo),it?.remove(),it=null}function Lc(){clearTimeout(zo),zo=setTimeout(jo,zp)}var kc=e=>e.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function Vp(e,t){if(clearTimeout(zo),it?.isConnected||!Ae.store.showBloomMenu)return;let o=(l,d,m)=>s("div",{class:pe("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:f=>{f.button===0&&(f.preventDefault(),f.stopPropagation(),jo(),kc(t),m())}}},L(d),s("span",{class:"bloom-truncate",text:l})),n=Cc().filter(Mc);it=s("div",{class:`bloom-root ${pe("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(zo),pointerleave:Lc}},o("Plugins","bloom",()=>oo("plugins")),o("Themes","spark",()=>oo("themes")),o("Quick CSS","edit",()=>oo("css")),n.length>0&&s("div",{class:pe("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>oo("plugins",l.name)))),ye(it);let r=t.getBoundingClientRect(),{width:i,height:a}=it.getBoundingClientRect(),u=r.right+xc;it.style.left=`${u+i>innerWidth?r.left-i-xc:u}px`,it.style.top=`${de(e.getBoundingClientRect().top,Ec,innerHeight-a-Ec)}px`}function Jp(e){let t=s("div",{class:`bloom-root ${pe("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),jo(),kc(e),cr()},pointerenter:()=>Vp(t,e),pointerleave:Lc}},L("bloom"),s("span",{text:"Bloom++"}),Ae.store.showBloomMenu&&s("span",{class:pe("menu-chevron")},L("chevron"))),o=e.querySelector('[role="menuitem"]');o?.parentElement?o.before(t):e.prepend(t)}function $p(e){let t=e.getAttribute("aria-label")??"";return/设置/.test(t)?"\u8BBE\u7F6E":"Settings"}function Zp(){let e=new Set;for(let t of document.querySelectorAll(`${c.rail} ${c.menuButton}, ${c.oldRail} ${c.menuButton}`)){let o=t.getAttribute("aria-label")??"";!(t.hasAttribute("data-bloom-profile")||/open profile menu/i.test(o)||/设置/.test(o))||(t.innerText??"").trim()||(t.setAttribute(N,$p(t)),t.setAttribute(Be,"right"),t.setAttribute(Qo,"profile"),e.add(t))}for(let t of document.querySelectorAll(`[${Qo}="profile"]`))e.has(t)||(t.removeAttribute(N),t.removeAttribute(Be),t.removeAttribute(Qo))}function Xp(){for(let e of document.querySelectorAll(`[${Qo}]`))e.removeAttribute(N),e.removeAttribute(Be),e.removeAttribute(Qo)}function Tc(){jo();for(let e of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))e.remove();Et.clear(),Xp()}function _p(){for(let e of document.querySelectorAll('[data-bloom="menu-entry"]'))e.remove()}function Ic(){Zp();let{showSidebarEntry:e,showSidebarEntryOnHover:t,showAccountMenuEntry:o}=Ae.store,n=e||t?Vl():[],r=new Set(n.map(a=>a.anchor));for(let[a,u]of Et)a.isConnected&&r.has(a)||(u.remove(),Et.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...Et.values()].includes(a)||a.remove();for(let a of n){let u=Et.get(a.anchor);if(u?.isConnected||!Ge(a.anchor))continue;let l=u??Wp(a.kind);Et.set(a.anchor,l),a.insert(l)}for(let a of Et.values())a.classList.toggle(pe("hover"),!e);if(!o){_p();return}let i=rr();i&&!i.querySelector('[data-bloom="menu-entry"]')&&Jp(i),i||jo()}function eg(e){ar.some(Yi)||(Ae.store[Gi(e??"")?e:"showSidebarEntry"]=!0),Ic()}var Bc=g({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:Ae,styles:()=>`${Sc}.${pe("hover")}{${Zi}:${Ae.store.entryPosition}}`,start(){ac(),Tc(),$i=[C(Ic),Ql(),Pe()],!qc&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",cr),qc=!0)},stop(){for(let e of $i)e();$i=[],Tc(),to()},onSettingsChange:eg});var tg=80,og=420;function _i(e,t,o){return(e.x-o.x)*(t.y-o.y)-(t.x-o.x)*(e.y-o.y)}function ng(e,t,o,n){let r=_i(e,t,o),i=_i(e,o,n),a=_i(e,n,t);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function rg(e,t){let o=(t.left+t.right)/2-(e.left+e.right)/2,n=(t.top+t.bottom)/2-(e.top+e.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?t.right:t.left;return[{x:i,y:t.top},{x:i,y:t.bottom}]}let r=n<0?t.bottom:t.top;return[{x:t.left,y:r},{x:t.right,y:r}]}function Oc(e,t){let o=de(e.x,t.left,t.right),n=de(e.y,t.top,t.bottom);return Math.hypot(e.x-o,e.y-n)}function ur(e){let t=e.closeDelay??tg,o=e.towardDelay??og,n=0,r=!1,i=null,a=null,u=()=>{document.removeEventListener("pointermove",y,!0)},l=()=>{n&&window.clearTimeout(n),n=0,u(),i=null,a=null},d=()=>{l(),r&&(r=!1,e.setHeld(!1))},m=()=>{r||(r=!0,e.setHeld(!0))},f=A=>{n&&window.clearTimeout(n),n=window.setTimeout(d,A)},E=A=>{let D=e.panel(),Te=e.trigger();if(!D||!i)return!1;let I=D.getBoundingClientRect();if(I.width<=0&&I.height<=0)return!1;let ne=Te?.getBoundingClientRect(),[Z,si]=ne&&(ne.width||ne.height)?rg(ne,I):[{x:I.left,y:I.top},{x:I.right,y:I.bottom}];return ng(A,i,Z,si)?!0:a!=null&&Oc(A,I)<Oc(a,I)-.25},y=A=>{let D={x:A.clientX,y:A.clientY};if(e.over(A.target)){l();return}E(D)?f(o):d(),a=D};return{enter(){l()},leave(A){if(e.over(A.relatedTarget)){l();return}i={x:A.clientX,y:A.clientY},a=i,m(),document.addEventListener("pointermove",y,!0),f(t)},dispose(){l(),r=!1}}}var Pc=`/*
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
`;var k=B("bloom-nav-"),fr=80,ag=1200,sg=2,Rc=3e4,lg=200,cg=.9,ug=.28,dg=24,no=8,mg=80,ea=80,Yc=`${c.rightPanel}, ${c.summaryPanel}`,fg={user:"\u2753",assistant:"\u{1F916}"},pg=["wheel","touchmove","pointerdown"],yr=b({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),w=null,U=[],we=-1,qt=-1,ro=null,Tt="",oa=0,na=[],$o=null,dr=null,mr=new Set,Qe,Wo,ze,Vo="",Ee=[],Zo=null,pr=new Set,gr=new Map,at=!1,gg=e=>yr.store.showAssistant||e.role==="user",bg=e=>e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||e.messageIds[0]||e.role;function hg(e){return{role:e.role,summary:Wt(e),ids:e.messageIds,turn:e,streaming:e.streaming}}function Kc(e,t){let o=e.entries.at(-1);if(o?.role==="assistant"&&t.role==="assistant"){e.entries[e.entries.length-1]={...t,ids:[...new Set([...o.ids,...t.ids])]};return}e.entries.push(t)}function yg(){let e=[];for(let t of tt()){let o=hg(t),n=bg(t),r=e.at(-1),i=!t.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Kc(r,o):e.push({key:n,entries:[o]})}return e}function vg(){let e=[];for(let t of xe(Li()||v())?.chain??[]){let o={role:t.role,summary:Vn(t),ids:[t.id],turn:null,streaming:!1},n=e.at(-1);t.role==="assistant"&&n?Kc(n,o):e.push({key:t.id,entries:[o]})}return e}var io=e=>e.entries.flatMap(t=>t.ids);function br(e,t){let o=new Set(io(e));return io(t).some(n=>o.has(n))}var je=e=>p(e.entries.find(t=>t.role==="user")?.summary??""),ta=(e,t)=>e.filter(o=>je(o)===t).length,ra=e=>({...e,turn:null,streaming:!1});function Ag(e,t){let o=new Set(t.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return e.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return ra(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?ra(r):r})}))}function Dc(e,t){let o=t.entries.map((n,r)=>{let i=e.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of e.entries.slice(o.length))o.push(ra(n));return{key:e.key,entries:o}}function Qc(){let e=Ro();if(!e)return!1;let t=e.clientHeight-e.scrollHeight;return e.scrollTop-t<=Math.abs(e.scrollTop)}function wg(e,t){let o=Ag(e,t).filter(l=>t.some(d=>d.key===l.key)||!t.some(d=>br(d,l)));if(!t.length)return o;if(!o.length)return t;let n=t.findIndex(l=>o.some(d=>d.key===l.key));if(n<0)return Qc()?t.concat(o):o.concat(t);let r=t[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(t.slice(0,n),o.slice(i)),u=a.findIndex(l=>l.key===r);for(let l=n;l<t.length;l++){let d=t[l];if(!d)continue;let m=a.findIndex(f=>f.key===d.key);if(m>=0){let f=a[m];f&&(a[m]=Dc(f,d)),u=m}else{let f=je(d),E=f?a.findIndex((A,D)=>D>u&&!hr(A)&&je(A)===f):-1,[y]=E>=0?a.splice(E,1):[];a.splice(u+1,0,y?{...Dc(y,d),key:d.key}:d),u++}}return a}function Sg(e,t){let o=0,n=0,r=0;for(let i=1-e.length;i<t.length;i++){let a=0,u=0;for(let d=0;d<e.length;d++){let m=t[d+i],f=e[d];!m||!f||(br(f,m)?(a+=3,u++):je(f)&&je(f)===je(m)&&a++)}let l=Qc()?i<r:i>r;(a>o||a===o&&u>n||a===o&&u===n&&l)&&(o=a,n=u,r=i)}return{score:o,offset:r}}function xg(e,t){let o=e.entries.map((n,r)=>{let i=t.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of t.entries.slice(o.length))o.push({...n,turn:null});return{key:e.key,entries:o}}function aa(e){return e.map(t=>({key:t.key,entries:t.entries.map(o=>({...o}))}))}function Eg(e,t,o=!0){if(!t.length)return e;if(!e.length)return t;let{score:n,offset:r}=Sg(e,t),i=aa(e);if(n>0)for(let l=0;l<i.length;l++){let d=t[l+r],m=i[l];if(!d||!m)continue;let f=je(m),E=!!f&&f===je(d)&&ta(e,f)===1&&ta(t,f)===1;(br(m,d)||E)&&(i[l]=xg(m,d))}let a=[],u=[];for(let l=0;l<t.length;l++){let d=t[l];if(!d)continue;let m=je(d);!m||ta(i,m)>0||i.some(f=>br(f,d))||o&&(n>0&&l<r?a.push(d):u.push(d))}return a.concat(i,u)}var hr=e=>e.entries.some(t=>t.turn?.el.isConnected);function qg(e,t,o){let n=e.findIndex(i=>io(i).includes(t));if(n>=0)return n+1;let r=e.find(hr);return o&&r&&io(r).includes(o)?0:e.length}function Tg(e){if(Zo){let{parent:t,user:o}=Zo;for(let n of e.slice(qg(e,t,o))){let r=io(n);if(!hr(n)&&!(o&&r.includes(o)))for(let i of r)pr.add(i)}}return e.filter(t=>hr(t)||!io(t).some(o=>pr.has(o)))}function zc(){Ee=[],Zo=null,pr.clear()}function Hc(e){return e.reduce((t,o)=>t+o.entries.length,0)}function Nc(e,t){if(!e||!t.length)return;let o=gr.get(e);(!o||Hc(t)>=Hc(o))&&gr.set(e,aa(t))}function Cg(){let e=Li();if(e!==Vo){Vo&&Ee.length&&Nc(Vo,Ee),Vo=e;let n=e?gr.get(e):void 0;n?.length?(Ee=aa(n),Zo=null,pr.clear(),at=!0):(zc(),at=!1)}let t=yg(),o=vg();return!t.length&&!o.length&&!Cl()?(Ee=[],[]):(at&&e&&!Si(e)&&(at=!1),Ee=Tg(Eg(wg(Ee,t),o,!at)),e&&Ee.length&&Nc(e,Ee),!at&&e&&Ee.length&&Si(e)&&(at=!0),Ee.flatMap(n=>n.entries).filter(gg).filter(n=>n.ids.length||n.summary||n.streaming))}function Mg(e){for(let o of e)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!z().generating||e.some(o=>o.streaming))return;let t=e.at(-1);t&&(t.role==="assistant"||!yr.store.showAssistant?t.streaming=!0:e.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function jc(){let e=Cg();return Mg(e),e}function Wc(e){let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,n=Math.min(t.bottom,o&&o>t.top?o:t.bottom);return{top:t.top,bottom:n}}function Vc(e){return((e.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?e:e.querySelector(".whitespace-pre-wrap")??e.querySelector(".markdown, .prose, [data-markdown-text-style]"))??e).getBoundingClientRect().top}function Uc(e){let t=U[e]?.turn?.el;return t?.isConnected?t:null}function Lg(e){if(!U.length)return null;let t=e.scrollHeight-e.clientHeight,o=ki(e),n=Math.min(e.scrollTop,0),r=o?-n:t-e.scrollTop,i=o?t+n:e.scrollTop,a=t<=no||r<=no,u=t>no&&i<=no,{top:l,bottom:d}=Wc(e),m=Uc(0),f=m?Vc(m):Number.NaN,E=!!m&&f>=l-no&&f<=l+48,y=Uc(U.length-1),A=y?.getBoundingClientRect().bottom??Number.NaN,D=!!y&&A<=d+no&&A>=d-mg;return a||D?"bottom":u||E?"top":null}function kg(e){let{top:t,bottom:o}=Wc(e),n=t+Math.max(o-t,0)*ug,r=[],i=-1;if(U.forEach((u,l)=>{let d=u.turn?.el;if(!d?.isConnected){r.push(Number.NaN);return}let m=Vc(d);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(U.findIndex(u=>u.turn),0);let a=r[we];return Number.isFinite(a)?i===we?we:i>we?i:a<=n+dg?we:i:i}function Ig(e){let t=Lg(e);return t==="bottom"?U.length-1:t==="top"?0:kg(e)}function Fc(e){yr.store.jumpEffect==="border"&&(e.classList.add(k("flash")),setTimeout(()=>e.classList.remove(k("flash")),ag))}function vr(e){let t=U[e],o=Ro();if(!t||!o)return;if(!t.turn&&!t.ids.length){qt=e,Jo(),o.scrollTo({top:ki(o)?0:o.scrollHeight});return}qt=e,ro=e?null:{chat:v(),first:t.ids[0],until:Date.now()+Rc},Jo();let n=t.turn?.el;if(n?.isConnected){let d=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:d<o.clientHeight*sg?"smooth":"auto"}),Fc(n);return}let r=U.findIndex(d=>d.turn),i=r>=0&&e<r?-1:1,a=++oa,u=Date.now()+Rc,l=()=>{let d=Ro();if(a!==oa||Date.now()>u||!d)return;U=jc();let m=U.find(E=>E.ids.some(y=>t.ids.includes(y)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Fc(m),qt=U.findIndex(E=>E.turn?.el===m),Jo();return}let f=d.scrollTop;d.scrollBy({top:i*d.clientHeight*cg,behavior:"instant"}),d.scrollTop===f?setTimeout(l,lg):requestAnimationFrame(l)};l()}function Bg(e,t){return s("button",{class:k("row"),attrs:{type:"button","data-index":String(t),"data-message-id":e.ids[0]??""},on:{click:()=>vr(t)}},s("span",{text:fg[e.role]}),s("span",{class:"bloom-truncate",text:Ce(e.summary||"\u2026",fr)}))}function Og(e){let t=1/0;for(let o of document.querySelectorAll(Yc)){if(!bt(o))continue;let n=o.getBoundingClientRect();n.width<ea||n.height<ea||n.left<e.left+ea||n.left<t&&(t=n.left)}return Number.isFinite(t)?t:null}function Gc(e){if(!w)return;let t=e.getBoundingClientRect(),o=te()?.getBoundingClientRect().top,r=Math.min(t.bottom,o&&o>t.top?o:t.bottom)-t.top,i=Math.min(t.right,Og(t)??1/0);w.style.right=`${document.documentElement.clientWidth-i}px`,w.style.top=`${t.top}px`,w.style.height=r>1?`${r}px`:""}function Pg(){let e=Ro();if(U=jc(),!U.length||!e){ze?.dispose(),ze=void 0,w?.remove(),w=null,Tt="";return}if($o!==e){Wo?.abort(),Wo=new AbortController,e.addEventListener("scroll",Xe(Jo),{passive:!0,signal:Wo.signal});for(let n of pg)e.addEventListener(n,$c,{passive:!0,signal:Wo.signal});$o=e,Qe?.disconnect(),Qe=new ResizeObserver(()=>{e.isConnected&&Gc(e)}),Qe.observe(e),dr=null,mr=new Set}let t=te();if(t&&t!==dr&&Qe&&(Qe.observe(t),dr=t),Qe)for(let n of document.querySelectorAll(Yc))mr.has(n)||(Qe.observe(n),mr.add(n));Ng(),Gc(e);let o=JSON.stringify(U.map(n=>[n.role,n.ids]));o!==Tt?(Tt=o,qt=-1,Dg(),ro&&Date.now()<ro.until&&ro.chat===v()&&U[0]?.ids[0]!==ro.first&&vr(0)):Rg(),Jo()}function Jo(){if(!w||!$o)return;we=qt>=0?qt:Ig($o),w.querySelectorAll(`.${k("tick")}`).forEach((t,o)=>t.classList.toggle(k("tick-current"),o===we)),w.querySelectorAll(`.${k("row")}`).forEach(t=>t.setAttribute("aria-current",String(Number(t.dataset.index)===we)));let e=w.querySelector(`.${k("toc-head")}`);e&&(e.textContent=`${we+1} / ${U.length}`)}function Rg(){w?.querySelectorAll(`.${k("tick")}`).forEach((e,t)=>{let o=U[t],n=Ce(o.summary,fr);e.title!==n&&(e.title=n),e.classList.toggle(k("tick-streaming"),o.streaming)}),w?.querySelectorAll(`.${k("row")}`).forEach(e=>{let t=e.lastElementChild,o=Ce(U[Number(e.dataset.index)].summary||"\u2026",fr);t&&t.textContent!==o&&(t.textContent=o)})}function Dg(){w?.querySelector(`.${k("rail")}`)?.replaceChildren(...U.map((t,o)=>s("button",{class:Mn(k("tick"),k(`tick-${t.role}`),t.streaming&&k("tick-streaming"),o===we&&k("tick-current")),title:Ce(t.summary,fr),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":t.ids[0]??""},on:{click:()=>vr(o)}}))),w?.querySelector(`.${k("toc-list")}`)?.replaceChildren(...U.map(Bg))}var Re=Xe(Pg);function ia(e){if(e===w)return;let t=e.__bloomNavStop;if(t&&t!==sa)try{t()}catch{}e.isConnected&&e!==w&&e.remove()}function Jc(){let e=[...document.querySelectorAll('[data-bloom="navigator"]')];if(w&&!w.isConnected&&(w=null),w&&e.includes(w)){for(let t of e)ia(t);return}w=e[0]??null;for(let t of e.slice(1))ia(t)}function Hg(){ze?.dispose(),ze=ur({over:e=>e instanceof Node&&!!w?.contains(e),trigger:()=>w?.querySelector(`.${k("rail")}`),panel:()=>w?.querySelector(`.${k("toc")}`),setHeld:e=>w?.classList.toggle(k("open"),e)})}function Ng(){Jc(),w&&!w.querySelector(`.${k("rail")}`)&&(w.remove(),w=null,Tt=""),w||(w=s("div",{class:`bloom-root ${k("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>ze?.enter(),pointerleave:e=>ze?.leave(e)}},s("div",{class:k("rail")}),s("div",{class:k("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:k("toc")},s("div",{class:k("toc-head")}),s("div",{class:k("toc-list")}))),Tt=""),ze||Hg(),w.isConnected||document.body.append(w),w.querySelector(`.${k("tick")}`)||(Tt=""),w.__bloomNavStop=sa}function $c(){qt=-1,ro=null,oa++}function sa(){for(let e of na)e();na=[],Wo?.abort(),Qe?.disconnect(),Qe=void 0,$o=null,dr=null,mr=new Set,removeEventListener("keydown",Zc,!0),removeEventListener("resize",Re),ze?.dispose(),ze=void 0,w&&delete w.__bloomNavStop,w?.remove(),w=null,Tt="",zc(),gr.clear(),Vo="",at=!1;for(let e of document.querySelectorAll('[data-bloom="navigator"]'))ia(e)}var Ug=e=>!!e&&(e.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!e.closest("[contenteditable='true']"));function Zc(e){if(!w||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||Ug(document.activeElement)||_("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:we-1,ArrowDown:we+1,Home:0,End:U.length-1}[e.key];if(o==null){$c();return}o<0||o>=U.length||(e.preventDefault(),e.stopPropagation(),vr(o))}var Xc=g({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:yr,styles:Pc,start(){Jc(),na=[C(e=>Q(e)&&Re()),he(Re),X.on("conversation",Re),X.on("generate-start",({parentId:e,userId:t})=>{e&&(Zo={parent:e,user:t},Re())}),T.on("rise",Re),T.on("fall",Re)],addEventListener("keydown",Zc,!0),addEventListener("resize",Re,{passive:!0}),Re()},stop:sa,onSettingsChange:Re});var _c=`/*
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
`;var le=B("bloom-quotes-"),ba="BloomBetterQuotes",Gg=40,nu=8,Yg=1800,da=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,eu=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,Ct=b({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),la,ca,ao,ua=!1,ma=0,Ar=null,wr=null,We=null;function ha(){return location.pathname.match(/\/c\/(?!local-)([\w-]+)/)?.[1]??(new URLSearchParams(location.search).get("temporary-chat")==="true"?"temporary":"draft")}function xr(){try{let e=JSON.parse(sessionStorage.getItem(ba)??"[]");return Array.isArray(e)?e.filter(t=>!!t&&typeof t=="object"&&typeof t.id=="string"&&typeof t.text=="string"&&!!t.text):[]}catch{return[]}}function ya(e){try{sessionStorage.setItem(ba,JSON.stringify(e.slice(-Gg)))}catch{}}function Xo(e){return xr().find(t=>t.id===e)?.text??""}function Kg(e,t){let o=xr().filter(n=>n.id!==e);o.push({id:e,text:t}),ya(o)}function fa(e=ha()){ya(xr().filter(t=>t.id!==e)),Sr()}function Qg(e){let t=Xo("draft");if(!t||Xo(e))return;let o=xr().filter(n=>n.id!=="draft");o.push({id:e,text:t}),ya(o)}function pa(e){return`${e.getAttribute("aria-label")??""} ${e.getAttribute("title")??""}`}function zg(e){let t=pa(e);return eu.test(t)&&!/quote|引用/.test(t)?!1:/quote|引用/.test(t)&&da.test(t)?!0:da.test(t)&&!eu.test(t)}function ru(e){let t=e.cloneNode(!0),o=[...t.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of t.querySelectorAll("*"))!r.children.length&&n.has(p(r.textContent??""))&&r.remove();return p(t.textContent??"")}function jg(e){let t=te(),o=e.parentElement,n=0;for(;o&&o!==t&&n<5;){if(n++,o.matches(c.composerInput)||o.querySelector(c.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=ru(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function Er(){let e=te();if(!e)return null;for(let t of e.querySelectorAll("button, [role='button']")){if(t.closest("[data-bloom]")||!zg(t))continue;let o=jg(t),n=o?ru(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:t}}return null}function Wg(e){let t=e.closest(c.searchUnit)??e.closest(c.oldMessage);return t&&(jt(t)??t.getAttribute("data-message-author-role"))==="user"?t:null}function va(e){return p(e).slice(0,48)}function Vg(e,t){let o=va(e);if(o.length<nu)return null;let n=null;for(let r of Do()){if(t&&(r===t||t.contains(r)||r.contains(t)))continue;let i=p(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function Jg(e,t){let o=va(t),n=e;for(let r of e.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&p(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${le("hit")}`)?.classList.remove(le("hit")),n.classList.add(le("hit")),window.clearTimeout(ma),ma=window.setTimeout(()=>n.classList.remove(le("hit")),Yg)}function tu(e){let t=e.closest(c.timelineScroll)??document.scrollingElement;if(!(t instanceof HTMLElement)&&t!==document.scrollingElement)return;let o=e.getBoundingClientRect();if(o.height<1||!t)return;let n=t.getBoundingClientRect(),r=te()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||t.scrollTo({top:t.scrollTop+a,behavior:"smooth"})}function Aa(){if(!We||!Ar?.isConnected)return;let e=Ar.getBoundingClientRect();e.width<1||(We.style.top=`${Math.max(8,e.top+8)}px`,We.style.left=`${Math.max(8,e.right-We.offsetWidth-8)}px`)}function $g(e,t,o){Ar=e,wr=t,We??=s("button",{class:`bloom-root ${le("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),We.isConnected||document.body.append(We),Jg(e,o),Aa()}function ou(){We?.remove(),We=null,Ar=null,wr=null,document.querySelector(`.${le("hit")}`)?.classList.remove(le("hit"))}function iu(){return document.querySelector('[data-bloom="quote-chip"]')}function Sr(){iu()?.remove()}function Zg(e){let o=te()?.getBoundingClientRect();!o||o.width<8||(e.style.width=`${Math.max(120,o.width-24)}px`,e.style.left=`${o.left+12}px`,e.style.top=`${Math.max(8,o.top-e.offsetHeight-8)}px`)}function Xg(e){let t=iu();t||(t=s("div",{class:`bloom-root ${le("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:le("text")}),s("button",{class:le("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(t));let o=t.querySelector(`.${le("text")}`),n=p(e);o&&o.textContent!==n&&(o.textContent=n),t.dataset.text=e,Zg(t)}function ga(){if(!ua){ua=!0;try{let e=ha(),t=Er();Ct.store.persistAcrossChats&&t&&Xo(e)!==t.text&&Kg(e,t.text);let o=Ct.store.persistAcrossChats?Xo(e):"";!o||t&&p(t.text)===p(o)?Sr():Xg(o),Aa()}finally{ua=!1}}}function _g(e){let t=e.closest('[data-bloom="quote-chip"]');if(t instanceof HTMLElement&&!e.closest(`.${le("x")}`)){let i=t.dataset.text??t.querySelector(`.${le("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:t}:null}let o=e.closest("blockquote");if(o instanceof HTMLElement&&!e.closest("a, button")){let i=Wg(o),a=p(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=te();if(!n||!n.contains(e)||vt(e)||e.closest("button, [role='button']"))return null;let r=Er();return!r||!r.row.contains(e)?null:{text:r.text,skip:null,origin:r.row}}function eb(e){let{target:t}=e;if(!(t instanceof Element))return;if(t.closest('[data-bloom="quote-back"]')){e.preventDefault(),e.stopPropagation(),wr?.isConnected&&tu(wr);return}if(t.closest(`.${le("x")}`)){e.preventDefault(),e.stopPropagation(),fa();return}let o=Er();if(o&&(t===o.dismiss||o.dismiss.contains(t))){fa();return}if(tb(t)&&au(),!Ct.store.jumpToPassage)return;let n=_g(t);if(!n)return;let r=Vg(n.text,n.skip);r&&(e.preventDefault(),e.stopPropagation(),$g(r,n.origin,n.text),tu(r))}function tb(e){let t=e.closest("button, [role='button']");return!(t instanceof HTMLElement)||t.closest("[data-bloom]")||!te()?.contains(t)?!1:/send|submit|发送|提交/i.test(pa(t))&&!da.test(pa(t))}function ob(e){return!(e instanceof KeyboardEvent)||e.key!=="Enter"||e.shiftKey||e.isComposing?!1:vt(e.target)}function au(){if(!Ct.store.persistAcrossChats)return;let e=ha(),t=Xo(e);if(t){if(!Er()){let o=O(),n=va(t);n.length>=nu&&!p(o).includes(n)&&fe(`> ${t}

${o}`.trim())}fa(e)}}function nb(e){ob(e)&&au()}function rb(e){!e.prevId&&e.id&&Qg(e.id),ga()}var su=g({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:Ct,styles:_c,onSettingsChange(e){e==="jumpToPassage"&&!Ct.store.jumpToPassage&&ou(),e==="persistAcrossChats"&&!Ct.store.persistAcrossChats&&(sessionStorage.removeItem(ba),Sr()),ga()},start(){ao=new AbortController,document.addEventListener("pointerdown",eb,{capture:!0,signal:ao.signal}),document.addEventListener("keydown",nb,{capture:!0,signal:ao.signal}),addEventListener("scroll",Aa,{capture:!0,passive:!0,signal:ao.signal}),ca=he(rb),la=C(e=>Q(e)&&ga())},stop(){ao?.abort(),ao=void 0,ca?.(),ca=void 0,la?.(),la=void 0,window.clearTimeout(ma),ou(),Sr()}});var cu=[{label:"Emoji",value:"original"},{label:"Badge",value:"badge"},{label:"Dot",value:"dot"},{label:"Tint",value:"hole"},{label:"Fill",value:"bg"}],Cr={rotate:"#3B82F6",done:"#22C55E",ready:"#F59E0B",error:"#EF4444"},ib={rotate:"\u{1F504}",done:"\u2714\uFE0F",ready:"\u{1F44D}",error:"\u{1F6AB}"},ab="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001zm-8.381 11.558a4.199 4.199 0 01-2.675-.954c.034-.018.093-.05.132-.074l4.44-2.53a.71.71 0 00.364-.623v-6.176l1.877 1.069c.02.01.033.029.036.05v5.115c-.003 2.274-1.87 4.118-4.174 4.123zM4.192 17.78a4.059 4.059 0 01-.498-2.763c.032.02.09.055.131.078l4.44 2.53c.225.13.504.13.73 0l5.42-3.088v2.138a.068.068 0 01-.027.057L9.9 19.288c-1.999 1.136-4.552.46-5.707-1.51h-.001zM3.023 8.216A4.15 4.15 0 015.198 6.41l-.002.151v5.06a.711.711 0 00.364.624l5.42 3.087-1.876 1.07a.067.067 0 01-.063.005l-4.489-2.559c-1.995-1.14-2.679-3.658-1.53-5.63h.001zm15.417 3.54l-5.42-3.088L14.896 7.6a.067.067 0 01.063-.006l4.489 2.557c1.998 1.14 2.683 3.662 1.529 5.633a4.163 4.163 0 01-2.174 1.807V12.38a.71.71 0 00-.363-.623zm1.867-2.773a6.04 6.04 0 00-.132-.078l-4.44-2.53a.731.731 0 00-.729 0l-5.42 3.088V7.325a.068.068 0 01.027-.057L14.1 4.713c2-1.137 4.555-.46 5.707 1.513.487.833.664 1.809.499 2.757h.001zm-11.741 3.81l-1.877-1.068a.065.065 0 01-.036-.051V6.559c.001-2.277 1.873-4.122 4.181-4.12.976 0 1.92.338 2.671.954-.034.018-.092.05-.131.073l-4.44 2.53a.71.71 0 00-.365.623l-.003 6.173v.002zm1.02-2.168L12 9.25l2.414 1.375v2.75L12 14.75l-2.415-1.375v-2.75z",wa=32,Mr=64,Sa="#FCFCFC",xa="#111111",sb=14,Lr=51.5,lb=12.5,cb=9.75,lu=52,ub=10.5,db=7.75,mb={rotate:e=>e.arc(Lr,Lr,6,-Math.PI/2,Math.PI*.7),done:e=>{e.moveTo(46.5,51.75),e.lineTo(50,55.25),e.lineTo(56.75,47.5)},ready:e=>{e.moveTo(51.5,56.5),e.lineTo(51.5,46.5),e.moveTo(46.5,51.25),e.lineTo(51.5,46.25),e.lineTo(56.5,51.25)},error:e=>{e.moveTo(47.25,47.25),e.lineTo(55.75,55.75),e.moveTo(55.75,47.25),e.lineTo(47.25,55.75)}};function qr(e){let t=document.createElement("canvas");t.width=t.height=wa;let o=t.getContext("2d");return o?(o.scale(wa/Mr,wa/Mr),e(o),t.toDataURL("image/png")):""}function Tr(e,t,o){e.save(),e.translate(8,8),e.scale(2,2);let n=new Path2D(ab);o&&(e.strokeStyle=xa,e.lineWidth=1.35,e.lineJoin="round",e.stroke(n)),e.fillStyle=t,e.fill(n,"evenodd"),e.restore()}function kr(e,t,o,n){e.beginPath(),e.arc(t,t,o,0,Math.PI*2),e.fillStyle=n,e.fill()}function fb(e,t){kr(e,Lr,lb,xa),kr(e,Lr,cb,Cr[t]),e.strokeStyle="#fff",e.lineWidth=2.2,e.lineCap="round",e.lineJoin="round",e.beginPath(),mb[t](e),e.stroke()}function pb(e,t){e.beginPath(),e.roundRect(0,0,Mr,Mr,sb),e.fillStyle=t,e.fill()}var gb=e=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${e}</text></svg>`)}`;function uu(e,t){switch(e){case"original":return gb(ib[t]);case"hole":return qr(o=>Tr(o,Cr[t],!0));case"bg":return qr(o=>{pb(o,Cr[t]),Tr(o,Sa,!1)});case"dot":return qr(o=>{Tr(o,Sa,!0),kr(o,lu,ub,xa),kr(o,lu,db,Cr[t])});case"badge":return qr(o=>{Tr(o,Sa,!0),fb(o,t)})}}var en="bloom-chat-state-favicon",tn="data-bloom-rel",Ta="data-bloom-media",du="bloom-parked-icon",bb="/favicon.ico",fu=b({style:{type:"select",description:"How the tab icon shows the chat state.",options:cu,default:"bg"}}),st=null,pu="",Ir=null,gu="",mu=new Map,Ca,Ea=[],bu=()=>[...document.head.querySelectorAll(`link[rel~="icon"], link[${tn}]`)];function Ma(){for(let e of bu())e.id!==en&&(e.hasAttribute(tn)||(gu||=e.href,e.setAttribute(tn,e.rel),e.setAttribute(Ta,e.getAttribute("media")??"")),e.rel!==du&&(e.rel=du),e.media!=="not all"&&(e.media="not all"))}function hb(){for(let e of bu()){let t=e.getAttribute(tn);if(t==null)continue;e.rel=t;let o=e.getAttribute(Ta);o?e.media=o:e.removeAttribute("media"),e.removeAttribute(tn),e.removeAttribute(Ta)}}function hu(){let e=document.getElementById(en);return e||(e=document.createElement("link"),e.id=en,e.rel="icon"),document.head.lastElementChild!==e&&document.head.append(e),e}function yb(e){if(e==="wait")return gu||bb;let t=fu.store.style,o=`${t}:${e}`,n=mu.get(o);return n||mu.set(o,n=uu(t,e)),n}function qa(e){if(e)return"rotate";let t=O();return st&&t&&t!==pu&&(st=null),st==="error"?"error":st==="done"?"done":t?"ready":"wait"}function _o(e,t=!1){if(e===Ir&&!t)return;Ir=e;let o=hu(),n=yb(e);o.type=n.startsWith("data:image/png")?"image/png":"",o.href!==n&&(o.href=n)}function vb(){Ca=new MutationObserver(()=>{Ma(),document.head.lastElementChild?.id!==en&&hu()}),Ca.observe(document.head,{childList:!0})}var yu=g({name:"ChatStateFavicons",description:"Show the chat state in the tab icon: generating, done, draft ready or error.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"favicon",enabledByDefault:!0,startAt:"HostReady",settings:fu,start(){Ma(),_o(qa(z().generating),!0),vb(),Ea=[T.on("rise",()=>{st=null,_o("rotate")}),T.on("fall",({outcome:e})=>{st=e==="done"||e==="error"?e:null,pu=O(),_o(qa(!1))}),T.on("context",({migrated:e})=>{e||(st=null)}),T.on("tick",({generating:e})=>{Ma(),_o(qa(e))})]},stop(){for(let e of Ea)e();Ea=[],Ca?.disconnect(),document.getElementById(en)?.remove(),hb(),Ir=null,st=null},onSettingsChange(){_o(Ir??"wait",!0)}});var lt="data-bloom-invite",Ab=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,vu=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',wb={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${c.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${lt}]`,`div:has(> [${lt}]:only-child)`]},Au=b({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),Br,La=!1;function Sb(e){if(Q(e))for(let t of document.querySelectorAll(`${vu}, [${lt}]`))!t.matches(vu)||!Ab.test(p(t.textContent??""))?t.removeAttribute(lt):t.hasAttribute(lt)||t.setAttribute(lt,"")}var wu=g({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:Au,styles:()=>Le(Object.entries(wb).flatMap(([e,t])=>Au.store[e]?t:[])),start(){La=!0,Ye().then(()=>{La&&!Br&&(Br=C(Sb))})},stop(){La=!1,Br?.(),Br=void 0;for(let e of document.querySelectorAll(`[${lt}]`))e.removeAttribute(lt)}});var xb=new Set(["chatgpt","new chat","\u65B0\u804A\u5929"]);function Eb(){let e=p(document.title.replace(/\s*[|–-]\s*ChatGPT$/i,""));return e&&!xb.has(e.toLowerCase())?e:null}function Mt(e){return e?xe(e)?.title??Xl(e)??(e===v()?Eb():null):null}var Ia="complete-toast",qb=1e3,Ba=b({keepUntilDismissed:{type:"boolean",description:"Don't auto-close the toast. Dismiss with \xD7, or by opening the chat.",default:!1},duration:{type:"slider",description:"Seconds before the toast closes. Ignored when Keep Until Dismissed is on.",min:0,max:20,default:6,unit:"s"}}),Oa=null,ka=[];function Tb(e){let t=Yo(e)[0];t?t.click():location.assign(`/c/${e}`)}function Cb(e){Oa=e,_n({key:Ia,title:Mt(e)??"ChatGPT",message:"Response ready",type:"success",onClick:()=>Tb(e),onClose:()=>{Oa=null},duration:Ba.store.keepUntilDismissed?0:Ba.store.duration*qb})}var Su=g({name:"CompleteToast",description:"Show a toast when a chat you left finishes answering. Click it to open that chat.",authors:["Bloom contributors"],tags:["chat"],icon:"check",enabledByDefault:!0,settings:Ba,start(){ka=[T.on("background",({conversationId:e})=>Cb(e)),he(({id:e})=>e===Oa&&nt(Ia))]},stop(){for(let e of ka)e();ka=[],nt(Ia)}});var so=`form:has(:is(${c.composerInput})), ${c.oldComposerForm}`,Or='[class*="ComposerLayoutBody"]',Ra='[class*="ComposerLayoutRoot"]',Mb='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',Lb=`:is(${so}) ${Or}, :is(${so}):not(:has(${Or})) ${Ra}, :is(${so}):not(:has(${Or})):not(:has(${Ra})) :is(${Mb})`,kb='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',Ib='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',Bb="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))";var Ob="composer-fill",xu=b({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function Pb(){let{opacity:e,blur:t}=xu.store;if(e>=100)return"";let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${Bb} ${e}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${t}px)!important;-webkit-backdrop-filter:blur(${t}px)!important`;return`:is(${kb}), :is(${so}){${o}}:is(${Ib}){display:none!important}${Lb}{${n}}:is(${so}):has(${Or}) ${Ra}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${so}) :is(${c.composerInput}){background-color:transparent!important}`}function Pa(){for(let e of document.querySelectorAll(`[data-bloom="${Ob}"]`))e.remove()}var Eu=g({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:xu,styles:Pb,start(){Pa()},stop(){Pa()},onSettingsChange(){Pa()}});var Rb=1200,Db=8e3,Hb=150,Nb=20,qu=6,Na="continue where you left",Ub=/message delivery timed out|please try again/i,Tu=/waiting for the complete answer/i,Cu=b({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:Na,placeholder:Na}}),Da=[],Rr=0,on=!1,nn=0,co="",Pr="",Ua=0,uo=!1,rn=!1,Dr=!0,lo="",Fa=0,Hr=!1,Fb=()=>Cu.store.prompt.trim()||Na;function Mu(){return(_(c.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function Lu(){let e=Mu();return!e||Tu.test(e)||!Ub.test(e)?"":e}function Gb(){let e=Mu();return e&&Tu.test(e)?e:""}function Yb(){let e=zt()?.querySelectorAll(c.turn),t=e?.[e.length-1];return`${t?.getAttribute("data-turn-key")??""}:${t?.textContent?.length??0}`}function ku(e,t,o){if(o===Rr){if(z().generating||O()!==e||t>=Nb){uo=!1,z().generating||(co="");return}Un(),setTimeout(()=>ku(e,t+1,o),Hb)}}function Kb(e){let t=Rr;if(z().generating||O()&&O()!==e){uo=!1,co="";return}fe(e),Hr=!0,ko(()=>{t===Rr&&ku(e,0,t)})}function Iu(e){return e===co||nn>=qu||z().generating||O()?!1:(co=e,nn+=1,uo=!0,Kb(Fb()),!0)}function Qb(){if(on||uo||rn)return;let e=Date.now(),t=Lu();if(t){if(lo="",t!==Pr){Pr=t,Ua=e;return}if(e-Ua<Rb)return;Iu(`${v()??""}:${t}`);return}if(Pr="",!Gb()){Dr=!0,lo="";return}if(!Dr||!z().generating||O())return;let n=`${v()??""}:${Yb()}`;if(n!==lo){lo=n,Fa=e;return}if(e-Fa<Db||nn>=qu)return;let r=Kt();r&&(rn=!0,r.click())}function Ha(){Rr+=1,on=!1,nn=0,co="",Pr="",Ua=0,uo=!1,rn=!1,Dr=!0,lo="",Fa=0,Hr=!1}var Bu=g({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:Cu,start(){Ha(),Da=[T.on("rise",()=>{on=!1,co="",uo=!1,Hr&&(Hr=!1,Dr=!1,lo="")}),T.on("fall",({outcome:e})=>{if(rn){rn=!1,e==="left"?on=!0:Iu(`${v()??""}:stall`);return}(e==="stopped"||e==="left")&&(on=!0),e==="done"&&!Lu()&&(nn=0)}),T.on("context",({migrated:e})=>{e||Ha()}),T.on("tick",Qb)]},stop(){for(let e of Da)e();Da=[],Ha()}});var Ve=B("bloom-csi-"),zb=256,jb=160,Nr=1,Ou=4,Wb=.1,Vb=.0015,Jb=250;function $b(e){return new Promise((t,o)=>{let n=new FileReader;n.onload=()=>t(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(e)})}function Zb(e){return new Promise((t,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=e})}function Xb(e,t){let o=Math.max(1/e.naturalWidth,1/e.naturalHeight)*t.zoom,n=1/(2*e.naturalWidth*o),r=1/(2*e.naturalHeight*o);return{zoom:t.zoom,x:de(t.x,n,1-n),y:de(t.y,r,1-r)}}function Pu(e,t,o){let n=e.width,r=e.getContext("2d");if(!r)return;let i=Math.max(n/t.naturalWidth,n/t.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(t,n/2-o.x*t.naturalWidth*i,n/2-o.y*t.naturalHeight*i,t.naturalWidth*i,t.naturalHeight*i)}function _b(e,t){let o=s("canvas");return o.width=o.height=zb,Pu(o,e,t),o.toDataURL("image/png")}function Ru(e){let t=null,o={x:J.store.cropX,y:J.store.cropY,zoom:J.store.cropZoom},n,r=s("canvas",{class:Ve("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=jb*devicePixelRatio;let i=s("div",{class:`bloom-muted ${Ve("status")}`}),a=s("div",{class:Ve("zoom")}),u=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(y,A=!0){t&&(o=Xb(t,y),Pu(r,t,o),A&&(clearTimeout(n),n=setTimeout(()=>{t&&(J.store.cropX=o.x,J.store.cropY=o.y,J.store.cropZoom=o.zoom,J.store.avatarUrl=_b(t,o))},Jb)))}function d(){a.replaceChildren(or(o.zoom,Nr,Ou,Wb,"\xD7",y=>l({...o,zoom:y})))}async function m(y,A){i.textContent="";try{t=await Zb(y),A&&(J.store.avatarSource=y,o={x:.5,y:.5,zoom:Nr}),e.classList.add(Ve("has-image")),d(),l(o,A)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let f=y=>{y?.type.startsWith("image/")&&$b(y).then(A=>m(A,!0))};u.addEventListener("change",()=>f(u.files?.[0])),r.addEventListener("wheel",y=>{t&&(y.preventDefault(),l({...o,zoom:de(o.zoom*(1-y.deltaY*Vb),Nr,Ou)}),d())},{passive:!1}),r.addEventListener("pointerdown",y=>{if(!t)return;r.setPointerCapture(y.pointerId);let A={...o},D=r.getBoundingClientRect(),Te=I=>{if(!t)return;let ne=Math.max(D.width/t.naturalWidth,D.height/t.naturalHeight)*o.zoom;l({...o,x:A.x-(I.clientX-y.clientX)/(t.naturalWidth*ne),y:A.y-(I.clientY-y.clientY)/(t.naturalHeight*ne)})};r.addEventListener("pointermove",Te),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",Te),{once:!0})});let E=s("div",{class:Ve("cropper"),attrs:{tabindex:"0"},on:{paste:y=>f([...y.clipboardData?.files??[]].find(A=>A.type.startsWith("image/"))),dragover:y=>y.preventDefault(),drop:y=>{y.preventDefault(),f(y.dataTransfer?.files[0])}}},s("div",{class:Ve("stage")},r),s("div",{class:Ve("controls")},Fo("",y=>y.trim()&&void m(y.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:Ve("buttons")},F("Choose file",()=>u.click()),F("Reset crop",()=>{l({x:.5,y:.5,zoom:Nr}),d()}),F("Clear",()=>{t=null,e.classList.remove(Ve("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),J.store.avatarUrl="",J.store.avatarSource=""},"danger")),a,i,u));return e.append(E),J.store.avatarSource&&m(J.store.avatarSource,!1),()=>{clearTimeout(n),e.replaceChildren()}}var Du=`/*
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
`;var an="data-bloom-csi-avatar",Ga="data-bloom-csi-sized",Fu="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",th=32,J=b({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:e=>Ru(e)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),Hu=[];function Gu(e){e.removeAttribute(an),e.removeAttribute(Ga)}function Nu(e){return(J.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${e}]`)])}function Uu(e=[]){if(!Q(e))return;let t=J.store.displayName.trim()||null,o=!!J.store.avatarUrl,n=new Set(t?Nu("name"):[]);for(let i of document.querySelectorAll(Fu))n.has(i)||ht(i,null);for(let i of n)ht(i,t);let r=new Set(o?Nu("avatar"):[]);for(let i of document.querySelectorAll(`[${an}]`))r.has(i)||Gu(i);for(let i of r)i.hasAttribute(an)||i.setAttribute(an,""),i.toggleAttribute(Ga,!i.closest('[role="menu"]'))}function oh(){let e=J.store.avatarUrl;return e?`:root{--bloom-csi-url:url("${e.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${J.store.avatarSize}px}:is(${c.rail}, ${c.oldRail}) [${Ga}]{--bloom-csi-size:${th}px}`:""}var Yu=g({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:J,styles:()=>`${oh()}
${Du}`,start(){Hu=[Pe(),C(Uu)]},stop(){for(let e of Hu)e();for(let e of document.querySelectorAll(`[${an}]`))Gu(e);for(let e of document.querySelectorAll(Fu))ht(e,null)},onSettingsChange(){Uu()}});var mo=B("bloom-greeting-"),Ku=30,Qu=100;function zu(e){let t=-1,o=s("textarea",{class:`bloom-input ${mo("input")}`,attrs:{maxlength:String(Qu),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=F("Add",i),r=s("div",{class:mo("list")});function i(){let l=o.value.trim().slice(0,Qu);if(!l)return;let d=[...R.store.greetings];t>=0?d[t]=l:d.length<Ku&&d.push(l),R.store.greetings=d,t=-1,o.value="",a()}function a(){let{greetings:l}=R.store;n.textContent=t>=0?"Save":"Add",n.disabled=t<0&&l.length>=Ku,r.replaceChildren(...l.length?l.map((d,m)=>s("div",{class:mo("row",m===t?"row-editing":"row-idle")},s("div",{class:mo("text"),text:d}),G("edit","Edit",()=>{t=m,o.value=d,o.focus(),a()}),G("trash","Delete",()=>{R.store.greetings=l.filter((f,E)=>E!==m),t===m&&(t=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),e.append(s("div",{class:mo("editor")},r,s("div",{class:mo("form")},o,n))),a();let u=Yt((l,d)=>l==="GreetingCustomizer"&&d==="greetings"&&a());return()=>{u(),e.replaceChildren()}}var ju=`/*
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
`;var Fr="data-bloom-greeting",rh=1e3,ih=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],R=b({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:e=>zu(e)},greetings:{type:"custom",default:ih},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),Ur,Wu=[],Ya,un=()=>Qt()&&!ke(),ah=e=>e.replaceAll(/\s*\n\s*/g," ").trim(),Ju=()=>R.store.greetings.filter(e=>typeof e=="string"&&e.trim());function dn(){let e=Ju();if(e.length)if(R.store.order==="random"&&e.length>1){let t=R.store.lastRandom;for(;t===R.store.lastRandom;)t=Math.floor(Math.random()*e.length);R.store.lastRandom=t,R.store.index=t}else R.store.index=(R.store.index+1)%e.length}function sh(){return un()&&be()?_(c.homeHeading):null}function sn(){for(let e of document.querySelectorAll(`[${Fr}]`))e.removeAttribute(Fr),ht(e,null)}function ln(){for(let e of document.querySelectorAll("[data-bloom-placeholder]"))e.removeAttribute("data-bloom-placeholder")}function Vu(e){let t=be(),o=ah(e);if(!t||!o||O(t)){ln();return}t.getAttribute("data-bloom-placeholder")!==o&&t.setAttribute("data-bloom-placeholder",o)}function cn(){let e=Ju(),t=jn(),o=un();if(!e.length||!t&&!o){sn(),ln();return}if(t){sn(),Vu(e[0]??"");return}let n=sh();n?((R.store.index<0||R.store.index>=e.length)&&dn(),n.setAttribute(Fr,""),ht(n,e[Math.max(0,R.store.index)%e.length]??"")):sn(),R.store.heroOnlyOutsideProject?ln():Vu(e[Math.max(0,R.store.index)%e.length]??"")}function Ka(){clearInterval(Ur),Ur=void 0,R.store.mode==="interval"&&un()&&(Ur=setInterval(()=>{dn(),cn()},R.store.intervalSec*rh))}function lh(e){R.store.mode!=="manual"||!(e.target instanceof Element)||!e.target.closest(`[${Fr}]`)||getSelection()?.toString()||(dn(),cn())}function ch(){un()&&R.store.mode==="refresh"&&dn(),Ka(),cn()}var $u=g({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:R,styles:ju,start(){sn(),ln(),Ya=new AbortController,document.addEventListener("click",lh,{signal:Ya.signal}),un()&&R.store.mode==="refresh"&&dn(),Ka(),Wu=[C(e=>Q(e)&&cn()),he(ch)]},stop(){Ya?.abort();for(let e of Wu)e();clearInterval(Ur),sn(),ln()},onSettingsChange(e){(e==="mode"||e==="intervalSec")&&Ka(),cn()}});var mn=B("bloom-history-"),Qa=10,uh=3e3;function za(e,t){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:mn("list")}),u=s("div",{class:mn("pager")}),l,d=F("Clear all",()=>{if(!l){d.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,d.textContent="Clear all"},uh);return}clearTimeout(l),l=void 0,d.textContent="Clear all",fn([])},"danger");function m(){let E=[...Lt.store.entries].toReversed(),y=o.trim().toLowerCase(),A=y?E.filter(Z=>Z.toLowerCase().includes(y)):E,D=Math.max(1,Math.ceil(A.length/Qa));n=Math.min(n,D-1);let Te=A.slice(n*Qa,(n+1)*Qa).map(Z=>s("div",{class:mn("row")},s("button",{class:mn("text",r.has(Z)?"text-open":"text-closed"),text:Z,title:r.has(Z)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(Z)||r.add(Z),m()}}}),t&&G("edit","Use",()=>t(Z)),G("copy","Copy",()=>void Tn(Z)),G("trash","Delete",()=>fn(Lt.store.entries.filter(si=>si!==Z)))));a.replaceChildren(...Te.length?Te:[s("div",{class:"bloom-muted",text:y?"No matching prompts.":"No saved prompts yet."})]),u.replaceChildren(s("span",{class:"bloom-muted",text:`${A.length} ${y?"matching":"saved"} \xB7 page ${n+1} of ${D}`}),F("Previous",()=>{n--,m()}),F("Next",()=>{n++,m()}),d);let[I,ne]=u.querySelectorAll("button");I.disabled=n===0,ne.disabled=n>=D-1,d.disabled=!E.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),e.append(s("div",{class:mn("manager")},i,a,u)),m();let f=Yt((E,y)=>E==="InputHistory"&&y==="entries"&&m());return()=>{f(),clearTimeout(l),e.replaceChildren()}}var Zu=`/*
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
`;var Je=B("bloom-history-"),mh=2e3,Lt=b({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:e=>za(e)},entries:{type:"custom",default:[]}}),Y=null,ja={text:"",at:0},De=null,ct=null,Wa,po=()=>Lt.store.entries.filter(e=>typeof e=="string");function fn(e){Lt.store.entries=e.slice(-Lt.store.maxEntries)}function Va(e){let t=e.trim();if(!t)return;let o=Date.now();t===ja.text&&o-ja.at<mh||(ja={text:t,at:o},fn([...po().filter(n=>n!==t),t]))}function Xu(e){e.preventDefault()}function fh(){let e=s("button",{class:Je("hud-count"),attrs:{type:"button"},on:{mousedown:Xu,click:hh}}),t=s("button",{class:Je("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Xu,click:ph}});return s("div",{class:`bloom-root ${Je("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},e,t)}function _u(e,t){let o=be();if(!o||ct)return;De??=fh();let n=`${e+1} / ${t}`,r=De.querySelector(`.${Je("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();De.style.left=`${i.left+i.width/2}px`,De.style.top=`${i.top}px`,De.isConnected||document.body.append(De)}function fo(){Y=null,De?.remove()}function ph(){Y&&fe(Y.draft),fo(),be()?.focus()}function ed(e){let t=po();if(!Y)return;let o=t[e];Y.index=e,Y.shown=o,fe(o),_u(t.length-1-e,t.length)}function gh(e){let t=po();if(!t.length)return!1;if(!Y){if(e===1)return!1;Y={index:t.length,draft:O(),shown:""}}let o=Y.index+e;return o<0?!0:o>=t.length?(fe(Y.draft),fo(),!0):(ed(o),!0)}function bh(e){let t=po().indexOf(e);pn(),!(t<0)&&(Y??={index:t,draft:O(),shown:""},ed(t),be()?.focus())}function pn(){if(!ct)return;ct.release(),ct.controller.abort(),ct.root.remove(),ct=null;let e=po();Y&&e[Y.index]===Y.shown?_u(e.length-1-Y.index,e.length):Y=null}function hh(){if(ct)return;De?.remove();let e=s("div",{class:Je("dialog-body")}),t=s("div",{class:`bloom-root ${Je("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&pn()}},s("div",{class:Je("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:Je("dialog-header")},s("h2",{class:Je("dialog-title"),text:"Input history"}),G("close","Close",pn)),e));t.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),pn())},{capture:!0,signal:o.signal}),ye(t),ct={root:t,release:za(e,bh),controller:o},e.querySelector("input")?.focus()}function td(e){return vt(e)?e:e instanceof HTMLElement?e.closest(c.composerInput):null}function yh(){if(be()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let t of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(t instanceof HTMLElement)||t.closest("[data-bloom]"))continue;let o=getComputedStyle(t);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function vh(e){if(e.isComposing||e.key==="Process"||e.keyCode===229)return;let t=td(e.target);if(!t)return;if(e.key==="Enter"&&!e.shiftKey){Va(O(t)),fo();return}if(e.key==="Escape"&&Y){fe(Y.draft),fo(),e.preventDefault(),e.stopPropagation();return}if(e.key!=="ArrowUp"&&e.key!=="ArrowDown"||e.ctrlKey||e.metaKey||e.shiftKey||yh())return;let o=ul(t),n=e.key==="ArrowUp";!e.altKey&&!(n?o.first:o.last)||!n&&!Y||gh(n?-1:1)&&(e.preventDefault(),e.stopPropagation())}function Ah(e){Y&&td(e.target)&&O()!==Y.shown.trim()&&fo()}function wh(e){e.target instanceof Element&&e.target.closest(c.sendButton)&&Va(O())}var od=g({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:Lt,styles:Zu,start(){for(let t of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))t.remove();De=null,Wa=new AbortController;let{signal:e}=Wa;document.addEventListener("keydown",vh,{capture:!0,signal:e}),document.addEventListener("input",Ah,{capture:!0,signal:e}),document.addEventListener("click",wh,{capture:!0,signal:e}),document.addEventListener("submit",()=>Va(O()),{capture:!0,signal:e})},stop(){Wa?.abort(),pn(),fo();for(let e of document.querySelectorAll('[data-bloom="history-hud"]'))e.remove();De=null},onSettingsChange(e){e==="maxEntries"&&fn(po())}});var nd=`/*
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
`;var xh=1500,Eh=5e3,qh=2e3,cd=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],go=b({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:cd,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),Gr=new Map,Ja=new Set,ud=0,Yr,rd=[],id="",Kr=new Map;function dd(e,t){Gr.get(e)!==t&&(Gr.set(e,t),clearTimeout(Yr),Yr=setTimeout(md,qh))}function md(){let e={...go.store.stamps,...Object.fromEntries(Gr)};go.store.stamps=Object.fromEntries(Object.entries(e).toSorted((t,o)=>o[1]-t[1]).slice(0,xh))}function Th(e){let t=xe(v())?.times;for(let o=e.length-1;o>=0;o--){let n=Gr.get(e[o])??t?.get(e[o])??go.store.stamps[e[o]];if(n)return n}return null}var Ch=()=>z().generating||Date.now()-ud<Eh;function Za(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function fd(){let e=go.store.sourceTimeZone;if(!e||e==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:e}),e}catch{return"UTC"}}function pd(e,t){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(e)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function gd(e){return Date.UTC(e.y,e.m-1,e.d,e.h,e.mi,e.s)}function ad(e,t){let o=e;for(let n=0;n<4;n++){let r=e-gd(pd(o,t));if(r===0)return o;o+=r}return o}function Mh(e,t){if(t==="UTC")return e;let o=(e%1e3+1e3)%1e3,n=e-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=ad(i,t),u=3600*1e3,l=Number.POSITIVE_INFINITY;for(let d of[-u,0,u]){let m=a+d;gd(pd(m,t))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:ad(i+u,t)+o}function Lh(e,t){let o=fd();return t||o==="UTC"?e:Mh(e,o)}function $a(e,t){return new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e)}function kh(e){let t=Za(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:t};if($a(e,t)===$a(o,t))return new Intl.DateTimeFormat(void 0,n).format(e);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric"}).format(a),i=r(e)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(e)}function Ih(e,t){let o=new Date(t).toLocaleString(void 0,{timeZone:Za()}),n=fd();if(n==="UTC"||t===e)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(e);return`${cd.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function Bh(e){let t=jt(e)??e.getAttribute("data-message-author-role")??e.closest(c.turn)?.getAttribute("data-turn")??e.querySelector(c.authorRole)?.getAttribute("data-message-author-role");if(Mi(t))return t;let o=Po(e).at(-1);return xe(v())?.chain.find(n=>n.id===o)?.role??null}var sd='[class*="group/activity-header"]';function Oh(e){let t=e.parentElement;if(!t)return null;let o=e.closest(c.turn);return o&&t!==o&&!o.contains(t)?null:t}function Ph(e){let t=e;for(let o=0;o<8&&t;o++){let n=Oh(t);if(!n)return null;let r=[...n.children],i=r.indexOf(t);for(let a=i-1;a>=0;a--){let u=r[a],l=u.matches(sd)?u:u.querySelector(sd);if(l)return l;if(u.matches(c.searchUnit)||u.querySelector(c.searchUnit))return null}if(n===t.closest(c.turn))return null;t=n}return null}function Rh(e){let t=e.parentElement;for(let o=0;o<4&&t;o++){if(t.classList.contains("flex-col"))return t;t=t.parentElement}return e.parentElement??e}function Dh(e,t){if(t==="assistant"){let o=Ph(e);if(o)return Rh(o)}return e}function ld(e){return e.querySelector(':scope > time[data-bloom="timestamp"]')}function Hh(e,t){let o=`${e}:${t}`,n=Kr.get(o);if(n)return n;let r=Lh(e,t),i={instant:r,text:kh(r)};return Kr.set(o,i),i}function Nh({unit:e,role:t,target:o},n,r){let i=Po(e);if(!i.length||!Ge(e)||e.querySelector("time:not([data-bloom])"))return;if(!n){ld(e)?.remove();return}let a=Th(i),u=!1;if(!a&&Ch()){a=Date.now();let E=i.at(-1);Ja.add(E),dd(E,a),u=!0}else a&&Ja.has(i.at(-1))&&(u=!0);if(t==="assistant"&&r?.contains(e))return;let l=o.querySelector('time[data-bloom="timestamp"]')??ld(e);if(!a||go.store.hideOwnMessages&&t==="user"){l?.remove();return}let{instant:d,text:m}=Hh(a,u);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let f=s("time",{class:`bloom-timestamp bloom-timestamp-${t??"assistant"}`,text:m,title:Ih(a,d),attrs:{"data-bloom":"timestamp",datetime:new Date(d).toISOString()}});l&&l.replaceWith(f),(f.parentElement!==o||f!==o.firstElementChild)&&o.prepend(f)}var gn=Xe(()=>{let e=$a(Date.now(),Za());e!==id&&(Kr.clear(),id=e);let t=z().generating?[...document.querySelectorAll(c.turn)].at(-1):void 0,o=Do().map(r=>{let i=Bh(r);return{unit:r,role:i,target:Dh(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)Nh(r,n.get(r.target)===r.unit,t)}),bd=g({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:go,styles:nd,start(){rd=[C(e=>Q(e)&&gn()),X.on("conversation",gn),X.on("message-time",({messageId:e,time:t})=>{Ja.delete(e),dd(e,t),gn()}),T.on("fall",()=>{ud=Date.now(),gn()})]},stop(){for(let e of rd)e();Yr&&(clearTimeout(Yr),md());for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove()},onSettingsChange(e){if(e!=="stamps"){Kr.clear();for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove();gn()}}});var Uh=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],Fh=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],hd=b({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),yd=g({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:hd,styles:()=>Le([...Uh,...hd.store.hideDictationSettings?Fh:[]])});var kt="data-bloom-share",Gh=/^\/g\/g-p-/,Yh=/^(?:share|分享)$/i,Kh=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],Qh=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${kt}="project"]`],Xa=b({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),Qr,_a=!1;function zh(e){if(!Q(e))return;let t=Gh.test(location.pathname)&&!v();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${kt}]`))!t||!Yh.test(p(o.textContent??""))?o.removeAttribute(kt):o.hasAttribute(kt)||o.setAttribute(kt,"project")}var vd=g({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:Xa,styles:()=>Le([...Xa.store.hideShareChat?Kh:[],...Xa.store.hideShareProject?Qh:[]]),start(){_a=!0,Ye().then(()=>{_a&&!Qr&&(Qr=C(zh))})},stop(){_a=!1,Qr?.(),Qr=void 0;for(let e of document.querySelectorAll(`[${kt}]`))e.removeAttribute(kt)}});var Ad='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',jh='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',Wh="[data-bloom-profile-plan]",wd="visibility:hidden!important;user-select:none!important",xd=b({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function Vh(){let{hideUsername:e,hideEmail:t,enlargePlan:o,alignPlanWithAvatar:n}=xd.store,r=[];return e&&r.push(n?`:is(${Ad}){display:none!important}`:`:is(${Ad}){${wd}}`),t&&r.push(`:is(${jh}){${wd}}`),e&&o&&r.push(`${Wh}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var Sd,Ed=g({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:xd,styles:Vh,start(){Sd=Pe()},stop(){Sd?.()}});var $e="data-bloom-new-chat",Jh=/^(?:new chat|新聊天)$/i,$h=`[data-bloom], [data-app-action-sidebar-project-row], ${c.rail}, ${c.oldRail}`,Zh=`${c.oldSidebar}, #app-shell-sidebar, [data-sidebar-navigation-root], nav`,Xh=`button, a, [role="button"], [${$e}]`,qd=b({hideSidebarNewChat:{type:"boolean",description:"Hide the full-width New chat button under the sidebar header.",default:!0}}),zr,es=!1;function _h(e){if(e.closest($h)||!e.closest(Zh))return!1;if(e instanceof HTMLAnchorElement)try{let t=new URL(e.href,location.origin);if(t.origin!==location.origin||t.pathname!=="/")return!1}catch{return!1}return Jh.test(p(e.textContent??""))}function ey(e){if(Q(e))for(let t of document.querySelectorAll(Xh))_h(t)?t.hasAttribute($e)||t.setAttribute($e,""):t.removeAttribute($e)}var Td=g({name:"NoSidebarNewChat",description:"Hide the full-width New chat button under the sidebar header. The Recents plus and the rail stay.",authors:["Bloom contributors"],tags:["ui"],icon:"edit",enabledByDefault:!0,startAt:"Init",settings:qd,styles:()=>Le(qd.store.hideSidebarNewChat?[`[${$e}]`,`div:has(> [${$e}]:only-child)`,`div:has(> div:only-child > [${$e}]:only-child)`]:[]),start(){es=!0,Ye().then(()=>{es&&!zr&&(zr=C(ey))})},stop(){es=!1,zr?.(),zr=void 0;for(let e of document.querySelectorAll(`[${$e}]`))e.removeAttribute($e)}});var ty="model-switcher-dropdown-button",ts="data-selected-reasoning-effort",jr="ArrowLeft",Cd=e=>e.startsWith("model-switcher-")&&e!==ty?e.slice(15):"",bn=(e,t)=>e.id===t.id||!!e.label&&e.label===t.label;function Md(){let e=te();return(e&&_(c.modelTrigger,e))??_(c.modelTrigger)}function He(){let e=Md();if(!e)return null;let t=e.getAttribute("aria-expanded")==="true",o=e.getAttribute(ts),n=o&&t?"":p(e.innerText),r=o||Cd(e.getAttribute("data-testid")??"")||n;return r?{id:r,label:n||r}:null}function oy(e){return[...document.querySelectorAll(c.modelItem)].find(t=>{let o=Cd(t.getAttribute("data-testid")??""),n=p(t.textContent??"");return o===e.id||n===e.label||n===e.id})??null}function ny(e){let t=e.querySelector("[role=slider]"),o=Number(t?.getAttribute("aria-valuenow")),n=Number(t?.getAttribute("aria-valuemax"));o<=0?jr="ArrowRight":o>=n&&(jr="ArrowLeft"),e.focus(),e.dispatchEvent(new KeyboardEvent("keydown",{key:jr,code:jr,bubbles:!0,cancelable:!0}))}function os(e){let t=He(),o=Md();if(t&&bn(t,e))return o?.hasAttribute(ts)&&o.getAttribute("aria-expanded")==="true"&&document.querySelector("[role=menu]")?.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})),!0;if(o?.hasAttribute(ts)){let r=document.querySelector(c.effortSlider);return r?ny(r):o.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,button:0,pointerType:"mouse",isPrimary:!0})),!1}let n=oy(e);if(n){n.click();let r=He();return!!r&&bn(r,e)}return o?.getAttribute("aria-expanded")!=="true"&&o?.click(),!1}var Ld=`/*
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
`;var $=B("bloom-queue-"),iy=6,ay=8,ce=null,hn="",bo=!1,ho=!1;function ns(e,t,o){let n=G(e,t,r=>{r.stopPropagation(),o()});return n.removeAttribute(N),n.addEventListener("mouseenter",()=>kd(t)),n.addEventListener("mouseleave",()=>kd("")),n}function kd(e){let t=ce?.querySelector(`.${$("tip")}`);t&&(t.textContent=e)}function sy(e,t,o,n){ho=!0;let r=s("textarea",{class:`bloom-input ${$("editor")}`,attrs:{"aria-label":"Edit queued message"}});r.value=o;let i=new AbortController,a=u=>{i.abort(),ho=!1,hn="",u?n.edit(t,r.value):r.replaceWith(s("div",{class:$("text"),text:o}))};addEventListener("keydown",u=>{if(!(u.target!==r||u.isComposing)){if(u.key==="Enter"&&!u.shiftKey)a(!0);else if(u.key==="Escape")a(!1);else return;u.preventDefault(),u.stopImmediatePropagation()}},{capture:!0,signal:i.signal}),r.addEventListener("keydown",u=>u.stopPropagation(),{signal:i.signal}),r.addEventListener("blur",()=>a(!0),{signal:i.signal}),e.querySelector(`.${$("text")}`)?.replaceWith(r),r.focus(),r.setSelectionRange(r.value.length,r.value.length)}function ly(e,t,o){e.addEventListener("pointerdown",n=>{if(n.button!==0||n.target.closest("button, textarea"))return;let r=e.parentElement;if(!r)return;let i=!1,a=l=>{!i&&Math.abs(l.clientY-n.clientY)<iy||(i||(i=ho=!0,e.classList.add($("dragging"))),e.style.transform=`translateY(${l.clientY-n.clientY}px)`)},u=l=>{if(removeEventListener("pointermove",a),!i)return;ho=!1,hn="";let m=[...r.children].filter(f=>f!==e).filter(f=>f.getBoundingClientRect().top+f.getBoundingClientRect().height/2<l.clientY).length;o.move(t,m)};addEventListener("pointermove",a),addEventListener("pointerup",u,{once:!0})})}function cy(e,t,o,n){let r=s("li",{class:$("row")},s("div",{class:$("text"),text:e.text}),n&&e.label?s("span",{class:$("model"),title:e.label,text:e.label}):null,s("div",{class:$("actions")},ns("trash","Remove from queue",()=>o.remove(t)),ns("edit","Edit",()=>sy(r,t,e.text,o)),ns("send","Send now",()=>o.sendNow(t))));return ly(r,t,o),r}function uy(e){if(!ce)return;let t=e.getBoundingClientRect();ce.style.left=`${t.left}px`,ce.style.width=`${t.width}px`,ce.style.bottom=`${innerHeight-t.top+ay}px`}function rs(){ce?.remove(),ce=null,hn="",ho=!1}function It(e,t,o=!0){let n=te();if(!e.length||!bt(n)){rs();return}ce||(ce=s("div",{class:`bloom-root ${$("tray")}`,attrs:{"data-bloom":"queue"}},s("div",{class:$("header")},s("button",{class:$("toggle"),attrs:{type:"button","aria-expanded":String(!bo)},on:{click:a=>{bo=!bo,ce?.classList.toggle($("collapsed"),bo),a.currentTarget.setAttribute("aria-expanded",String(!bo))}}},s("span",{class:$("count")}),L("chevron")),s("span",{class:$("tip")})),s("ol",{class:$("list")})),ce.classList.toggle($("collapsed"),bo),document.body.append(ce)),uy(n);let r=JSON.stringify([o,...e.map(a=>[a.text,o?a.label:""])]);if(ho||r===hn)return;hn=r;let i=ce.querySelector(`.${$("count")}`);i&&(i.textContent=qn(e.length,"Queued message")),ce.querySelector(`.${$("list")}`)?.replaceChildren(...e.map((a,u)=>cy(a,u,t,o)))}var $r=new q("PromptQueue"),dy=8,vn=150,Wr=20,my=300,Ne="BloomPromptQueue",as="BloomPromptQueueClaim",Id="BloomPromptQueueTab",fy=4e3,re=b({replacePending:{type:"boolean",description:"Enter replaces the last queued message instead of adding another.",default:!1},showQueueMode:{type:"boolean",description:"Show the model that was selected when each message was queued.",default:!0},stickyOnNavigate:{type:"boolean",description:"Keep the selected model when switching chats.",default:!0},persistAcrossRefresh:{type:"boolean",description:"Restore unsent queued messages in this browser after a refresh. Other tabs show the same queue; only one of them sends it.",default:!0}}),Ue=new Map,yn=!1,Bt=null,yo,Bd=[],ut=null,Pt=!1,An,Vr="draft",wn=()=>v()??Vr,ue=()=>Ue.get(wn())??[],ss=e=>({id:e.model||e.label,label:e.label||e.model});function py(e){return typeof e=="string"?e.trim()?{text:e,model:"",label:""}:null:!P(e)||typeof e.text!="string"||!e.text.trim()?null:{text:e.text,model:typeof e.model=="string"?e.model:"",label:typeof e.label=="string"?e.label:""}}function ls(){let e=sessionStorage.getItem(Id);if(e)return e;let t=globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random()}`;return sessionStorage.setItem(Id,t),t}function Rd(){let e=Me(localStorage.getItem(as)??"");return!P(e)||typeof e.tab!="string"||typeof e.at!="number"||typeof e.key!="string"?null:{tab:e.tab,at:e.at,key:e.key}}function Dd(){let e={tab:ls(),at:Date.now(),key:wn()};try{localStorage.setItem(as,JSON.stringify(e))}catch(t){$r.warn("Could not claim the queue",t)}}function gy(){let e=Rd();if(e?.tab===ls())try{localStorage.setItem(as,JSON.stringify({...e,at:Date.now()}))}catch(t){$r.warn("Could not refresh the queue claim",t)}}function by(){let e=Rd();return!e||e.tab===ls()||e.key!==wn()?!0:Date.now()-e.at<=fy?!1:(Dd(),!0)}function hy(){return Object.fromEntries([...Ue].filter(([e])=>e!==Vr))}function is(e){let t=typeof e=="string"?Me(e):e;if(!P(t))return!1;let o=!1;for(let[n,r]of Object.entries(t)){if(!Array.isArray(r))continue;let i=r.map(py).filter(a=>a!=null);i.length&&(Ue.set(n,i),o=!0)}return o}function yy(){if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(Ne),ui(Ne);return}is(sessionStorage.getItem(Ne))||is(Ut(Ne))&&Jr()}function Jr(){try{if(!re.store.persistAcrossRefresh){sessionStorage.removeItem(Ne),ui(Ne);return}let e=hy();sessionStorage.setItem(Ne,JSON.stringify(e)),Ft(Ne,e)}catch(e){$r.warn("Could not save the queue",e)}}function vy(e){if(!(e.key!==Ne||!re.store.persistAcrossRefresh||e.newValue==null)){Ue.clear(),is(e.newValue);try{sessionStorage.setItem(Ne,e.newValue)}catch(t){$r.warn("Could not mirror the queue",t)}It(ue(),vo,re.store.showQueueMode)}}function Ot(e){e.length?Ue.set(wn(),e):Ue.delete(wn()),Dd(),Jr(),It(ue(),vo,re.store.showQueueMode)}function Ay(e){if(!e.model&&!e.label)return!0;let t=He();return t?bn(t,ss(e)):!0}function Hd(e,t=0){t>=Wr||z().generating||O()!==e||(Un(),setTimeout(()=>Hd(e,t+1),vn))}function wy(e,t){let o=e??ut;if(!o||!t.model&&!t.label||bn(o,ss(t))){Pt=!1;return}re.store.stickyOnNavigate&&(ut=o),clearTimeout(An),An=setTimeout(()=>Ud(o),vn)}function Sn(e,t=0,o=He()){if(z().generating||O()){t<Wr&&setTimeout(()=>Sn(e,t+1,o),vn);return}if(!Ay(e)&&t<Wr){Pt=!0,os(ss(e)),setTimeout(()=>Sn(e,t+1,o),vn);return}fe(e.text),ko(()=>Hd(e.text)),wy(o,e)}function Od(){if(Bt!=null){let o=Bt;Bt=null,Sn(o);return}if(!yn||z().generating||O())return;if(!by()){yn=!1;return}let[e,...t]=ue();e!=null&&(yn=!1,Ot(t),Sn(e))}function Nd(e){let t=ue(),o=t[e];if(o!=null){if(Ot(t.filter((n,r)=>r!==e)),!z().generating){Sn(o);return}Bt=o,Kt()?.click()}}var vo={remove:e=>Ot(ue().filter((t,o)=>o!==e)),edit:(e,t)=>Ot(t.trim()?ue().map((o,n)=>n===e?{...o,text:t}:o):ue().filter((o,n)=>n!==e)),sendNow:Nd,move(e,t){let o=[...ue()],[n]=o.splice(e,1);n&&(o.splice(t,0,n),Ot(o))}};function Sy(e){let t=He(),o={text:e,model:t?.id??"",label:t?.label??""},n=ue();return re.store.replacePending&&n.length?(Ot([...n.slice(0,-1),o]),!0):n.length>=dy?!1:(Ot([...n,o]),!0)}function xy(e){if(e.key!=="Enter"||e.shiftKey||e.isComposing||!vt(e.target)||!z().generating)return;let t=O(e.target);if(e.preventDefault(),e.stopImmediatePropagation(),e.altKey){if(!t)return;let o=He();fe(""),Bt={text:t,model:o?.id??"",label:o?.label??""},Kt()?.click();return}if(!t){ue().length&&Nd(0);return}Sy(t)&&fe("")}function Ey(){if(Pt||!re.store.stickyOnNavigate)return;let e=He();e&&(ut=e)}function Ud(e){Pt=!0;let t=0,o=()=>{if(os(e)||t>=Wr){Pt=!1;return}t++,An=setTimeout(o,vn)};clearTimeout(An),o()}function qy(){re.store.stickyOnNavigate&&ut&&Ud(ut)}function Pd(e){let{target:t}=e;!(t instanceof Element)||Pt||t.closest(`${c.modelTrigger}, ${c.modelItem}`)&&setTimeout(Ey,my)}var Fd=g({name:"PromptQueue",description:"Press Enter while ChatGPT is answering to queue your next message. Queued messages send one by one.",authors:["Bloom contributors"],tags:["chat"],icon:"queue",settings:re,styles:Ld,start(){yo=new AbortController,yy(),ut=He(),document.addEventListener("keydown",xy,{capture:!0,signal:yo.signal}),document.addEventListener("pointerup",Pd,{signal:yo.signal}),document.addEventListener("keyup",Pd,{signal:yo.signal}),Bd=[T.on("fall",({outcome:e})=>{yn=e==="done",e==="left"&&(Bt=null),Od()}),T.on("context",({prevId:e,id:t,migrated:o})=>{let n=Ue.get(Vr);Ue.delete(Vr),o&&!e&&t&&n&&Ue.set(t,n),o||(yn=!1,qy()),Jr(),It(ue(),vo,re.store.showQueueMode)}),T.on("tick",()=>{gy(),Od(),It(ue(),vo,re.store.showQueueMode)})],addEventListener("storage",vy,{signal:yo.signal}),It(ue(),vo,re.store.showQueueMode)},stop(){yo?.abort(),clearTimeout(An);for(let e of Bd)e();rs(),Ue.clear(),Bt=null,ut=null,Pt=!1},onSettingsChange(e){e==="persistAcrossRefresh"&&Jr(),e==="stickyOnNavigate"&&re.store.stickyOnNavigate&&(ut=He()),It(ue(),vo,re.store.showQueueMode)}});var Gd=`/*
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
`;var ge=B("bloom-recent-"),Fe="home",Cy=50,Yd=140,My=new Set(["Backquote"]),Ly=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),S=b({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(e=>({label:e,value:e})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),dt=null,Se=[],qe=0,cs,Kd=[],Xr=()=>ke()?null:v()??(Qt()?Fe:null);function Qd(e,t){return Object.fromEntries(Object.entries(e).filter(([o])=>t.has(o)))}function jd(e){let t=Mt(e);t&&S.store.titles[e]!==t&&(S.store.titles={...S.store.titles,[e]:t});let o=_l(location.href);o&&e===v()&&S.store.projects[e]!==o&&(S.store.projects={...S.store.projects,[e]:o})}function zd(e){if(!e)return;let t=[e,...S.store.visits.filter(n=>n!==e)].slice(0,Cy),o=new Set(t);S.store.visits=t,Object.keys(S.store.previews).some(n=>!o.has(n))&&(S.store.previews=Qd(S.store.previews,o)),Object.keys(S.store.titles).some(n=>!o.has(n))&&(S.store.titles=Qd(S.store.titles,o)),e!==Fe&&jd(e)}function ky(e){if(!S.store.visits.includes(e))return;let{[e]:t,...o}=S.store.titles,{[e]:n,...r}=S.store.previews,{[e]:i,...a}=S.store.projects;S.store.visits=S.store.visits.filter(u=>u!==e),S.store.titles=o,S.store.previews=r,S.store.projects=a}function Zr(e){if(!e||!S.store.visits.includes(e))return;let t={},o=xe(e)?.chain??[];for(let r of o)t[r.role]=Ce(Vn(r),Yd);if(e===v())for(let r of tt()){let i=Wt(r);i&&(t[r.role]=Ce(i,Yd))}let n=S.store.previews[e];!t.user&&!t.assistant||n?.user===t.user&&n?.assistant===t.assistant||(S.store.previews={...S.store.previews,[e]:t})}function Iy(){let e=Number(S.store.maxRecent);return S.store.visits.filter(t=>t!==Fe||S.store.includeHome).slice(0,e)}function Wd(e){if(wo(),e===Xr())return;let t=e===Fe?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):Yo(e)[0];t?t.click():location.assign(e===Fe?"/":`/c/${e}`)}function By(e){let t=e===Fe?null:S.store.previews[e],o=t&&["user","assistant"].filter(n=>t[n]).map(n=>s("span",{class:ge("preview"),attrs:{"data-role":n},text:t[n]}));return s("span",{class:ge("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:ge("page")},...o):s("span",{class:ge("fallback")},L(e===Fe?"plus":"bloom")))}function Oy(e,t){let o=e===Fe?"New chat":S.store.titles[e]??Mt(e)??"Untitled chat",n=e===Fe?null:S.store.projects[e];return s("button",{class:ge("item"),attrs:{type:"button",role:"option","aria-selected":String(t===qe),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>Wd(e),pointerenter:()=>t!==qe&&Ao(t)}},By(e),s("span",{class:ge("meta")},s("span",{class:`${ge("title")} bloom-truncate`,text:o}),n&&s("span",{class:ge("project")},L("folder"),s("span",{class:"bloom-truncate",text:n}))))}function Vd(){Se.length?Wd(Se[qe]):wo()}function Ao(e){Se.length&&(qe=(e+Se.length)%Se.length,dt?.querySelectorAll(`.${ge("item")}`).forEach((t,o)=>t.setAttribute("aria-selected",String(o===qe))))}function Py(){Zr(v());let e=Xr();Se=Iy(),e&&(Se=[e,...Se.filter(o=>o!==e)].slice(0,Number(S.store.maxRecent))),qe=Se.length>1?1:0;let t=Se.length?s("div",{class:ge("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...Se.map(Oy)):s("div",{class:ge("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});t.style.setProperty("--bloom-recent-count",String(Se.length)),dt=s("div",{class:`bloom-root ${ge("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&wo()}},s("div",{class:ge("panel")},t)),ye(dt)}function wo(){dt?.remove(),dt=null}var Ry=e=>My.has(e.code)||Ly.has(e.key);function Dy(e){if(e.ctrlKey&&!e.altKey&&!e.metaKey&&Ry(e)){e.preventDefault(),e.stopPropagation(),dt?Ao(qe+(e.shiftKey?-1:1)):Py();return}if(!dt)return;let o={Escape:wo,Enter:Vd,ArrowRight:()=>Ao(qe+1),ArrowDown:()=>Ao(qe+1),ArrowLeft:()=>Ao(qe-1),ArrowUp:()=>Ao(qe-1)}[e.key];o&&(e.preventDefault(),e.stopPropagation(),o())}function Hy(e){dt&&e.key==="Control"&&Vd()}var Jd=g({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:S,styles:Gd,start(){cs=new AbortController;let{signal:e}=cs;addEventListener("keydown",Dy,{capture:!0,signal:e}),addEventListener("keyup",Hy,{capture:!0,signal:e}),addEventListener("blur",wo,{signal:e}),document.addEventListener("visibilitychange",()=>document.hidden&&Zr(v()),{signal:e}),Kd=[he(({prevId:i})=>{Zr(i),zd(Xr())}),X.on("conversation",({id:i})=>{S.store.visits.includes(i)&&jd(i),Zr(i)}),X.on("conversation-missing",({id:i})=>ky(i))];let{visits:t,titles:o,previews:n}=S.store,r=t.filter(i=>i!==Fe&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(S.store.visits=t.filter(i=>!r.includes(i))),zd(Xr())},stop(){cs?.abort();for(let e of Kd)e();wo()}});var us="data:audio/mpeg;base64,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";var $d=new q("ResponseNotification"),Ny=.5,Zd="BloomNoticeClaim",Uy=3e4,xn=b({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:e=>(e.append(F("Preview",om)),()=>e.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),Xd=null,ds=new Map,_d=[],ms,Fy=e=>Uint8Array.from(atob(e.slice(e.indexOf(",")+1)),t=>t.charCodeAt(0)).buffer;function Gy(e,t){let o=ds.get(t);return o||(o=(t.startsWith("data:")?Promise.resolve(Fy(t)):Cn(t)).then(n=>e.decodeAudioData(n)),o.catch(()=>ds.delete(t)),ds.set(t,o)),o}async function em(e){Xd??=new AudioContext;let t=Xd;t.state==="suspended"&&t.resume();let o=t.createBufferSource(),n=t.createGain();o.buffer=await Gy(t,e),n.gain.value=Ny,o.connect(n).connect(t.destination),o.start()}function om(){let e=xn.store.soundUrl.trim();em(e||us).catch(t=>{$d.warn("Sound failed",t),e&&em(us).catch(o=>$d.warn("Default chime failed",o))})}function Yy(e){let t=`${e??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:t,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:t,silent:!0});o.onclick=()=>{focus(),o.close()}}function Ky(e){let t=Me(Ut(Zd)??"");return e&&P(t)&&t.id===e&&Date.now()-Number(t.at)<Uy?!1:(Ft(Zd,{id:e,at:Date.now()}),!0)}function tm(e){xn.store.onlyWhenHidden&&!document.hidden||Ky(e)&&(xn.store.sound&&om(),xn.store.browserNotification&&Yy(Mt(e)))}function Qy(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(ms=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:ms.signal}))}var nm=g({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:xn,start(){Qy(),_d=[T.on("fall",({conversationId:e,outcome:t})=>t==="done"&&tm(e)),T.on("background",({conversationId:e})=>tm(e))]},stop(){for(let e of _d)e();ms?.abort()}});var zy=`:is(${c.sidebarScroll}, :has(> ${c.sidebarScroll})) + :has(${c.menuButton})`,jy=`${c.rail} > :has(${c.menuButton})`,ps=`:is(${zy}, ${jy}, ${c.oldProfile}):not(:hover)`,fs="[data-bloom-profile-avatar]",Wy=`:is(${ps}, ${ps} :has(${fs})) > :not(${fs}, :has(${fs}))`,im=b({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function Vy(){let{opacity:e,fadeAvatar:t}=im.store;return e>=100?"":`${t?ps:Wy}{opacity:${e/100}!important}`}var rm,am=g({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:im,styles:Vy,start(){rm=Pe()},stop(){rm?.()}});var sm=`/*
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
`;var K=B("bloom-star-chats"),$y=80,Zy=60,Xy=1200,_y=120,En=b({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),ev=`:is(${c.turnActions}) ${c.readAloud}`,gs,bs=!1,mt=!1,Dt=!1,_r=0,oe=null,ei="",H=null,hs,ft;function vs(){let e=En.store.messages;return Array.isArray(e)?e.filter(t=>P(t)&&typeof t.conversationId=="string"&&typeof t.messageId=="string"&&(t.role==="user"||t.role==="assistant")&&typeof t.snippet=="string"&&typeof t.starredAt=="number"):[]}var lm=e=>e.replace(/^local:/,"").split(":").at(-1)??e;function ti(e,t){return e===t?!0:e.endsWith(t)||t.endsWith(e.replace(/^local:/,""))||lm(e)===lm(t)}function As(){let e=v();return e?vs().filter(t=>ti(t.conversationId,e)):[]}function tv(e,t){return vs().some(o=>ti(o.conversationId,e)&&o.messageId===t)}function cm(e){let t=vs(),o=t.some(n=>ti(n.conversationId,e.conversationId)&&n.messageId===e.messageId);En.store.messages=o?t.filter(n=>!(ti(n.conversationId,e.conversationId)&&n.messageId===e.messageId)):[{...e,starredAt:Date.now()},...t].slice(0,$y)}function ys(e){return e.messageIds[0]||e.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/,"")||e.el.getAttribute("data-turn-key")?.replace(/^history-content:/,"")||""}function ov(e){return Ce(Wt(e)||p(e.el.textContent??""),Zy)}function nv(e){let t=e.closest(c.turn);if(!t)return null;let o=tt().filter(n=>t.contains(n.el));return o.find(n=>n.el.contains(e)||n.el===t)??o.findLast(n=>n.el.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function rv(){let e=[...document.querySelectorAll(c.turnActions)].filter(t=>!t.closest(`[data-bloom], [role="dialog"], [inert], pre, ${c.sidebars}`));return e.filter(t=>!e.some(o=>o!==t&&o.contains(t)))}function iv(e,t){let o=En.store.replaceReadAloud?t.querySelector(c.readAloud):null;if(o&&!o.closest("[data-bloom]")){e.nextElementSibling!==o&&o.before(e);return}let n=av(t);(e.parentElement!==n||n.lastElementChild!==e)&&n.append(e)}function av(e){let t=[...e.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return t.length?[...e.children].find(n=>n instanceof HTMLElement&&n!==t[0]&&t.every(r=>n.contains(r)))??e:e}function sv(){let e=new Set,t=[],o=n=>{!(n instanceof HTMLButtonElement)||e.has(n)||(e.add(n),t.push(n))};for(let n of document.querySelectorAll(c.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=p(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return t}function lv(){return sv().filter(t=>{if(t.dataset.bloom==="message-star"||t.closest("[data-bloom], [role='dialog'], [inert]")||t.closest(c.sidebars))return!1;let o=t.getBoundingClientRect();return o.width===0&&o.height===0?!!t.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((t,o)=>o.getBoundingClientRect().left-t.getBoundingClientRect().left||(t.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function um(e,t,o,n){return s("button",{class:t,attrs:{type:"button","aria-label":e,[N]:e,...n?{[Be]:n}:{}},on:{pointerdown:r=>r.stopPropagation(),mousedown:r=>r.stopPropagation(),click:r=>{r.preventDefault(),r.stopPropagation(),o(r)}}},L("star"))}function cv(e,t){let o=t?"Unstar":"Star";e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",o),e.setAttribute(N,o)}function oi(){return mt||Dt}function So(){_r&&window.clearTimeout(_r),_r=0}function xo(){mt=!1,Dt=!1,So(),ft?.enter(),oe?.remove(),oe=null,ei="",H?.classList.remove(K("-open")),H?.setAttribute("aria-expanded","false")}function ni(e){return e instanceof Node&&!!(H?.contains(e)||oe?.contains(e))}function uv(e){e.classList.add(K("-flash")),window.setTimeout(()=>e.classList.remove(K("-flash")),Xy)}function dv(e){let t=tt().find(n=>ys(n)===e),o=t?.el.closest(c.turn)??t?.el;o&&(o.scrollIntoView({block:"start"}),uv(o))}function mv(){let e=v(),t=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!e||ke()){for(let n of o)n.remove();return}for(let n of rv()){if(!Ge(n))continue;let r=nv(n),i=r?ys(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=um("Star",K("-star"),()=>{let u=v(),l=tt().find(d=>ys(d)===i);!u||!l||cm({conversationId:u,messageId:i,role:l.role,snippet:ov(l)})},"top"),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),cv(a,tv(e,i)),iv(a,n),t.add(a)}for(let n of o)t.has(n)||n.remove()}function fv(){if(!oe||!H)return;let e=H.getBoundingClientRect(),t=oe.offsetWidth||288,o=oe.offsetHeight||120,n=e.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,e.top-o-6));let r=Math.max(8,Math.min(e.right-t,window.innerWidth-t-8));oe.dataset.place=n>=e.bottom?"below":"above",oe.style.left=`${Math.round(r)}px`,oe.style.top=`${Math.round(n)}px`}function pv(){if(!oi()||!H){oe?.remove(),oe=null,ei="",H?.classList.remove(K("-open")),H?.setAttribute("aria-expanded","false");return}let e=As(),t=e.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!oe||ei!==t){oe?.remove();let o=e.map(n=>s("div",{class:K("-row")},s("button",{class:K("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),xo(),dv(n.messageId)}}},s("span",{class:K("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:K("-snip"),text:n.snippet||"Message"})),um("Unstar",K("-unstar"),()=>cm(n))));oe=s("div",{class:`bloom-root ${K("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{So(),ft?.enter(),Dt=!0},pointerleave:n=>{ni(n.relatedTarget)||mt||ft?.leave(n)}}},s("div",{class:K("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:K("-head"),text:"Starred"}),s("div",{class:K("-body")},...o.length?o:[s("div",{class:K("-empty"),text:"No starred messages in this chat"})])),document.body.append(oe),ei=t}fv(),H.classList.add(K("-open")),H.setAttribute("aria-expanded","true")}function gv(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let e=lv(),t=e?.parentElement??null,o=v();if(!e||!t||t.closest(c.sidebars)||!o||ke()||!Ge(t)){H?.remove(),H=null,xo();return}H||(H=s("button",{class:K("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false",[N]:"Starred messages",[Be]:"bottom"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{So(),ft?.enter(),_r=window.setTimeout(()=>{Dt=!0,Rt()},_y)},pointerleave:r=>{ni(r.relatedTarget)||(So(),oi()&&ft?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),mt=!mt,Dt=mt,So(),mt||xo(),Rt()}}},L("star"))),(H.parentElement!==t||H.nextElementSibling!==e)&&e.before(H);let n=e.getBoundingClientRect();n.width>0&&(H.style.width=`${n.width}px`,H.style.height=`${n.height}px`),H.classList.toggle(K("-here"),As().length>0),pv()}function bv(){let e=new Set(As().map(t=>t.messageId));for(let t of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))t.classList.toggle(K("-mark"),!!t.dataset.messageId&&e.has(t.dataset.messageId))}function Rt(){if(!bs){bs=!0;try{for(let e of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();mv(),gv(),bv()}finally{bs=!1}}}function hv(){xo(),H?.remove(),H=null;for(let e of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))e.remove();for(let e of document.querySelectorAll(`.${K("-mark")}`))e.classList.remove(K("-mark"))}var dm=g({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:En,styles:()=>`${sm}${En.store.replaceReadAloud?Le([ev]):""}`,onSettingsChange(e){(e==="messages"||e==="replaceReadAloud")&&Rt()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();ft=ur({over:ni,trigger:()=>H,panel:()=>oe,setHeld(o){if(o){Dt=!0,Rt();return}mt||(Dt=!1,Rt())}}),gs=C(o=>Q(o)&&Rt());let e=o=>{ni(o.target)||oi()&&xo()};document.addEventListener("pointerdown",e,!0);let t=o=>{o.key!=="Escape"||!oi()||(o.preventDefault(),xo())};document.addEventListener("keydown",t,!0),hs=()=>{document.removeEventListener("pointerdown",e,!0),document.removeEventListener("keydown",t,!0)},Rt()},stop(){gs?.(),gs=void 0,hs?.(),hs=void 0,So(),ft?.dispose(),ft=void 0,hv()}});var mm="filter:blur(6px)!important;transition:filter 0.2s ease",fm=`:is(${c.sidebars})`,Ht="data-bloom-streamer-open",yv="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item";function vv(){return{conversations:{selectors:[`${fm} a[href*="/c/"]`,".bloom-recent-title",".bloom-recent-preview"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:[`${fm} a:is([href*="/project"], [href*="/g/g-p-"])`,"[data-app-action-sidebar-project-row]",".bloom-recent-project"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile-avatar]","[data-bloom-menu-avatar]","[data-bloom-profile] img","[data-bloom-csi-avatar]","[data-bloom-settings-avatar]"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]","[data-bloom-settings-name]","[data-bloom-settings-username]",c.settingsAccountName,c.settingsAccountUsername],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]',"[data-bloom-settings-email]",c.settingsAccountEmail],hover:!1},accountAge:{selectors:["[data-bloom-settings-age]",c.settingsAccountAge],hover:!1},accountPlan:{selectors:["[data-bloom-settings-plan]",c.settingsAccountPlan],hover:!1},headerTitle:{selectors:["#page-header h1",'[data-testid="conversation-title"]','[data-testid="thread-title"]',"header [data-conversation-title]"],hover:!1}}}var pm=b({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar, including on the official Settings page.",default:!0},accountName:{type:"boolean",description:"Blur the account name and username, including on the official Settings page.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email, including on the official Settings page.",default:!0},accountAge:{type:"boolean",description:"Blur the age or birth year on the official Settings account page.",default:!0},accountPlan:{type:"boolean",description:"Blur the plan on the official Settings account page.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function Av(e,t){let o=[`:is(${e}):hover`,`.bloom-recent-item:hover :is(${e})`,`:is(${e})[${Ht}]`];return t&&o.push(`${t}:hover`,`${t}:hover :is(${e})`,`${t}:is(${e}):hover`,`${t}[${Ht}]`,`${t}[${Ht}] :is(${e})`),o.join(",")}function wv(){let e=vv();return Object.entries(e).filter(([t])=>pm.store[t]).map(([,t])=>{let o=t.selectors.join(",");if(!t.hover)return`:is(${o}){${mm}}`;let n="row"in t?t.row:void 0;return`:is(${o}){${mm}}${Av(o,n)}{filter:none!important}`}).join(`
`)}function Sv(e,t){for(let o of document.elementsFromPoint(e,t))if(o instanceof Element){let n=o.closest(yv);if(n)return n}return null}function xs(e){for(let t of document.querySelectorAll(`[${Ht}]`))t!==e&&t.removeAttribute(Ht);e&&!e.hasAttribute(Ht)&&e.setAttribute(Ht,"")}var Eo,xv=Xe(()=>{Eo&&xs(Sv(Eo.clientX,Eo.clientY))});function ws(e){Eo=e,xv()}function Ev(e){e.relatedTarget instanceof Node&&document.documentElement.contains(e.relatedTarget)||(Eo=void 0,xs(null))}var Ss,ri,gm=g({name:"StreamerMode",description:"Blur conversation titles, project names and your account details, including official Settings, while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:pm,styles:wv,start(){Ss=Pe(),ri=new AbortController;let e={capture:!0,signal:ri.signal,passive:!0};document.addEventListener("pointerover",ws,e),document.addEventListener("pointermove",ws,e),document.addEventListener("pointerout",ws,e),window.addEventListener("pointerleave",Ev,e)},stop(){ri?.abort(),ri=void 0,Eo=void 0,xs(null),Ss?.(),Ss=void 0}});var hm=b({openNewAsTemporary:{type:"boolean",description:"Open New chat as a temporary chat.",default:!1}}),qv=/^(?:new chat|新聊天)$/i,ii;function Tv(e){return e?"/?temporary-chat=true":"/"}function Cv(e){let t=Tv(e);`${location.pathname}${location.search}`===t||e&&ke()&&location.pathname==="/"||location.assign(t)}function Mv(e){if(e.closest("[data-bloom]"))return!1;try{let t=new URL(e.href,location.origin);return t.origin===location.origin&&t.pathname==="/"}catch{return!1}}function Lv(e){return e.closest("[data-bloom], [data-app-action-sidebar-project-row]")?!1:qv.test(e.getAttribute("aria-label")??p(e.textContent??""))}function kv(e){if(!hm.store.openNewAsTemporary||ke())return;let{target:t}=e;if(!(t instanceof Element))return;let o=t.closest("a[href], button"),n=o instanceof HTMLAnchorElement?Mv(o):!!o&&Lv(o);!o||!n||o.closest(`${c.sidebarScroll}, ${c.rail}, ${c.oldSidebar}, nav`)&&(e.preventDefault(),e.stopPropagation(),Cv(!0))}function bm(){for(let e of document.querySelectorAll('[data-bloom="temporary-chat"]'))e.remove()}var ym=g({name:"TemporaryChat",description:"Optionally open New chat as a temporary chat. No extra sidebar button.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"ghost",enabledByDefault:!0,settings:hm,start(){bm(),ii=new AbortController,document.addEventListener("pointerdown",kv,{capture:!0,signal:ii.signal})},stop(){ii?.abort(),ii=void 0,bm()}});var pt=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),Es=b({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function Iv(){let e=[`${pt}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${pt}>*{margin-block:0!important}`];return Es.store.italic||e.push(`${pt}{font-style:inherit!important}`),Es.store.quotes||(e.push(`${pt}{quotes:none!important}`),e.push(`${pt}::before,${pt}::after,${pt} p::before,${pt} p::after{content:none!important}`)),e.join(`
`)}var vm=g({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:Es,styles:Iv});var Bv=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],Ov=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",Pv='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',Am=b({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function Rv(){let e=`${Am.store.width}rem`;return`:is(${Ov}){${Bv.map(t=>`${t}:${e}!important`).join(";")}}:is(${Pv}){max-width:min(100%, ${e})!important}`}var wm=g({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:Am,styles:Rv});var Dv=[Bc,dc,Xc,su,yu,wu,Su,Eu,Bu,Yu,$u,od,bd,yd,vd,Ed,Td,Fd,Jd,nm,am,dm,gm,ym,vm,wm],qs=Dv;var Hv=new q("Bloom"),Sm="2.0.130";var Ts=0,ai;function Nv(){Ts++,ai?.(),ai=void 0,al(),Mo(),Ln()}async function Cs(){let e=++Ts,t=()=>e===Ts;Mo(),Ln(),vl();for(let o of qs)o.updatedAt=Yl[o.name];Vs(qs),Qs(),$s(),indexedDB.deleteDatabase("bloompp"),Nt("base",ll),Hl(),Hn("Init"),Yn().then(()=>{t()&&(Rs(),Hn("DOMContentLoaded"))}),await wl(),t()&&(Hn("HostReady"),ai?.(),ai=Gl(),il(),Hv.info(`Bloom++ ${Sm} ready`))}var Uv=new q("Boot");window===window.top&&(Hs(ie.Bloom),Ns(Ms),Cs().catch(e=>Uv.error("Startup failed",e)));})();
