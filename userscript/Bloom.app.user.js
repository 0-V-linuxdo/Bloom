// ==UserScript==
// @name         Bloom++ (ChatGPT app)
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.130
// @description  Bloom++ host for the official ChatGPT macOS app. Injected over loopback CDP; not a web userscript.
// @author       0-V-linuxdo & Bloom contributors
// @homepageURL  https://github.com/0-V-linuxdo/Bloom
// @supportURL   https://github.com/0-V-linuxdo/Bloom/issues
// @match        app://*/*
// @run-at       document-start
// @grant        none
// @license      GPL-3.0-or-later
// ==/UserScript==

/* Bloom++ v2.0.130 ChatGPT app host. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var od=Object.defineProperty;var nd=(t,e)=>{for(var o in e)od(t,o,{get:e[o],enumerable:!0})};var T=class{constructor(e){this.tag=e}log(e,o){console[e](`[Bloom++] [${this.tag}]`,...o)}debug(...e){this.log("debug",e)}info(...e){this.log("info",e)}warn(...e){this.log("warn",e)}error(...e){this.log("error",e)}};var et=(t,e,o)=>Math.min(o,Math.max(e,t)),P=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),qr=t=>`${t}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,At=(t,e)=>t.length>e?`${t.slice(0,e-1)}\u2026`:t,g=t=>t.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function Pa(t,e){return`${t} ${e}${t===1?"":"s"}`}async function _o(t){if(typeof GM_setClipboard=="function"){GM_setClipboard(t,"text");return}await navigator.clipboard.writeText(t)}function tn(t){try{return JSON.parse(t)}catch{return}}var gt=typeof unsafeWindow>"u"?window:unsafeWindow,rd=200,id=300;function en(t){return new Promise((e,o)=>GM_xmlhttpRequest({url:t,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=rd&&n<id?e(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var ad=new T("Styles"),zt=new Map,so=new Set,le=new Map,Tr=!0,Oa=t=>t.replaceAll(/[^A-Za-z0-9_-]/g,"_"),sd=t=>`:where(:root){--bloom-sheet-${Oa(t)}:1}`,ld=(t,e)=>`${sd(t)}${e}`,Ra=t=>`bloom-style-${t}`;function Ha(t){try{return[...t.cssRules].map(e=>e.cssText).join(`
`)}catch{return""}}function cd(t,e){let o=Ha(t);return o?o.includes(`--bloom-sheet-${Oa(e)}`)?!0:e==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):e==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):e==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function Da(t){let e=Ha(t);return e?!!(e.includes("--bloom-")||e.includes(".bloom-")||e.includes("[data-bloom")||e.includes("--bloom-sheet-")||e.includes("blur(6px)")&&e.includes("data-app-action-sidebar-thread-title")||e.includes("--composer-adjacent-max-width")&&e.includes("--thread-content-max-width")||e.includes("--composer-layout-surface-backdrop-filter")):!1}function Na(){let t=document.adoptedStyleSheets.filter(e=>!so.has(e)&&!Da(e));document.adoptedStyleSheets=[...t,...zt.values()]}function Ua(t){document.readyState==="loading"||t.parentNode===document.head||document.head.append(t)}function ud(t,e){let o=le.get(t);o||(o=document.createElement("style"),o.id=Ra(t),le.set(t,o)),o.textContent!==e&&(o.textContent=e),Ua(o)}function on(t,e){let o=ld(t,e);if(Tr)try{let n=zt.get(t);n||(n=new gt.CSSStyleSheet,zt.set(t,n),so.add(n)),n.replaceSync(o),Na();return}catch(n){ad.warn("Constructed style sheets unavailable, using <style> after parsing",n),Tr=!1;let r=zt.get(t);r&&so.delete(r),zt.delete(t)}ud(t,o)}function lo(t){let e=zt.get(t);e&&(so.delete(e),zt.delete(t)),le.get(t)?.remove(),le.delete(t);for(let o of document.querySelectorAll(`style[id="${Ra(t)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==e&&!cd(o,t)),Tr&&Na()}catch{}}function co(){zt.clear(),so.clear();for(let t of le.values())t.remove();le.clear();for(let t of document.querySelectorAll("style[id^='bloom-style-']"))t.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(t=>!Da(t))}catch{}}function Fa(){for(let t of le.values())Ua(t)}var D=t=>(...e)=>e.map(o=>t+o).join(" "),nn=(...t)=>t.filter(Boolean).join(" "),wt=t=>t.length?`${t.map(e=>`${e}:not([data-bloom])`).join(",")}{display:none!important}`:"";var Ka="__bloomHost",Mr=new T("Boot"),dd=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),md=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function rn(){if(!(typeof document>"u"||!document.documentElement)){for(let t of document.querySelectorAll(dd))t.remove();for(let t of md)for(let e of document.querySelectorAll(`[${t}]`))e.removeAttribute(t);for(let t of document.querySelectorAll("[data-bloom-text]"))t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text")}}function pd(t){if(Mr.warn("Replacing another Bloom++ instance",t.VERSION),t.destroy){t.destroy();return}for(let e of t.plugins?.values()??[]){try{e.stop?.()}catch(o){Mr.error("Failed to stop previous plugin",o)}e.styles="",e.start=void 0}co()}function Ya(t){let e=gt,o=new Set;for(let n of[t,e.Bloom,e[Ka]])if(!(!n||o.has(n))){o.add(n);try{pd(n)}catch(r){Mr.error("Failed to retire Bloom++",r)}}rn()}function Ga(t){let e=gt;try{delete e.Bloom}catch{}Object.defineProperty(e,"Bloom",{value:t,configurable:!0,writable:!0}),Object.defineProperty(e,Ka,{value:t,configurable:!0,writable:!0})}var Ia={};nd(Ia,{VERSION:()=>td,destroy:()=>bb,init:()=>ka,plugins:()=>X});var fd=new T("Dom");function s(t,e={},...o){let n=document.createElement(t);e.class&&(n.className=e.class),e.text!=null&&(n.textContent=e.text),e.title&&(n.title=e.title);for(let[r,i]of Object.entries(e.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(e.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var ja=document.createElement("template");function za(t){return ja.innerHTML=t.trim(),ja.content.firstElementChild.cloneNode(!0)}var it=t=>t instanceof HTMLElement&&t.isConnected&&t.getClientRects().length>0&&!t.closest("[inert]"),xt=(t,e=document)=>[...e.querySelectorAll(t)].find(it)??null,gd=16,hd="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function ln(t,e){let o=setInterval(t,e),n;try{n=new Worker(URL.createObjectURL(new Blob([hd],{type:"text/javascript"}))),n.addEventListener("message",t),n.postMessage(e)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function Cr(t){document.hidden?setTimeout(t,gd):requestAnimationFrame(t)}function Qt(t){let e=!1;return()=>{e||(e=!0,Cr(()=>{e=!1;try{t()}catch(o){fd.error("Scheduled task failed",o)}}))}}var an=new Set,sn=[],uo,bd=Qt(()=>{let t=sn;sn=[];for(let e of an)e(t)});function I(t){return an.add(t),uo||(uo=new MutationObserver(e=>{sn.push(...e),bd()}),uo.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),t([]),()=>{an.delete(t),!an.size&&(uo?.disconnect(),uo=void 0,sn=[])}}var yd=t=>t instanceof Element&&(t.hasAttribute("data-bloom")||!!t.closest("[data-bloom]")),G=t=>!t.length||t.some(e=>!yd(e.target)),vd=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function ce(t,e){if(e==null){t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text");return}t.style.setProperty("--bloom-text",vd(e)),t.getAttribute("data-bloom-text")!==e&&t.setAttribute("data-bloom-text",e)}function b(t){return t}var Ad=new T("Storage");function cn(t){try{return localStorage.getItem(t)??void 0}catch{return}}function un(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch(o){Ad.warn("localStorage write failed",o)}}function Qa(t,e){addEventListener("storage",o=>{o.key===t&&e(o.newValue)})}var Lr="BloomSettings",wd=100,Wt={plugins:{}},dn=new Set,kr=new Set,Ie;function Wa(t){let e=t;for(let o=0;typeof e=="string"&&o<2;o++)e=tn(e);return!P(e)||!P(e.plugins)||!Object.keys(e.plugins).length?null:e}function Va(){let t=Wa(cn(Lr));t&&(Wt.plugins=t.plugins)}var Ja=(t,e)=>`${t}
${e}`;function Ir(){Ie=void 0,kr.clear(),un(Lr,Wt)}function xd(t){let e=Wa(t);if(!e)return;let o=[];for(let n of new Set([...Object.keys(Wt.plugins),...Object.keys(e.plugins)])){let r=Wt.plugins[n]??={},i=P(e.plugins[n])?e.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))kr.has(Ja(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of dn)i(n,r)}function Br(){Ie&&(clearTimeout(Ie),Ir())}function Za(t){let e=Object.keys(Wt.plugins).filter(o=>!t.has(o));if(!e.length)return e;for(let o of e)delete Wt.plugins[o];return clearTimeout(Ie),Ir(),e}var at=(t,e)=>Wt.plugins[t]?.[e];function ht(t,e,o){let n=Wt.plugins[t]??={};o===void 0?delete n[e]:n[e]=o,kr.add(Ja(t,e)),clearTimeout(Ie),Ie=setTimeout(Ir,wd);for(let r of dn)r(t,e)}function Be(t){return dn.add(t),()=>void dn.delete(t)}function Pr(t){return t.type==="component"?void 0:t.default}function y(t){let e={def:t,pluginName:"",store:new Proxy({},{get:(o,n)=>at(e.pluginName,n)??(t[n]&&Pr(t[n])),set:(o,n,r)=>(ht(e.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(t))t[o].type!=="custom"&&at(e.pluginName,o)!==void 0&&ht(e.pluginName,o)}};return e}var $a=t=>{let e=()=>{let o=at("Settings",t);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>e().includes(o),list:e,toggle(o){let n=e();ht("Settings",t,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},mn=$a("pinnedPlugins"),pn=$a("starredPlugins");addEventListener("pagehide",Br);Qa(Lr,xd);var fo=new T("PluginManager"),X=new Map,Vt=new Set,gn=new Set,Or=new Set,mo=new Map,Sd=2880*60*1e3;function Xa(t){for(let e of t)e.settings&&(e.settings.pluginName=e.name),X.set(e.name,e)}var _a=()=>{let t=at("Settings","knownPlugins");return P(t)?t:null};function ts(){let t=Za(new Set(X.keys()));t.length&&fo.info(`Dropped settings of removed plugins: ${t.join(", ")}`);let e=_a(),o=Date.now(),n={...e},r=[...X.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=e?o:0;for(let i of Object.keys(n))X.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(e)&&ht("Settings","knownPlugins",n)}var es=t=>{let e=_a()?.[t];return!!e&&Date.now()-e<Sd},os=t=>mo.get(t);function ns(){for(let t of Or)t()}function Rr(t,e){let o=mo.get(t);(e?o?.join(`
`)===e.join(`
`):!o)||(e?mo.set(t,e):mo.delete(t),ns())}var Pt=t=>!!t.required||(at(t.name,"enabled")??!!t.enabledByDefault),Hr=t=>Vt.has(t),po=t=>`plugin-${t.name}`;function rs(t){if(!t.styles)return;let e=typeof t.styles=="function"?t.styles():t.styles;e?on(po(t),e):lo(po(t))}function is(t){if(!Vt.has(t.name))try{rs(t),t.start?.(),Vt.add(t.name)}catch(e){lo(po(t)),fo.error(`Failed to start ${t.name}`,e)}}function hn(t){Vt.delete(t.name),lo(po(t));try{t.stop?.()}catch(e){fo.error(`Failed to stop ${t.name}`,e)}}var Dr=t=>t.startAt??"HostReady";function as(t){if(Pt(t)){gn.has(Dr(t))&&is(t);return}hn(t)}function bn(t){gn.add(t);for(let e of X.values())Dr(e)===t&&as(e);fo.info(`${t}: ${[...Vt].join(", ")}`)}function ss(t){hn(t)}function ls(t){Pt(t)&&gn.has(Dr(t))&&is(t)}function cs(t,e){ht(t.name,"enabled",e),Br()}function Ed(){for(let t of X.values())t.required||Pt(t)||(Vt.has(t.name)?hn(t):lo(po(t)))}var fn;function us(){fn?.(),fn=I(()=>Ed())}function ds(){fn?.(),fn=void 0;for(let t of X.values())hn(t);Vt.clear(),gn.clear(),mo.clear()}function ms(t){return Or.add(t),()=>void Or.delete(t)}Be((t,e)=>{let o=X.get(t);if(o){if(e==="enabled"){typeof at(t,"enabled")=="boolean"&&as(o),ns();return}if(Vt.has(t))try{rs(o),o.onSettingsChange?.(e)}catch(n){fo.error(`Settings change failed for ${t}`,n)}}});var ps=`/*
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
`;var Td=new T("Events");function Pe(){let t=new Map;return{on(e,o){let n=t.get(e);return n||t.set(e,n=new Set),n.add(o),()=>void n.delete(o)},emit(e,o){for(let n of t.get(e)??[])try{n(o)}catch(r){Td.error(`Listener for ${String(e)} failed`,r)}}}}function fs(t,e){let o=t instanceof Element?[t,...t.querySelectorAll("*")]:[...t.querySelectorAll("*")];for(let n of o){let r=n.shadowRoot;r&&(e(r),fs(r,e))}}function Jt(t,e=document){let o=[...e.querySelectorAll(t)];return fs(e,n=>o.push(...n.querySelectorAll(t))),o}var Ot=(t,e=document)=>Jt(t,e).find(it)??null;var c={rail:"[data-app-navigation-rail]",sidebarScroll:"[data-app-action-sidebar-scroll]",sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"[data-app-action-sidebar-scroll]",oldRail:"[data-app-navigation-rail]",oldProfile:'button[aria-label="Open profile menu" i]',threadRow:"[data-app-action-sidebar-thread-row]",threadSelected:"[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected='true']",threadTitle:"[data-app-action-sidebar-thread-title]",projectRow:"[data-app-action-sidebar-project-row]",projectLabel:"[data-app-action-sidebar-project-label]",destination:"[data-sidebar-destination]",conversationLink:"[data-app-action-sidebar-thread-row]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:"[data-turn-key]",turn:"[data-turn-key]",messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",userBubble:'[class~="group/user-message"]',assistantReply:"[data-response-annotation-target]",assistantSentTime:"[data-assistant-message-sent-time]",oldThread:"[data-app-action-timeline-scroll]",turnActions:'.turn-action-controls, [class*="turn-action-controls"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery, [class*='recovery']",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composer:"[data-chatgpt-composer], [data-composer-input]",composerInput:'[data-composer-input] [contenteditable="true"].ProseMirror, [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:"[data-chatgpt-composer]",sendButton:'button[aria-label="Send" i], button[aria-label="Send prompt" i], button[aria-label="Send message" i]',stopButton:'button[aria-label="Stop" i], button[aria-label^="Stop " i], button[aria-label="\u505C\u6B62" i], button[aria-label^="\u505C\u6B62"]',composerFooter:"[data-chatgpt-composer]",modelTrigger:'button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i], [data-chatgpt-composer] button[aria-haspopup="menu"]',modelItem:'[role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitem"]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [role="main"] h1:not([aria-hidden="true"]), [data-testid="home-heading"], [data-homepage-takeover] h1, .heading-xl, [class~="heading-xl"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',headerTitle:"[data-thread-title], [data-thread-title-trigger]",profile:'button[aria-label="Open profile menu" i]',settingsNav:'nav[aria-label="Settings" i], nav[aria-label="\u8BBE\u7F6E"], nav[aria-label="\u8A2D\u5B9A"]',settingsAccountName:"#account-name",settingsAccountUsername:"#account-username",settingsAccountEmail:"#account-email",settingsAccountPlan:"#account-plan",settingsAccountAge:"#account-age-verification",rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var gs=/[​-‍﻿]/g,st=()=>Ot(c.composerInput),go=t=>t instanceof HTMLElement&&t.matches(c.composerInput),lt=(t=st())=>t?.closest("form")??t?.closest(c.composer)??Ot(c.composer);function Z(t=st()){if(!t)return"";if(t instanceof HTMLTextAreaElement)return t.value.replace(gs,"").trim();let e=t.cloneNode(!0);for(let n of e.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...e.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:e.textContent??"").replace(gs,"").trim()}var Md=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function hs(t,e){let o=e?"insertText":"deleteContentBackward";t.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:o,data:e||null})),t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:o,data:e||null}))}function Rt(t,e=st()){if(!e)return!1;if(e.focus(),e instanceof HTMLTextAreaElement)return Md?.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0})),e.setSelectionRange(t.length,t.length),!0;let o=getSelection();return o?.selectAllChildren(e),typeof document.execCommand=="function"?t?document.execCommand("insertText",!1,t):document.execCommand("delete"):hs(e,t),Z(e)!==t.trim()&&hs(e,t),o?.selectAllChildren(e),o?.collapseToEnd(),!0}function bs(t,e){let o=t;for(;o&&o!==e;){if(o instanceof HTMLElement&&o.parentElement===e)return o;o=o.parentNode}return null}function ys(t,e,o){let n=document.createRange();return n.selectNodeContents(t),o?n.setEnd(e.startContainer,e.startOffset):n.setStart(e.endContainer,e.endOffset),n.toString().includes(`
`)?!0:!!n.cloneContents().querySelector("br")}function vs(t){if(t instanceof HTMLTextAreaElement){let{selectionStart:p,selectionEnd:E,value:f}=t;return{first:!f.slice(0,p).includes(`
`),last:!f.slice(E).includes(`
`)}}let e=getSelection();if(!e?.rangeCount||!t.contains(e.anchorNode))return{first:!0,last:!0};let o=e.getRangeAt(0),n=[...t.children].filter(p=>p instanceof HTMLElement),r=bs(o.startContainer,t),i=bs(o.endContainer,t),a=!r||r===n[0],d=!i||i===n[n.length-1],l=o.getBoundingClientRect(),u=(r??t).getBoundingClientRect(),m=Number.parseFloat(getComputedStyle(r??t).lineHeight)||24;return l.height?{first:a&&l.top-u.top<m,last:d&&u.bottom-l.bottom<m}:{first:a&&!ys(r??t,o,!0),last:d&&!ys(i??t,o,!1)}}var As=t=>{let e=lt();return(e&&Ot(t,e))??Ot(t)},Nr=()=>As(c.stopButton),Cd=()=>{let t=As(c.sendButton);return t&&!t.matches(c.stopButton)?t:null};function ws(){let t=Cd();if(t){t.disabled||t.click();return}st()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var xs=()=>it(Nr());var yn=new T("AppProtocol"),ho=Pe();function Ld(t){let e=t;if(typeof e=="string")try{e=JSON.parse(e)}catch{return null}if(Array.isArray(e)||!e||typeof e!="object")return null;let o=e,n=o.notification&&typeof o.notification=="object"?o.notification:o;if(typeof n.method!="string")return null;let r=n.params&&typeof n.params=="object"?n.params:void 0;return{method:n.method,params:r}}function bo(t){if(Array.isArray(t)){for(let o of t)bo(o);return}let e=Ld(t);e&&ho.emit("note",e)}var Fr=new WeakMap,Ur=new WeakMap;function kd(t,e){let o=Fr.get(t);if(o)return o;let n=r=>{bo(r.data),typeof t=="function"?t.call(e,r):t.handleEvent(r)};return Fr.set(t,n),n}function Id(){let t=MessagePort.prototype,e=t.addEventListener,o=t.removeEventListener;t.addEventListener=function(r,i,a){return r!=="message"?e.call(this,r,i,a):e.call(this,r,kd(i,this),a)},t.removeEventListener=function(r,i,a){return r!=="message"?o.call(this,r,i,a):o.call(this,r,Fr.get(i)??i,a)};let n=Object.getOwnPropertyDescriptor(t,"onmessage");n?.set&&Object.defineProperty(t,"onmessage",{configurable:!0,enumerable:n.enumerable,get(){return Ur.has(this)?Ur.get(this):n.get?.call(this)},set(r){Ur.set(this,r),n.set.call(this,function(a){bo(a.data),r?.call(this,a)})}})}function Bd(){let t=window.electronBridge,e=t?.subscribeToWorkerMessages;if(!(!t||typeof e!="function"))try{t.subscribeToWorkerMessages=(o,n)=>e.call(t,o,r=>{bo(r),n(r)})}catch(o){yn.warn("electronBridge.subscribeToWorkerMessages is not writable",o)}}function Pd(){addEventListener("message",t=>bo(t.data));try{Id()}catch(t){yn.warn("MessagePort wrap failed",t)}try{Bd()}catch(t){yn.warn("electronBridge wrap failed",t)}yn.info("Listening for app-server notifications")}Pd();var Od=new T("AppRoute"),Rd=500,wn=new Set,xn=null,vn=null,An;var Ss=t=>t.replace(/^local:/,"").split(":").at(-1)??t;function Oe(t,e){return!t||!e?t===e:t===e?!0:t.endsWith(e)||e.endsWith(t.replace(/^local:/,""))||Ss(t)===Ss(e)}function Hd(){return Jt(c.threadRow).find(e=>{let o=e.getAttribute("data-app-action-sidebar-thread-selected"),n=e.getAttribute("data-app-action-sidebar-thread-active"),r=e.getAttribute("aria-current");return o==="true"||n==="true"||r==="page"||r==="true"})?.getAttribute("data-app-action-sidebar-thread-id")??null}function Dd(){return document.querySelector(c.composerConversation)?.getAttribute("data-above-composer-conversation-id")?.trim()||null}function w(){let t=Hd(),e=Dd(),o=t??(vn&&e&&Oe(vn,e)?vn:e);return vn=o,o}var Re=()=>!w(),qs=()=>!1,ue=()=>!1;function Es(){let t=w();if(Oe(t,xn))return;let{href:e}=location,o={prevHref:e,href:e,prevId:xn,id:t};xn=t;for(let n of wn)try{n(o)}catch(r){Od.error("Route listener failed",r)}}function Nd(){let t=new MutationObserver(Es);(()=>{document.body&&t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-app-action-sidebar-thread-selected","data-app-action-sidebar-thread-id","data-above-composer-conversation-id"]})})();let o=setInterval(Es,Rd);return()=>{t.disconnect(),clearInterval(o)}}function St(t){return wn.add(t),An||(xn=w(),An=Nd()),()=>{wn.delete(t),!wn.size&&(An?.(),An=void 0)}}var Ud=250,Fd=400,$=Pe(),de=!1,He=null,fe=!1,me="done",pe=!1,Ts=!1,ct=()=>({generating:de,conversationId:w()}),Kd=t=>{if(!t)return!0;let e=w();return e?e===t||e.endsWith(t)||t.endsWith(e.replace(/^local:/,"")):!0};function Yd(t){return t==="interrupted"||t==="aborted"||t==="cancelled"?"stopped":t==="failed"||t==="error"?"error":"done"}function Gd(){return pe||xs()}function jd(t){He=null,de=!1,pe=!1,$.emit("fall",{conversationId:w(),outcome:t}),fe=!1,me="done"}function zd(){let t=Gd();t&&!de&&(de=!0,fe=!1,me="done",$.emit("rise",{conversationId:w()})),t||!de?He=null:He==null?He=Date.now():Date.now()-He>=Fd&&jd(fe?"stopped":me)}function yo(){zd(),$.emit("tick",ct())}function Qd({prevId:t,id:e}){Oe(t,e)||(de&&(pe=!1,He=null,de=!1,fe=!1,me="done",$.emit("fall",{conversationId:t,outcome:"left"})),$.emit("context",{prevId:t,id:e,migrated:!t&&!!e}),yo())}function Wd(t){if(Kd(t.params?.threadId)){if(t.method==="turn/started"){pe=!0,yo();return}if(t.method==="turn/interrupt"){pe=!1,me="stopped",fe=!0,yo();return}t.method==="turn/completed"&&(pe=!1,me=Yd(t.params?.turn?.status),me==="stopped"&&(fe=!0),yo())}}function Vd(t){t.target instanceof Element&&t.target.closest(c.stopButton)&&(fe=!0,pe=!1)}function Ms(){Ts||(Ts=!0,ho.on("note",Wd),St(Qd),document.addEventListener("click",Vd,!0),ln(yo,Ud))}var Jd="__reactContainer$",Cs="__reactFiber$";function Yr(){return document.readyState!=="loading"?Promise.resolve():new Promise(t=>document.addEventListener("DOMContentLoaded",()=>t(),{once:!0}))}var Kr=(t,e)=>Object.keys(t.wrappedJSObject??t).some(o=>o.startsWith(e)),Zt=t=>!Kr(document,Jd)||Kr(t,Cs);function Et(){return document.body?Promise.resolve():new Promise(t=>{let e=new MutationObserver(()=>{document.body&&(e.disconnect(),t())});e.observe(document,{childList:!0,subtree:!0})})}async function Gr(){await Et();let t=Date.now()+8e3;for(;!Kr(document.body,Cs)&&Date.now()<t;)await new Promise(e=>setTimeout(e,100))}var Ls={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,NoSidebarNewChat:1795877163e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1795876174e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795890025e3,StreamerMode:1795879567e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var M=t=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,Zd="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",$d={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${Zd}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:M('<path d="M18 6 6 18M6 6l12 12"/>'),gear:M('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:M('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:M('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:M('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:M('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:M('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:M('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:M('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:M('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:M('<path d="m6 9 6 6 6-6"/>'),play:M('<path d="M7 4v16l13-8z"/>'),plus:M('<path d="M12 5v14M5 12h14"/>'),check:M('<path d="m5 12 5 5 9-10"/>'),alert:M('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:M('<path d="M4 5h16v11H9l-5 4z"/>'),layout:M('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:M('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:M('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:M('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:M('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:M('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:M('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:M('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:M('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:M('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:M('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:M('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:M('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:M('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:M('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:M('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:M('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:M('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},N=t=>za($d[t]);function jr(t){if(typeof t.showPopover=="function"){t.setAttribute("popover","manual");try{t.showPopover()}catch{t.matches(":popover-open")||t.removeAttribute("popover")}}}function qt(t,e=document.body){e.append(t),jr(t)}var j="data-bloom-tip",Tt="data-bloom-tip-side",Xd=6,_d=4,Ht=8,tm=200,ut,Qr=null,zr=null,Sn;function em(t){let e=Number(getComputedStyle(t).zoom);return Number.isFinite(e)&&e>0?e:1}function om(t,e){if(!ut)return;let o=t.getBoundingClientRect(),{width:n,height:r}=ut.getBoundingClientRect(),i=e?_d:Xd,a=o.left+o.width/2,d=o.top+o.height/2,l=o.left-i-n,u=o.right+i,m=o.top-i-r,p=o.bottom+i,E=q=>et(q,Ht,innerWidth-n-Ht),f=q=>et(q,Ht,innerHeight-r-Ht),v,A;if(e==="right"||e==="left"){let q=e==="right",H=u+n<=innerWidth-Ht,L=l>=Ht;q&&H||!q&&!L&&H?v=u:L?v=l:v=E(q?u:l),A=f(d-r/2)}else if(e==="bottom"||e==="top"){let q=e==="bottom",H=p+r<=innerHeight-Ht,L=m>=Ht;q&&H||!q&&!L&&H?A=p:L?A=m:A=f(q?p:m),v=E(a-n/2)}else A=p+r<=innerHeight-Ht?p:m,v=E(a-n/2);let C=em(ut);ut.style.left=`${v/C}px`,ut.style.top=`${A/C}px`}function nm(t){Qr=t,ut??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),ut.textContent=t.getAttribute(j);let e=t.getAttribute(Tt);e?ut.setAttribute("data-side",e):ut.removeAttribute("data-side"),qt(ut),om(t,e)}function De(t){if(t===Qr&&ut?.isConnected||t===zr||(zr=t,clearTimeout(Sn),Sn=void 0,Qr=null,ut?.remove(),!t))return;let e=t.hasAttribute(Tt)?tm:0,o=()=>{Sn=void 0,zr===t&&nm(t)};e?Sn=setTimeout(o,e):o()}var ks=t=>t instanceof Element?t.closest(`[${j}]`):null;function Is(){let t=new AbortController,e={passive:!0,signal:t.signal};return document.addEventListener("pointerover",o=>De(ks(o.target)),e),document.addEventListener("pointerout",o=>o.relatedTarget||De(null),e),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&De(ks(o.target)),e),document.addEventListener("focusout",()=>De(null),e),document.addEventListener("pointerdown",()=>De(null),e),()=>{t.abort(),De(null)}}function $t(t,e,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(t),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),e(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function F(t,e,o){return s("button",{class:nn("bloom-button",o&&`bloom-button-${o}`),text:t,attrs:{type:"button","data-bloom":"control"},on:{click:e}})}function V(t,e,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":e,"data-bloom":"control",[j]:e},on:{click:o}},N(t));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function En(t,e,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(e),max:String(o),step:String(n)}});a.value=String(t);let d=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{d.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,d)}function Wr(t,e,o){let n=s("select",{class:"bloom-select"},...e.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=t,n.addEventListener("change",()=>o(n.value)),n}function vo(t,e,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=t,r.addEventListener("change",()=>e(r.value)),r}var qn=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],Bs=1,Ne={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Vr=t=>Object.hasOwn(Ne,t),Jr=t=>at("Settings",t)??Ne[t],Ps=(t,e)=>!Vr(t)||e!==!1||qn.some(o=>o!==t&&Jr(o));function Os(){if(at("Settings","entryRevision")!==Bs){for(let t of qn)ht("Settings",t);ht("Settings","entryRevision",Bs)}}var rm=new T("Themes"),im=/^https:\/\/\S+\.css(?:[?#]|$)/i,am=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,z=y({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function Rs(t){let e=new TextDecoder().decode(await en(t));if(!e.trim())throw new Error("Theme file is empty.");return e}var Tn=(t,e)=>{z.store.themes=z.store.themes.map(o=>o.id===t?{...o,...e}:o)},Hs=t=>{z.store.themes=z.store.themes.filter(e=>e.id!==t)};async function Ds(t){if(!im.test(t))throw new Error("Enter an https URL that ends in .css.");if(z.store.themes.some(n=>n.url===t))throw new Error("This theme is already added.");let e=await Rs(t),o=e.match(am)?.[1]?.trim()||decodeURIComponent(new URL(t).pathname.split("/").pop()??t).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");z.store.themes=[...z.store.themes,{id:qr("theme"),name:o,url:t,css:e,enabled:!0}]}function Ns(t,e,o){if(!e.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");t?Tn(t,{name:e.trim(),css:o}):z.store.themes=[...z.store.themes,{id:qr("theme"),name:e.trim(),css:o,enabled:!0}]}async function sm(){await Promise.all(z.store.themes.filter(t=>t.url&&t.enabled).map(async({id:t,url:e,name:o})=>{try{let n=await Rs(e??"");z.store.themes.find(r=>r.id===t)?.css!==n&&Tn(t,{css:n})}catch(n){rm.warn(`Failed to refresh theme "${o}"`,n)}}))}var Us=b({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:z,styles:()=>[...z.store.themes.filter(t=>t.enabled).map(t=>t.css),z.store.quickCssEnabled?z.store.quickCss:""].join(`
`),start(){sm()}});var Q=D("bloom-settings-"),lm=3e3,Fs=(t,e)=>{let o=s("textarea",{class:`bloom-input ${Q("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":e}});return o.value=t,o},Zr=(t,e)=>s("div",{class:Q("section-header")},s("div",{class:Q("field-label"),text:t}),s("div",{class:Q("field-desc"),text:e}));function Ks(){let{quickCss:t,quickCssEnabled:e}=z.store,o=Fs(t,"Quick CSS");return o.disabled=!e,o.addEventListener("input",()=>{z.store.quickCss=o.value}),s("div",{class:Q("section")},s("div",{class:Q("field","field-inline")},Zr("Quick CSS","Your own CSS, applied on every page as you type."),$t(e,n=>{z.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function Ys(){let t=s("div",{class:Q("section")}),e=null,o=()=>s("div",{class:Q("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),u=o(),m=F("Add",async()=>{m.disabled=!0,u.textContent="";try{await Ds(l.value.trim()),d()}catch(p){u.textContent=p instanceof Error?p.message:String(p),m.disabled=!1}});return s("div",{class:Q("section-block")},Zr("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:Q("section-row")},l,m),u)}function r(){let l=e==="new"?null:e,u=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});u.value=l?.name??"";let m=Fs(l?.css??"","Theme CSS"),p=o();return s("div",{class:Q("section-block")},u,m,p,s("div",{class:Q("section-row")},F("Save",()=>{try{Ns(l?.id??null,u.value,m.value),e=null,d()}catch(E){p.textContent=E instanceof Error?E.message:String(E)}}),F("Cancel",()=>{e=null,d()})))}function i(){return s("div",{class:Q("section-block")},s("div",{class:Q("field","field-inline")},Zr("Local themes","CSS stored only on this device."),!e&&F("New local theme",()=>{e="new",d()})),e&&r())}function a(l){let u,m=V("trash","Remove",()=>{if(u){clearTimeout(u),Hs(l.id),d();return}m.setAttribute("aria-pressed","true"),m.setAttribute(j,"Click again to remove"),u=setTimeout(()=>{u=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(j,"Remove")},lm)});return s("div",{class:Q("theme")},s("div",{class:Q("theme-text")},s("div",{class:`${Q("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${Q("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?V("copy","Copy URL",()=>void _o(l.url??"")):V("edit","Edit",()=>{e=l,d()}),m,$t(l.enabled,p=>Tn(l.id,{enabled:p}),`Enable ${l.name}`))}function d(){let{themes:l}=z.store;t.replaceChildren(n(),i(),l.length?s("div",{class:Q("themes")},...l.map(a)):s("div",{class:Q("empty"),text:"No themes yet."}))}return d(),t}var cm=new T("SettingsPanel"),h=D("bloom-settings-"),um=10080*60*1e3,dm=3e3,Gs="Toggle features. Some need a reload. Click the sliders icon to configure.",mm="Paused: can't find its place on this page.",pm=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],fm=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],gm=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],hm={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},zs=new Set(["chat","ui","privacy"]),W=null,Ao="plugins",he="all",$r="all",Mn="",Xr=[],Qs=()=>[...X.values()].filter(t=>!t.hidden),bm=t=>!!t.updatedAt&&Date.now()-t.updatedAt<um;function ym(t){switch(he){case"favorites":return pn.has(t.name);case"recent":return bm(t);case"all":return!0;case"other":return!t.tags.some(e=>zs.has(e));case"chat":case"ui":case"privacy":return t.tags.includes(he)}}function vm(t){switch($r){case"all":return!0;case"enabled":return Pt(t);case"disabled":return!Pt(t)}}function Am(t){let e=Mn.trim().toLowerCase();return!e||[t.name,t.description,...t.tags].some(o=>o.toLowerCase().includes(e))}function wm(t){let e=mn.list(),o=n=>e.includes(n.name)?e.indexOf(n.name):e.length;return he==="recent"?t.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):t.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var Ws=t=>t.settings?.def??{},ei=t=>Object.values(Ws(t)).some(e=>e.type!=="custom");function xm(t,e,o){let n=at(t.name,e)??Pr(o),r=i=>{if(t.name==="Settings"&&!Ps(e,i))return!1;ht(t.name,e,i)};switch(o.type){case"boolean":return $t(n,r,o.description??e);case"slider":return En(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Wr(n,o.options,r);case"string":return vo(n,r,o.placeholder);case"number":return vo(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:h("component")});return Xr.push(o.render(i)),i}case"custom":return null}}var Sm=t=>t.replaceAll(/([A-Z])/g," $1").replace(/^./,e=>e.toUpperCase());function oi(t){if(!W)return;let e=Object.entries(Ws(t)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let d=xm(t,i,a),l=a.type==="boolean",u=a.type!=="component"&&s("div",{class:h("field-label"),text:Sm(i)}),m=a.description&&s("div",{class:h("field-desc"),text:a.description});return s("div",{class:h("field",l?"field-inline":"field-stacked")},(u||m)&&s("div",{class:h("field-text")},u,m),d)}),o,n=F("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},dm);return}clearTimeout(o),t.settings?.reset(),Ue(),oi(t)},"danger"),r=s("div",{class:h("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&Ue()}},s("div",{class:h("popup"),attrs:{role:"dialog","aria-label":`${t.name} settings`}},s("div",{class:h("popup-header")},s("div",{class:h("card-icon")},N(t.icon)),s("div",{class:h("popup-title")},s("div",{class:h("card-name"),text:t.name}),s("div",{class:h("popup-authors"),text:t.authors.join(", ")})),V("close","Close",Ue)),s("p",{class:h("popup-desc"),text:t.description}),s("div",{class:h("fields")},...e),s("div",{class:h("popup-footer")},n)));W.querySelector(`.${h("modal")}`)?.append(r)}function Ue(){for(let t of Xr)t();Xr=[],W?.querySelector(`.${h("popup-backdrop")}`)?.remove()}function js(t){let e=Pt(t),o=pn.has(t.name),n=mn.has(t.name),r=!!t.required,i=os(t.name);return s("div",{class:[h("card",e?"card-on":"card-off"),r?h("card-required"):""].filter(Boolean).join(" ")},s("div",{class:h("card-top")},s("div",{class:h("card-icon")},N(t.icon)),s("div",{class:h("card-actions")},V("star",o?"Unstar":"Star",()=>{pn.toggle(t.name),ge()},o),r?null:V("pin",n?"Unpin":"Pin to top",()=>{mn.toggle(t.name),ge()},n),r?s("span",{class:h("required-mark"),attrs:{"aria-label":"Required",[j]:"This plugin is required for Bloom++ to work"}},N("alert")):null,ei(t)&&V("gear","Settings",()=>oi(t)),$t(e,a=>cs(t,a),r?`${t.name} is required`:`Enable ${t.name}`,r))),s("div",{class:h("card-name")},t.name,es(t.name)&&s("span",{class:h("new-badge"),text:"New"})),s("div",{class:h("card-desc"),text:t.description,title:t.description}),i&&s("div",{class:h("card-issue"),attrs:{[j]:`Missing: ${i.join(", ")}`}},N("alert"),s("span",{text:mm})),s("div",{class:h("card-footer"),text:t.authors.join(", ")}))}function Vs(){let t=Qs().some(o=>!o.tags.some(n=>zs.has(n)));W?.querySelector(`.${h("tabs")}`)?.replaceChildren(...pm.filter(o=>o.id!=="other"||t).map(o=>s("button",{class:h("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===he)},on:{click:()=>{he=o.id,Vs(),ge()}}})))}function ge(){if(!W)return;let t=Qs().filter(ym),e=W.querySelector(`.${h("search")} input`);e&&(e.placeholder=`Search ${Pa(t.length,"plugin")}...`);let o=wm(t.filter(u=>Am(u)&&vm(u))),n=he==="all",r=n?o.filter(u=>!u.required):o,i=n?o.filter(u=>u.required):[],a=[...r.map(js),...i.length?[s("div",{class:h("required-break"),attrs:{role:"separator"}}),...i.map(js)]:[]],d=Mn.trim()?"No plugins match your search.":hm[he]??"No plugins available.";W.querySelector(`.${h("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:h("empty"),text:d})])}function Em(t){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),W?.querySelector(`.${h("popup-backdrop")}`)?Ue():Xt())}var Js,_r;function ti(){let t=W?.querySelector(`.${h("body")}`);if(!W||!t)return;for(let o of W.querySelectorAll(`.${h("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===Ao));if(Ue(),Ao==="themes"){t.replaceChildren(Ys());return}if(Ao==="css"){t.replaceChildren(Ks());return}let e=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});e.value=Mn,e.addEventListener("input",()=>{Mn=e.value,ge()}),t.replaceChildren(s("div",{class:h("tabs"),attrs:{role:"tablist"}}),s("div",{class:h("toolbar")},s("label",{class:h("search")},N("search"),e),Wr($r,gm,o=>{$r=o,ge()})),s("div",{class:h("grid")})),Vs(),ge(),e.focus()}function Fe(t,e){t&&(Ao=t),W?(ti(),jr(W)):qm();let o=e&&X.get(e);o&&oi(o)}function qm(){W=s("div",{class:`bloom-root ${h("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:t=>t.target===t.currentTarget&&Xt()}},s("div",{class:h("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:h("header")},s("div",{class:h("logo")},N("bloom")),s("h2",{class:h("title"),text:"Bloom++"}),s("span",{class:h("hint"),attrs:{"aria-label":Gs,tabindex:"0",[j]:Gs}},N("info")),s("div",{class:h("nav"),attrs:{role:"tablist"}},...fm.map(t=>s("button",{class:h("nav-item"),text:t.label,attrs:{type:"button",role:"tab","data-section":t.id},on:{click:()=>{Ao=t.id,ti()}}}))),s("span",{class:h("version"),text:"v2.0.130"}),V("close","Close",Xt)),s("div",{class:h("body")}))),W.addEventListener("keydown",t=>t.stopPropagation()),_r=new AbortController,document.addEventListener("keydown",Em,{capture:!0,signal:_r.signal}),qt(W),ti(),Js=ms(ge),cm.debug("Opened")}function Xt(){Ue(),_r?.abort(),Js?.(),W?.remove(),W=null}var Ke=()=>W?Xt():Fe(),Zs=()=>!!W;var $s=new T("AppLandmarks"),Tm={Settings:[c.rail],WiderChat:[":root"],StreamerMode:[c.sidebarScroll,c.rail],ComposerOpacity:[c.composer,c.composerInput],ResponseNotification:[c.composerInput],InputHistory:[c.composerInput],Continue:[c.composerInput],StarChats:[c.turn],BetterNavigator:[c.timelineScroll,c.turn],BetterQuotes:[c.turn],MessageTimestamps:[c.turn],RecentTopics:[c.sidebarScroll]};function Xs(){let t=Re();for(let[e,o]of Object.entries(Tm)){let n=X.get(e);if(!n||n.required||!Pt(n)){Rr(e,null);continue}let r=o.some(i=>Ot(i));if(Rr(e,r||t&&o.includes(c.turn)?null:o),!r){if(!Hr(n.name))continue;ss(n),$s.warn(`${e} paused; missing ${o.join(", ")}`);continue}Hr(n.name)||(ls(n),$s.info(`${e} resumed`))}}function _s(){return Xs(),I(()=>Xs())}var fv=new T("Route"),Mm=/\/c\/(?!local-)([\w-]+)/;var Cm=()=>location.pathname.match(Mm)?.[1]??null;var gv=location.href,hv=Cm();var Lm=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,km=/\S+@\S+\.\S+/,Im=3;var Bm=t=>!!t.closest(".sr-only");function wo(t){return[...t.querySelectorAll("*")].filter(e=>!e.children.length&&!e.closest("[data-bloom]")&&!!g(e.textContent??"")&&!(e instanceof SVGElement))}var Pm=t=>{if(/rounded-full/.test(t.getAttribute("class")??""))return!0;if(!t.clientWidth)return!1;let{borderRadius:e}=getComputedStyle(t);return e.includes("%")||Number.parseFloat(e)>=t.clientWidth/2};function Cn(t,e,o){for(let n of t.querySelectorAll(`[${e}]`))n!==o&&n.removeAttribute(e);o&&!o.hasAttribute(e)&&o.setAttribute(e,"")}function Om(t,e){if(g(t.textContent??"").length>Im)return null;let o=t.closest("button");for(let n=t;n&&n!==e&&n!==o;n=n.parentElement)if(Pm(n))return n;return null}function Ln(t,e){t.hasAttribute(`data-bloom-${e}`)||t.setAttribute(`data-bloom-${e}`,"");let o=t.querySelector("img:not([data-bloom] img)"),n=wo(t),r=o?null:n.map(m=>Om(m,t)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==t&&t.contains(i)?i:o??r)??t.querySelector("[class*=rounded-full]:not([data-bloom] *)");Cn(t,`data-bloom-${e}-avatar`,a);let d=n.filter(m=>!a?.contains(m)&&!Bm(m)),l=d.find(m=>Lm.test(g(m.textContent??""))),u=d.find(m=>km.test(m.textContent??""));Cn(t,`data-bloom-${e}-plan`,l),Cn(t,`data-bloom-${e}-email`,u),Cn(t,`data-bloom-${e}-name`,d.find(m=>m!==l&&m!==u))}var tl=()=>Jt(c.rail).filter(it);function el(t){return Ot(c.profile,t)??[...t.querySelectorAll(c.menuButton)].findLast(it)??null}function Rm(t,e){return[...t.children].find(n=>n instanceof HTMLElement&&n!==e&&n.contains(e))??e}function ol(){return tl().flatMap(t=>{let e=el(t);if(!e)return[{kind:"rail",anchor:t,insert:n=>t.append(n)}];let o=Rm(t,e);return[{kind:"rail",anchor:o,insert:n=>{if(o.parentElement===t){(n.parentElement!==t||n.nextElementSibling!==o)&&o.before(n);return}n.parentElement!==t&&t.append(n)}}]})}var ni=()=>tl().map(el).filter(t=>t!=null);function Hm(t){let e=t.getAttribute("aria-expanded")==="true"&&t.getAttribute("aria-controls"),o=e?document.getElementById(e):null;return o?.matches('[role="menu"]')?o:null}function kn(){return ni().map(Hm).find(t=>t!=null)??Jt('[role="menu"]').find(t=>!t.closest("[data-bloom]")&&/log ?out|sign out|退出/i.test(t.textContent??""))??null}var ri=t=>Jt(c.threadRow).filter(e=>e.getAttribute("data-app-action-sidebar-thread-id")===t);function xo(t){let e=ri(t)[0]??Jt(c.threadRow).find(n=>{let r=n.getAttribute("data-app-action-sidebar-thread-id")??"";return r.endsWith(t)||t.endsWith(r.replace(/^local:/,""))});return(e?.getAttribute("data-app-action-sidebar-thread-title")??g(e?.textContent??""))||null}function nl(t){return null}var Dm=/\S+@\S+\.\S+/,ii=/^(?:settings|设置|設定)$/i,rl=/^(?:account|profile|账户|帳戶|账号|帳號|个人资料|個人資料)$/i,il={name:/^(?:name|姓名|名称|顯示名稱|显示名称)$/i,username:/^(?:username|user name|用户名|用戶名|使用者名稱)$/i,email:/^(?:email|e-mail|邮箱|電子郵件|电子邮箱)$/i,plan:/^(?:plan|套餐|方案|订阅|訂閱)$/i,age:/^(?:age|birth year|date of birth|年龄|年齡|出生年份|出生日期|age verification|年龄验证|年齡驗證)$/i},Mt={name:[c.settingsAccountName],username:[c.settingsAccountUsername],email:[c.settingsAccountEmail],plan:[c.settingsAccountPlan],age:[c.settingsAccountAge,"#age"]},be={avatar:"data-bloom-settings-avatar",name:"data-bloom-settings-name",username:"data-bloom-settings-username",email:"data-bloom-settings-email",plan:"data-bloom-settings-plan",age:"data-bloom-settings-age"},ai=0,In;function ye(t,e,o){for(let n of t.querySelectorAll(`[${e}]`))n!==o&&n.removeAttribute(e);o&&!o.hasAttribute(e)&&o.setAttribute(e,"")}function Nm(){let t=document.querySelector(c.settingsNav);return t&&!t.closest("[data-bloom]")?t.closest("aside")?.parentElement??t.parentElement:[...document.querySelectorAll("[role=dialog], [role=alertdialog], dialog")].find(e=>{if(e.closest("[data-bloom]"))return!1;let o=e.getAttribute("aria-label")||"",n=e.getAttribute("aria-labelledby"),r=n?g(document.getElementById(n)?.textContent??""):"",i=[...e.querySelectorAll("h1, h2, [role=heading]")].map(a=>g(a.textContent??"")).find(a=>ii.test(a)||rl.test(a));return ii.test(g(o))||ii.test(r)||!!i})??null}function al(t){for(let e of t){let o=document.querySelector(e);if(o instanceof HTMLElement&&!o.closest("[data-bloom]"))return o}return null}function Um(t){let e=[...t.querySelectorAll("h1, h2, [role=heading]")].find(r=>rl.test(g(r.textContent??""))&&!r.closest(c.settingsNav));if(e)return e.closest("form, [role=tabpanel], main")??e.parentElement??t;let o=[...Mt.name,...Mt.username,...Mt.email,...Mt.plan,...Mt.age].map(r=>al([r])).filter(r=>!!r&&t.contains(r));if(!o.length)return null;let n=o[0];for(;n&&n!==t&&!o.every(r=>n.contains(r));)n=n.parentElement;return n??t}function sl(t,e){let o=t.querySelector("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, [contenteditable=true]");if(o&&!o.closest("[data-bloom]"))return o;let n=wo(t).filter(i=>!i.closest(".sr-only"));if(e==="email"){let i=n.find(a=>Dm.test(a.textContent??""));if(i)return i}return n.find(i=>!il[e].test(g(i.textContent??"")))??n.at(-1)??t}function Fm(t,e){let o=wo(t).find(r=>il[e].test(g(r.textContent??"")));if(!o)return null;let n=o.closest("section, li, tr, [class*='row']")??o.parentElement;return n?sl(n,e):null}function Km(t){let e=t.querySelector("img:not([data-bloom] img)");if(!(e instanceof HTMLElement))return[...t.querySelectorAll("[class*=rounded-full]")].find(r=>!r.closest("[data-bloom]")&&g(r.textContent??"").length>0&&g(r.textContent??"").length<=3)??null;let o=e.closest("[class*=rounded-full]");return o instanceof HTMLElement&&t.contains(o)?o:e}function Ym(){let t=document.documentElement,e=Nm(),o=e?Um(e):null;if(!o){for(let r of Object.values(be))ye(t,r,null);return}let n=(r,i)=>{let a=al(i);return a&&(o.contains(a)||a.contains(o)||e?.contains(a))?sl(a,r):Fm(o,r)};ye(t,be.avatar,Km(o)),ye(t,be.name,n("name",Mt.name)),ye(t,be.username,n("username",Mt.username)),ye(t,be.email,n("email",Mt.email)),ye(t,be.plan,n("plan",Mt.plan)),ye(t,be.age,n("age",Mt.age))}function Gm(t){if(!G(t))return;for(let o of ni())Ln(o,"profile");let e=kn();e&&Ln(e,"menu"),Ym()}function Ct(){ai++;let t=!0;return Et().then(()=>{t&&ai&&!In&&(In=I(Gm))}),()=>{t&&(t=!1,!--ai&&(In?.(),In=void 0))}}var ll=`/*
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
`;var nt=D("bloom-entry-"),So="data-bloom-host-tip",zm=4,li="--bloom-entry-x",ci=1,cl=4,ul=8,Qm=150,dt=y({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:Ne.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:Ne.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:Ne.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:t=>(t.append(F("Reset position",()=>{dt.store.entryPosition=ci})),()=>t.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:t=>(t.append(...pl().map(e=>s("div",{class:nt("menu-pick")},N(e.icon),s("span",{class:"bloom-truncate",text:e.name}),$t(fl(e),o=>{dt.store.menuPicks={...dt.store.menuPicks,[e.name]:o}},`List ${e.name} in the menu`)))),()=>t.replaceChildren())},entryPosition:{type:"custom",default:ci},menuPicks:{type:"custom",default:{}}}),ve=new Map,_t=null,Eo,pl=()=>[...X.values()].filter(t=>!t.hidden).toSorted((t,e)=>t.name.localeCompare(e.name)),fl=t=>dt.store.menuPicks[t.name]??ei(t),dl=!1,si=[];function Wm(t,e,o){let n=t.currentTarget,r=e.clientWidth-n.offsetWidth;if(t.button!==0||r<=0||!e.classList.contains(nt("hover")))return;let i=dt.store.entryPosition,a=i,d=!1,l=new AbortController;n.setPointerCapture(t.pointerId),n.addEventListener("pointermove",m=>{!d&&Math.abs(m.clientX-t.clientX)<zm||(d=!0,o(),a=et(i+(m.clientX-t.clientX)/r,0,ci),e.style.setProperty(li,String(a)))},{signal:l.signal});let u=()=>{l.abort(),d&&(dt.store.entryPosition=a,e.style.removeProperty(li))};n.addEventListener("pointerup",u,{signal:l.signal}),n.addEventListener("lostpointercapture",u,{signal:l.signal})}function Vm(t){let e=!1,o=s("button",{class:nt("button"),attrs:{type:"button","aria-label":"Bloom++ settings",...t==="rail"?{[j]:"Bloom++",[Tt]:"right"}:{}},on:{click:r=>{r.preventDefault(),r.stopPropagation(),e||Ke(),e=!1},pointerdown:r=>{e=!1,t!=="rail"&&Wm(r,n,()=>{e=!0})}}},N("bloom"),t!=="rail"&&s("span",{class:nt("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${nt("wrap")} ${nt(t)}`,attrs:{"data-bloom":"entry"}},o);return n}function qo(){clearTimeout(Eo),_t?.remove(),_t=null}function gl(){clearTimeout(Eo),Eo=setTimeout(qo,Qm)}var hl=t=>t.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function Jm(t,e){if(clearTimeout(Eo),_t?.isConnected||!dt.store.showBloomMenu)return;let o=(l,u,m)=>s("div",{class:nt("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:p=>{p.button===0&&(p.preventDefault(),p.stopPropagation(),qo(),hl(e),m())}}},N(u),s("span",{class:"bloom-truncate",text:l})),n=pl().filter(fl);_t=s("div",{class:`bloom-root ${nt("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(Eo),pointerleave:gl}},o("Plugins","bloom",()=>Fe("plugins")),o("Themes","spark",()=>Fe("themes")),o("Quick CSS","edit",()=>Fe("css")),n.length>0&&s("div",{class:nt("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>Fe("plugins",l.name)))),qt(_t);let r=e.getBoundingClientRect(),{width:i,height:a}=_t.getBoundingClientRect(),d=r.right+cl;_t.style.left=`${d+i>innerWidth?r.left-i-cl:d}px`,_t.style.top=`${et(t.getBoundingClientRect().top,ul,innerHeight-a-ul)}px`}function Zm(t){let e=s("div",{class:`bloom-root ${nt("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),qo(),hl(t),Ke()},pointerenter:()=>Jm(e,t),pointerleave:gl}},N("bloom"),s("span",{text:"Bloom++"}),dt.store.showBloomMenu&&s("span",{class:nt("menu-chevron")},N("chevron"))),o=t.querySelector('[role="menuitem"]');o?.parentElement?o.before(e):t.prepend(e)}function $m(t){let e=t.getAttribute("aria-label")??"";return/设置/.test(e)?"\u8BBE\u7F6E":"Settings"}function Xm(){let t=new Set;for(let e of document.querySelectorAll(`${c.rail} ${c.menuButton}, ${c.oldRail} ${c.menuButton}`)){let o=e.getAttribute("aria-label")??"";!(e.hasAttribute("data-bloom-profile")||/open profile menu/i.test(o)||/设置/.test(o))||(e.innerText??"").trim()||(e.setAttribute(j,$m(e)),e.setAttribute(Tt,"right"),e.setAttribute(So,"profile"),t.add(e))}for(let e of document.querySelectorAll(`[${So}="profile"]`))t.has(e)||(e.removeAttribute(j),e.removeAttribute(Tt),e.removeAttribute(So))}function _m(){for(let t of document.querySelectorAll(`[${So}]`))t.removeAttribute(j),t.removeAttribute(Tt),t.removeAttribute(So)}function ml(){qo();for(let t of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))t.remove();ve.clear(),_m()}function tp(){for(let t of document.querySelectorAll('[data-bloom="menu-entry"]'))t.remove()}function bl(){Xm();let{showSidebarEntry:t,showSidebarEntryOnHover:e,showAccountMenuEntry:o}=dt.store,n=t||e?ol():[],r=new Set(n.map(a=>a.anchor));for(let[a,d]of ve)a.isConnected&&r.has(a)||(d.remove(),ve.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...ve.values()].includes(a)||a.remove();for(let a of n){let d=ve.get(a.anchor);if(d?.isConnected||!Zt(a.anchor))continue;let l=d??Vm(a.kind);ve.set(a.anchor,l),a.insert(l)}for(let a of ve.values())a.classList.toggle(nt("hover"),!t);if(!o){tp();return}let i=kn();i&&!i.querySelector('[data-bloom="menu-entry"]')&&Zm(i),i||qo()}function ep(t){qn.some(Jr)||(dt.store[Vr(t??"")?t:"showSidebarEntry"]=!0),bl()}var yl=b({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:dt,styles:()=>`${ll}[data-app-navigation-rail] [data-bloom=entry]{position:absolute;inset:auto;left:50%;bottom:100%;transform:translateX(-50%);width:max-content;margin:0;padding-block:0.25rem;pointer-events:none;z-index:5;display:flex;justify-content:center}[data-app-navigation-rail]>[data-bloom=entry]{bottom:2.75rem}[data-app-navigation-rail] [data-bloom=entry] .bloom-entry-button{pointer-events:auto}[data-app-navigation-rail]>[data-bloom=entry].bloom-entry-hover:not(:hover, :has(~ :hover)){display:none;transition:display 0s 0.2s allow-discrete}.${nt("hover")}{${li}:${dt.store.entryPosition}}`,start(){Os(),ml(),si=[I(bl),Is(),Ct()],!dl&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",Ke),dl=!0)},stop(){for(let t of si)t();si=[],ml(),Xt()},onSettingsChange:ep});var op=["data-turn","data-message-author-role"],np=/:(user|assistant)$/,ui=`${c.messageUnit}, ${c.oldMessage}`,Pn=t=>t==="user"||t==="assistant",xl=()=>!!document.querySelector(c.timelineScroll),Sl=()=>!!xt(c.timelineScroll),di=()=>w()??"",On=()=>xl()?xt(c.timelineScroll):document;function To(){if(xl())return xt(c.timelineScroll);let t=document.querySelector(c.turn);for(let e=t?.parentElement;e;e=e.parentElement){let{overflowY:o}=getComputedStyle(e);if((o==="auto"||o==="scroll")&&e.scrollHeight>e.clientHeight)return e}return document.scrollingElement}var bt=t=>{let e=t.getAttribute("data-chatgpt-search-unit-key")?.match(np)?.[1];return Pn(e)?e:t.matches(c.userBubble)?"user":t.matches(c.assistantReply)||t.matches(c.assistantMarkdown)?"assistant":null},El=t=>{let e=[...t.querySelectorAll(c.searchUnit)].filter(n=>bt(n)&&!n.parentElement?.closest(c.searchUnit));return e.length?e:[...t.querySelectorAll(`${c.userBubble}, ${c.assistantReply}`)].filter(n=>bt(n)&&!n.parentElement?.closest(`${c.userBubble}, ${c.assistantReply}`))},vl=t=>(t.getAttribute("data-chatgpt-search-message-ids")??t.getAttribute("data-message-id")??t.getAttribute("data-response-annotation-target"))?.split(/\s+/).filter(Boolean)??[];function Ae(t){let e=vl(t);if(e.length)return e;let o=[...new Set([...t.querySelectorAll(ui)].flatMap(vl))];if(o.length)return o;let n=t.closest("[data-turn-key]"),r=n?.getAttribute("data-turn-key")?.replace(/^history-content:/,"");if(!r||bt(t)!=="user")return[];let a=(n?[...n.querySelectorAll(c.userBubble)].filter(d=>bt(d)==="user"&&!d.parentElement?.closest(c.userBubble)&&d.closest("[data-turn-key]")===n):[]).indexOf(t);return a>0?[`${r}#${a}`]:[r]}function Mo(t=On()){if(!t)return[];let e=El(t);return e.length?e:[...t.querySelectorAll(ui)].filter(o=>!o.parentElement?.closest(ui))}function rp(t,e){for(let o=t.length-1;o>=0;o--){let n=e.find(r=>r.id===t[o]);if(n)return n.role}return null}function ip(t){for(let e of op){let o=t.getAttribute(e)??t.querySelector(`[${e}]`)?.getAttribute(e);if(Pn(o))return o}return t.querySelector(c.markdown)||t.querySelector(c.generatedImage)?"assistant":null}var ap=t=>!t.parentElement?.closest(c.turn);function te(){let t=Dt(w())?.chain??[];return[...On()?.querySelectorAll(c.turn)??[]].filter(ap).flatMap(o=>{let n=El(o),r=n.length?n.map(i=>({el:i,known:bt(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=u=>!n.some(m=>m.contains(u))&&g(u.textContent??""),a=[...o.querySelectorAll(c.assistantMarkdown)].find(u=>i(u)&&!Bn.test(g(u.textContent??""))),d=[...o.querySelectorAll(c.activityHeader)].findLast(i),l=a??d;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?Ae(o):Mo(o).flatMap(Ae),a=n??ip(o)??rp(i,t)??(r%2?"assistant":"user"),d=o.closest(c.turn)??o,l=!o.closest(c.searchUnit)&&!!d.querySelector(c.turnBusy),u=a==="assistant"&&(o.matches(c.turnBusy)||!!o.querySelector(c.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:u}})}var sp="[data-bloom], .sr-only",ql=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,Bn=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,Al=new WeakMap;function Ye(t){let o=(t.el.closest(c.turn)??t.el).textContent?.length??0,n=Al.get(t.el);if(n?.length===o)return n.summary;let r=lp(t);return Al.set(t.el,{length:o,summary:r}),r}function wl(t){let e=new Set,o=[];for(let n of t.querySelectorAll(c.assistantMarkdown)){if(n.closest(c.searchUnit))continue;let r=g(n.textContent??"");!r||Bn.test(r)||ql.test(r)||e.has(r)||(e.add(r),o.push(r))}return o}function lp(t){let e=t.el.querySelectorAll(c.generatedImage).length;if(t.role==="assistant"&&e)return e>1?`Image \xD7${e}`:"Image";let o=t.el.closest(c.turn);if(t.role==="assistant"&&o&&t.el.matches(c.assistantMarkdown)&&!t.el.closest(c.searchUnit)){let l=wl(o);if(l.length)return l.join(" \xB7 ")}let n=t.el.querySelector(t.role==="assistant"?`${c.markdown}, ${c.assistantMarkdown}`:".whitespace-pre-wrap")??t.el,i=[...n.querySelectorAll(sp)].map(l=>g(l.textContent??"")).filter(Boolean).reduce((l,u)=>l.replace(u,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(g).filter(l=>l&&!ql.test(l)&&!Bn.test(l));if(a.length)return a.join(" ");if(t.role==="assistant"&&o){let l=wl(o);if(l.length)return l.join(" \xB7 ")}let d=i.split(`
`).map(g).filter(l=>Bn.test(l));return d.length?d.at(-1)??"":t.role==="user"&&t.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function Rn(t){return t.text?g(t.text):t.imageCount?t.imageCount>1?`Image \xD7${t.imageCount}`:"Image":t.hasFiles?"File":""}var mi=t=>t.matches(c.timelineScroll)&&getComputedStyle(t).flexDirection==="column-reverse";var vi=new T("AppNetwork"),Lt=Pe(),Hn=new Map,Tl=new Map,Ge=new Map,Ml=new Map,gi=new Map,we=new Map,Cl=new Map,Rl=new Set,Co=new Set,cp=800,Ai=6e3,up=200,dp=3,mp=/\d{1,2}:\d{2}/,Ll=new WeakMap,kl;var pp=t=>t==="user"||t==="assistant";function Lo(t){let e=t.replace(/^local:/,"");return[...new Set([t,e,`local:${e}`])]}function Hl(t){let e=Lo(t);for(let n of e){let r=Hn.get(n);if(r)return r}let o={id:e[0]??t,title:null,chain:[],times:new Map};for(let n of e)Hn.set(n,o);return o}function Dn(t){return Lo(t)[0]??t}function Nn(t){if(!t)return!1;let e=Dn(t);if(!Rl.has(e))return!1;let o=we.get(e);if(o==null||Date.now()-o<Ai)return!1;if(Co.has(e))return!0;let n=Ge.get(e);return n==null||Date.now()-n<cp?!1:(Co.add(e),!0)}function fp(){kl||(kl=ln(()=>{let t=w();if(!t)return;let e=Dn(t);Co.has(e)&&Date.now()-(we.get(e)??0)>=Ai||Ul(t)},up))}function gp(t){let e=Cl.get(t);return e||(e=new Set,Cl.set(t,e)),e}function hp(t,e){let o=Dn(t.id);Rl.add(o),we.has(o)||we.set(o,Date.now());let{length:n}=t.chain;n>(Ml.get(o)??0)&&(Ml.set(o,n),Ge.set(o,Date.now()),Co.delete(o)),e>(gi.get(o)??0)&&(gi.set(o,e),Co.has(o)||Ge.set(o,Date.now())),Ge.has(o)||Ge.set(o,Date.now())}function Dt(t){if(!t)return null;fp(),Ul(t);let e=Lo(t);return e.map(o=>Hn.get(o)).find(o=>o&&(o.chain.length||o.title))??Hn.get(e[0]??t)??null}function hi(t,e,o,n=null){return{id:t,role:e,createTime:n,text:g(o),hasFiles:!1,imageCount:0}}function bi(t,e){let o=t.chain.find(r=>r.id===e.id);if(o){e.text&&(o.text=e.text),e.createTime!=null&&(o.createTime=e.createTime);return}if(t.chain.find(r=>r.role===e.role&&r.text&&r.text===e.text)){!t.times.has(e.id)&&e.createTime!=null&&t.times.set(e.id,e.createTime);return}t.chain.push(e)}function Dl(t){let e=t.chain.map(o=>`${o.id}	${o.role}	${o.text}`).join(`
`);Tl.get(t.id)!==e&&(Tl.set(t.id,e),Lt.emit("conversation",t))}function Il(t){if(typeof t=="function")try{return g(String(t()??""))}catch(e){return vi.warn("Turn label failed",e),""}return typeof t=="string"?g(t):""}function Bl(t){if(typeof t!="function")return"";try{let e=t();return typeof e=="string"?g(e):P(e)&&typeof e.response=="string"?g(e.response):""}catch(e){return vi.warn("Turn preview failed",e),""}}function Nl(t){let e=Object.keys(t).find(o=>o.startsWith("__reactFiber$")||o.startsWith("__reactInternalInstance$"));return e?t[e]??null:null}function Pl(t){if(!t)return null;let e=Ll.get(t);if(e)return e;for(let o of t.querySelectorAll("span"))if(!(o.childElementCount||!mp.test(o.textContent??"")))for(let n=Nl(o),r=0;n&&r<dp;n=n.return,r++){let i=P(n.memoizedProps)?n.memoizedProps.sentAtMs:null;if(typeof i=="number")return Ll.set(t,i),i}return null}function bp(t,e){for(let o of e.querySelectorAll(c.turn)){let n=o.getAttribute("data-turn-key")?.replace(/^.*turn:/,"");if(!n)continue;let r=Pl(o.querySelector(c.userBubble)),i=Pl([...o.querySelectorAll(c.assistantSentTime)].at(-1));r&&t.times.set(`turn:${n}`,r),i&&t.times.set(`${n}:assistant`,i);for(let a of o.querySelectorAll(c.searchUnit)){let d=bt(a)==="user"?r:i;if(d)for(let l of Ae(a))t.times.set(l,d)}if(i)for(let a of o.querySelectorAll(c.assistantReply))t.times.set(a.getAttribute("data-response-annotation-target"),i)}}function yi(t,e,o,n){if(!t||e>24)return;let r=(P(t.memoizedProps)?t.memoizedProps:null)??(P(t.pendingProps)?t.pendingProps:null);if(r){if(Array.isArray(r.items)&&P(r.items[0])&&typeof r.items[0].turnKey=="string"){let i=r.items.filter(P);i.length>o.length&&(o.length=0,o.push(...i))}if(Array.isArray(r.entries)&&P(r.entries[0])&&typeof(r.entries[0].historyEntityKey??r.entries[0].turnId)=="string"){let i=r.entries.filter(P);i.length>n.length&&(n.length=0,n.push(...i))}}yi(t.child??null,e+1,o,n),yi(t.sibling??null,e,o,n)}function yp(t,e){let o=typeof e.turnId=="string"?e.turnId:"",n=typeof e.turnKey=="string"?e.turnKey:"";return t.find(r=>{let i=typeof r.turnKey=="string"?r.turnKey:"";return!!i&&(o===i||n.endsWith(i)||n.includes(i))})??null}function Ol(t,e){return Lo(t).some(o=>Lo(e).includes(o))}function wi(t){let e=t.replace(/^history-content:/,"").replace(/^turn:/,"").replace(/:assistant$/,"");return e?[...new Set([t,e,`turn:${e}`,`${e}:assistant`,`local:${e}`])]:[]}function vp(t){let e=new Set;for(let o of t.querySelectorAll("[data-turn-key], [data-response-annotation-target], [data-chatgpt-search-message-ids]"))for(let n of[o.getAttribute("data-turn-key"),o.getAttribute("data-response-annotation-target"),...(o.getAttribute("data-chatgpt-search-message-ids")??"").split(/\s+/)])if(n)for(let r of wi(n))e.add(r);return e}function Ap(t){let e=new Set;for(let o of t.chain)for(let n of wi(o.id))e.add(n);return e}function wp(t){return t.getAttribute("data-response-annotation-conversation")??t.querySelector("[data-response-annotation-conversation]")?.getAttribute("data-response-annotation-conversation")??null}function xp(){return[...document.querySelectorAll(`${c.conversationTarget}, ${c.timelineScroll}`)].filter(it)}var pi=(t,e)=>e.length>t.length?e:t;function Ul(t){let e=xp();if(!e.length)return;let o,n=[],r=[];for(let A of e){let C=wp(A);if(C&&!Ol(t,C))continue;let q=[],H=[];try{yi(Nl(A),0,q,H)}catch(ke){vi.warn("Fiber walk failed",ke);continue}let L=pi(q,H),ft=typeof L[0]?.conversationId=="string"?L[0].conversationId:"";if(ft&&!Ol(t,ft))continue;let Er=pi(n,r);L.length>Er.length&&(o=A,n=q,r=H)}if(!o)return;let i=pi(n,r);if(!i.length)return;let a=typeof i[0]?.conversationId=="string"?i[0].conversationId:"",d=Hl(t);d.title=xo(t)??xo(a||t)??d.title,bp(d,o);let l=Dn(t);we.has(l)||we.set(l,Date.now());let u=i.filter(A=>Il(A.getLabel)||Bl(A.getPreview)).length,m=Nn(t);!m&&u>(gi.get(l)??0)&&Ge.delete(l);let p=vp(o),E=Ap(d),f=gp(l),v=Date.now()-(we.get(l)??0)<Ai;for(let A of i){let C="";typeof A.turnId=="string"?C=A.turnId:typeof A.turnKey=="string"&&(C=A.turnKey.replace(/^.*turn:/,""));let q=typeof A.historyEntityKey=="string"?A.historyEntityKey:C?`turn:${C}`:"",H=yp(n,A),L=Il(H?.getLabel??A.getLabel),ft=Bl(H?.getPreview??A.getPreview);C&&!L&&!ft&&f.add(C);let Er=[q,C].some(ed=>wi(ed).some(Ba=>E.has(Ba)||p.has(Ba)));if(m&&!Er&&!(v&&C&&f.has(C)))continue;let ke=typeof A.timestampSeparatorAtMs=="number"?A.timestampSeparatorAtMs:null;q&&L&&(bi(d,hi(q,"user",L,ke)),ke&&d.times.set(q,ke)),C&&ft&&bi(d,hi(`${C}:assistant`,"assistant",ft,ke)),C&&(L||ft)&&f.delete(C)}hp(d,u),Dl(d)}function Sp(t){if(pp(t.role))return t.role;let e=typeof t.type=="string"?t.type:typeof t.itemType=="string"?t.itemType:"";return/user/i.test(e)?"user":/agent|assistant/i.test(e)?"assistant":null}function Ep(t){return typeof t.text=="string"?t.text:typeof t.content=="string"?t.content:P(t.content)&&typeof t.content.text=="string"?t.content.text:""}function fi(t,e){if(!t||!P(e))return;let o=typeof e.id=="string"?e.id:typeof e.itemId=="string"?e.itemId:"",n=Sp(e),r=Ep(e);if(!o||!n)return;let i=Hl(t);bi(i,hi(o,n,r)),Dl(i)}function qp(t){let e=t.params?.thread,o=t.params?.threadId??(P(e)&&typeof e.id=="string"?e.id:void 0);t.params?.item&&fi(o,t.params.item);for(let n of t.params?.items??[])fi(o,n);if(P(e)&&Array.isArray(e.items))for(let n of e.items)fi(o,n)}ho.on("note",qp);var Tp=80,Mp=420;function xi(t,e,o){return(t.x-o.x)*(e.y-o.y)-(e.x-o.x)*(t.y-o.y)}function Cp(t,e,o,n){let r=xi(t,e,o),i=xi(t,o,n),a=xi(t,n,e);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function Lp(t,e){let o=(e.left+e.right)/2-(t.left+t.right)/2,n=(e.top+e.bottom)/2-(t.top+t.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?e.right:e.left;return[{x:i,y:e.top},{x:i,y:e.bottom}]}let r=n<0?e.bottom:e.top;return[{x:e.left,y:r},{x:e.right,y:r}]}function Fl(t,e){let o=et(t.x,e.left,e.right),n=et(t.y,e.top,e.bottom);return Math.hypot(t.x-o,t.y-n)}function Un(t){let e=t.closeDelay??Tp,o=t.towardDelay??Mp,n=0,r=!1,i=null,a=null,d=()=>{document.removeEventListener("pointermove",f,!0)},l=()=>{n&&window.clearTimeout(n),n=0,d(),i=null,a=null},u=()=>{l(),r&&(r=!1,t.setHeld(!1))},m=()=>{r||(r=!0,t.setHeld(!0))},p=v=>{n&&window.clearTimeout(n),n=window.setTimeout(u,v)},E=v=>{let A=t.panel(),C=t.trigger();if(!A||!i)return!1;let q=A.getBoundingClientRect();if(q.width<=0&&q.height<=0)return!1;let H=C?.getBoundingClientRect(),[L,ft]=H&&(H.width||H.height)?Lp(H,q):[{x:q.left,y:q.top},{x:q.right,y:q.bottom}];return Cp(v,i,L,ft)?!0:a!=null&&Fl(v,q)<Fl(a,q)-.25},f=v=>{let A={x:v.clientX,y:v.clientY};if(t.over(v.target)){l();return}E(A)?p(o):u(),a=A};return{enter(){l()},leave(v){if(t.over(v.relatedTarget)){l();return}i={x:v.clientX,y:v.clientY},a=i,m(),document.addEventListener("pointermove",f,!0),p(e)},dispose(){l(),r=!1}}}var Kl=`/*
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
`;var k=D("bloom-nav-"),Yn=80,Ip=1200,Bp=2,Yl=3e4,Pp=200,Op=.9,Rp=.28,Hp=24,je=8,Dp=80,Si=80,Jl=`${c.rightPanel}, ${c.summaryPanel}`,Np={user:"\u2753",assistant:"\u{1F916}"},Up=["wheel","touchmove","pointerdown"],Wn=y({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),x=null,U=[],mt=-1,xe=-1,ze=null,Se="",qi=0,Ti=[],Po=null,Fn=null,Kn=new Set,Nt,ko,Ut,Io="",yt=[],Oo=null,Gn=new Set,jn=new Map,ee=!1,Fp=t=>Wn.store.showAssistant||t.role==="user",Kp=t=>t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||t.messageIds[0]||t.role;function Yp(t){return{role:t.role,summary:Ye(t),ids:t.messageIds,turn:t,streaming:t.streaming}}function Zl(t,e){let o=t.entries.at(-1);if(o?.role==="assistant"&&e.role==="assistant"){t.entries[t.entries.length-1]={...e,ids:[...new Set([...o.ids,...e.ids])]};return}t.entries.push(e)}function Gp(){let t=[];for(let e of te()){let o=Yp(e),n=Kp(e),r=t.at(-1),i=!e.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Zl(r,o):t.push({key:n,entries:[o]})}return t}function jp(){let t=[];for(let e of Dt(di()||w())?.chain??[]){let o={role:e.role,summary:Rn(e),ids:[e.id],turn:null,streaming:!1},n=t.at(-1);e.role==="assistant"&&n?Zl(n,o):t.push({key:e.id,entries:[o]})}return t}var Qe=t=>t.entries.flatMap(e=>e.ids);function zn(t,e){let o=new Set(Qe(t));return Qe(e).some(n=>o.has(n))}var Ft=t=>g(t.entries.find(e=>e.role==="user")?.summary??""),Ei=(t,e)=>t.filter(o=>Ft(o)===e).length,Mi=t=>({...t,turn:null,streaming:!1});function zp(t,e){let o=new Set(e.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return t.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return Mi(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?Mi(r):r})}))}function Gl(t,e){let o=e.entries.map((n,r)=>{let i=t.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of t.entries.slice(o.length))o.push(Mi(n));return{key:t.key,entries:o}}function $l(){let t=To();if(!t)return!1;let e=t.clientHeight-t.scrollHeight;return t.scrollTop-e<=Math.abs(t.scrollTop)}function Qp(t,e){let o=zp(t,e).filter(l=>e.some(u=>u.key===l.key)||!e.some(u=>zn(u,l)));if(!e.length)return o;if(!o.length)return e;let n=e.findIndex(l=>o.some(u=>u.key===l.key));if(n<0)return $l()?e.concat(o):o.concat(e);let r=e[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(e.slice(0,n),o.slice(i)),d=a.findIndex(l=>l.key===r);for(let l=n;l<e.length;l++){let u=e[l];if(!u)continue;let m=a.findIndex(p=>p.key===u.key);if(m>=0){let p=a[m];p&&(a[m]=Gl(p,u)),d=m}else{let p=Ft(u),E=p?a.findIndex((v,A)=>A>d&&!Qn(v)&&Ft(v)===p):-1,[f]=E>=0?a.splice(E,1):[];a.splice(d+1,0,f?{...Gl(f,u),key:u.key}:u),d++}}return a}function Wp(t,e){let o=0,n=0,r=0;for(let i=1-t.length;i<e.length;i++){let a=0,d=0;for(let u=0;u<t.length;u++){let m=e[u+i],p=t[u];!m||!p||(zn(p,m)?(a+=3,d++):Ft(p)&&Ft(p)===Ft(m)&&a++)}let l=$l()?i<r:i>r;(a>o||a===o&&d>n||a===o&&d===n&&l)&&(o=a,n=d,r=i)}return{score:o,offset:r}}function Vp(t,e){let o=t.entries.map((n,r)=>{let i=e.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of e.entries.slice(o.length))o.push({...n,turn:null});return{key:t.key,entries:o}}function Li(t){return t.map(e=>({key:e.key,entries:e.entries.map(o=>({...o}))}))}function Jp(t,e,o=!0){if(!e.length)return t;if(!t.length)return e;let{score:n,offset:r}=Wp(t,e),i=Li(t);if(n>0)for(let l=0;l<i.length;l++){let u=e[l+r],m=i[l];if(!u||!m)continue;let p=Ft(m),E=!!p&&p===Ft(u)&&Ei(t,p)===1&&Ei(e,p)===1;(zn(m,u)||E)&&(i[l]=Vp(m,u))}let a=[],d=[];for(let l=0;l<e.length;l++){let u=e[l];if(!u)continue;let m=Ft(u);!m||Ei(i,m)>0||i.some(p=>zn(p,u))||o&&(n>0&&l<r?a.push(u):d.push(u))}return a.concat(i,d)}var Qn=t=>t.entries.some(e=>e.turn?.el.isConnected);function Zp(t,e,o){let n=t.findIndex(i=>Qe(i).includes(e));if(n>=0)return n+1;let r=t.find(Qn);return o&&r&&Qe(r).includes(o)?0:t.length}function $p(t){if(Oo){let{parent:e,user:o}=Oo;for(let n of t.slice(Zp(t,e,o))){let r=Qe(n);if(!Qn(n)&&!(o&&r.includes(o)))for(let i of r)Gn.add(i)}}return t.filter(e=>Qn(e)||!Qe(e).some(o=>Gn.has(o)))}function Xl(){yt=[],Oo=null,Gn.clear()}function jl(t){return t.reduce((e,o)=>e+o.entries.length,0)}function zl(t,e){if(!t||!e.length)return;let o=jn.get(t);(!o||jl(e)>=jl(o))&&jn.set(t,Li(e))}function Xp(){let t=di();if(t!==Io){Io&&yt.length&&zl(Io,yt),Io=t;let n=t?jn.get(t):void 0;n?.length?(yt=Li(n),Oo=null,Gn.clear(),ee=!0):(Xl(),ee=!1)}let e=Gp(),o=jp();return!e.length&&!o.length&&!Sl()?(yt=[],[]):(ee&&t&&!Nn(t)&&(ee=!1),yt=$p(Jp(Qp(yt,e),o,!ee)),t&&yt.length&&zl(t,yt),!ee&&t&&yt.length&&Nn(t)&&(ee=!0),yt.flatMap(n=>n.entries).filter(Fp).filter(n=>n.ids.length||n.summary||n.streaming))}function _p(t){for(let o of t)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!ct().generating||t.some(o=>o.streaming))return;let e=t.at(-1);e&&(e.role==="assistant"||!Wn.store.showAssistant?e.streaming=!0:t.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function _l(){let t=Xp();return _p(t),t}function tc(t){let e=t.getBoundingClientRect(),o=lt()?.getBoundingClientRect().top,n=Math.min(e.bottom,o&&o>e.top?o:e.bottom);return{top:e.top,bottom:n}}function ec(t){return((t.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?t:t.querySelector(".whitespace-pre-wrap")??t.querySelector(".markdown, .prose, [data-markdown-text-style]"))??t).getBoundingClientRect().top}function Ql(t){let e=U[t]?.turn?.el;return e?.isConnected?e:null}function tf(t){if(!U.length)return null;let e=t.scrollHeight-t.clientHeight,o=mi(t),n=Math.min(t.scrollTop,0),r=o?-n:e-t.scrollTop,i=o?e+n:t.scrollTop,a=e<=je||r<=je,d=e>je&&i<=je,{top:l,bottom:u}=tc(t),m=Ql(0),p=m?ec(m):Number.NaN,E=!!m&&p>=l-je&&p<=l+48,f=Ql(U.length-1),v=f?.getBoundingClientRect().bottom??Number.NaN,A=!!f&&v<=u+je&&v>=u-Dp;return a||A?"bottom":d||E?"top":null}function ef(t){let{top:e,bottom:o}=tc(t),n=e+Math.max(o-e,0)*Rp,r=[],i=-1;if(U.forEach((d,l)=>{let u=d.turn?.el;if(!u?.isConnected){r.push(Number.NaN);return}let m=ec(u);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(U.findIndex(d=>d.turn),0);let a=r[mt];return Number.isFinite(a)?i===mt?mt:i>mt?i:a<=n+Hp?mt:i:i}function of(t){let e=tf(t);return e==="bottom"?U.length-1:e==="top"?0:ef(t)}function Wl(t){Wn.store.jumpEffect==="border"&&(t.classList.add(k("flash")),setTimeout(()=>t.classList.remove(k("flash")),Ip))}function Vn(t){let e=U[t],o=To();if(!e||!o)return;if(!e.turn&&!e.ids.length){xe=t,Bo(),o.scrollTo({top:mi(o)?0:o.scrollHeight});return}xe=t,ze=t?null:{chat:w(),first:e.ids[0],until:Date.now()+Yl},Bo();let n=e.turn?.el;if(n?.isConnected){let u=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:u<o.clientHeight*Bp?"smooth":"auto"}),Wl(n);return}let r=U.findIndex(u=>u.turn),i=r>=0&&t<r?-1:1,a=++qi,d=Date.now()+Yl,l=()=>{let u=To();if(a!==qi||Date.now()>d||!u)return;U=_l();let m=U.find(E=>E.ids.some(f=>e.ids.includes(f)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Wl(m),xe=U.findIndex(E=>E.turn?.el===m),Bo();return}let p=u.scrollTop;u.scrollBy({top:i*u.clientHeight*Op,behavior:"instant"}),u.scrollTop===p?setTimeout(l,Pp):requestAnimationFrame(l)};l()}function nf(t,e){return s("button",{class:k("row"),attrs:{type:"button","data-index":String(e),"data-message-id":t.ids[0]??""},on:{click:()=>Vn(e)}},s("span",{text:Np[t.role]}),s("span",{class:"bloom-truncate",text:At(t.summary||"\u2026",Yn)}))}function rf(t){let e=1/0;for(let o of document.querySelectorAll(Jl)){if(!it(o))continue;let n=o.getBoundingClientRect();n.width<Si||n.height<Si||n.left<t.left+Si||n.left<e&&(e=n.left)}return Number.isFinite(e)?e:null}function Vl(t){if(!x)return;let e=t.getBoundingClientRect(),o=lt()?.getBoundingClientRect().top,r=Math.min(e.bottom,o&&o>e.top?o:e.bottom)-e.top,i=Math.min(e.right,rf(e)??1/0);x.style.right=`${document.documentElement.clientWidth-i}px`,x.style.top=`${e.top}px`,x.style.height=r>1?`${r}px`:""}function af(){let t=To();if(U=_l(),!U.length||!t){Ut?.dispose(),Ut=void 0,x?.remove(),x=null,Se="";return}if(Po!==t){ko?.abort(),ko=new AbortController,t.addEventListener("scroll",Qt(Bo),{passive:!0,signal:ko.signal});for(let n of Up)t.addEventListener(n,nc,{passive:!0,signal:ko.signal});Po=t,Nt?.disconnect(),Nt=new ResizeObserver(()=>{t.isConnected&&Vl(t)}),Nt.observe(t),Fn=null,Kn=new Set}let e=lt();if(e&&e!==Fn&&Nt&&(Nt.observe(e),Fn=e),Nt)for(let n of document.querySelectorAll(Jl))Kn.has(n)||(Nt.observe(n),Kn.add(n));uf(),Vl(t);let o=JSON.stringify(U.map(n=>[n.role,n.ids]));o!==Se?(Se=o,xe=-1,lf(),ze&&Date.now()<ze.until&&ze.chat===w()&&U[0]?.ids[0]!==ze.first&&Vn(0)):sf(),Bo()}function Bo(){if(!x||!Po)return;mt=xe>=0?xe:of(Po),x.querySelectorAll(`.${k("tick")}`).forEach((e,o)=>e.classList.toggle(k("tick-current"),o===mt)),x.querySelectorAll(`.${k("row")}`).forEach(e=>e.setAttribute("aria-current",String(Number(e.dataset.index)===mt)));let t=x.querySelector(`.${k("toc-head")}`);t&&(t.textContent=`${mt+1} / ${U.length}`)}function sf(){x?.querySelectorAll(`.${k("tick")}`).forEach((t,e)=>{let o=U[e],n=At(o.summary,Yn);t.title!==n&&(t.title=n),t.classList.toggle(k("tick-streaming"),o.streaming)}),x?.querySelectorAll(`.${k("row")}`).forEach(t=>{let e=t.lastElementChild,o=At(U[Number(t.dataset.index)].summary||"\u2026",Yn);e&&e.textContent!==o&&(e.textContent=o)})}function lf(){x?.querySelector(`.${k("rail")}`)?.replaceChildren(...U.map((e,o)=>s("button",{class:nn(k("tick"),k(`tick-${e.role}`),e.streaming&&k("tick-streaming"),o===mt&&k("tick-current")),title:At(e.summary,Yn),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":e.ids[0]??""},on:{click:()=>Vn(o)}}))),x?.querySelector(`.${k("toc-list")}`)?.replaceChildren(...U.map(nf))}var kt=Qt(af);function Ci(t){if(t===x)return;let e=t.__bloomNavStop;if(e&&e!==ki)try{e()}catch{}t.isConnected&&t!==x&&t.remove()}function oc(){let t=[...document.querySelectorAll('[data-bloom="navigator"]')];if(x&&!x.isConnected&&(x=null),x&&t.includes(x)){for(let e of t)Ci(e);return}x=t[0]??null;for(let e of t.slice(1))Ci(e)}function cf(){Ut?.dispose(),Ut=Un({over:t=>t instanceof Node&&!!x?.contains(t),trigger:()=>x?.querySelector(`.${k("rail")}`),panel:()=>x?.querySelector(`.${k("toc")}`),setHeld:t=>x?.classList.toggle(k("open"),t)})}function uf(){oc(),x&&!x.querySelector(`.${k("rail")}`)&&(x.remove(),x=null,Se=""),x||(x=s("div",{class:`bloom-root ${k("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>Ut?.enter(),pointerleave:t=>Ut?.leave(t)}},s("div",{class:k("rail")}),s("div",{class:k("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:k("toc")},s("div",{class:k("toc-head")}),s("div",{class:k("toc-list")}))),Se=""),Ut||cf(),x.isConnected||document.body.append(x),x.querySelector(`.${k("tick")}`)||(Se=""),x.__bloomNavStop=ki}function nc(){xe=-1,ze=null,qi++}function ki(){for(let t of Ti)t();Ti=[],ko?.abort(),Nt?.disconnect(),Nt=void 0,Po=null,Fn=null,Kn=new Set,removeEventListener("keydown",rc,!0),removeEventListener("resize",kt),Ut?.dispose(),Ut=void 0,x&&delete x.__bloomNavStop,x?.remove(),x=null,Se="",Xl(),jn.clear(),Io="",ee=!1;for(let t of document.querySelectorAll('[data-bloom="navigator"]'))Ci(t)}var df=t=>!!t&&(t.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!t.closest("[contenteditable='true']"));function rc(t){if(!x||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||df(document.activeElement)||xt("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:mt-1,ArrowDown:mt+1,Home:0,End:U.length-1}[t.key];if(o==null){nc();return}o<0||o>=U.length||(t.preventDefault(),t.stopPropagation(),Vn(o))}var ic=b({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:Wn,styles:Kl,start(){oc(),Ti=[I(t=>G(t)&&kt()),St(kt),Lt.on("conversation",kt),Lt.on("generate-start",({parentId:t,userId:e})=>{t&&(Oo={parent:t,user:e},kt())}),$.on("rise",kt),$.on("fall",kt)],addEventListener("keydown",rc,!0),addEventListener("resize",kt,{passive:!0}),kt()},stop:ki,onSettingsChange:kt});var ac=`/*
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
`;var tt=D("bloom-quotes-"),Ui="BloomBetterQuotes",pf=40,uc=8,ff=1800,Oi=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,sc=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,Ee=y({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),Ii,Bi,We,Pi=!1,Ri=0,Jn=null,Zn=null,Kt=null;function Fi(){return w()??"draft"}function Xn(){try{let t=JSON.parse(sessionStorage.getItem(Ui)??"[]");return Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string"&&typeof e.text=="string"&&!!e.text):[]}catch{return[]}}function Ki(t){try{sessionStorage.setItem(Ui,JSON.stringify(t.slice(-pf)))}catch{}}function Ro(t){return Xn().find(e=>e.id===t)?.text??""}function gf(t,e){let o=Xn().filter(n=>n.id!==t);o.push({id:t,text:e}),Ki(o)}function Hi(t=Fi()){Ki(Xn().filter(e=>e.id!==t)),$n()}function hf(t){let e=Ro("draft");if(!e||Ro(t))return;let o=Xn().filter(n=>n.id!=="draft");o.push({id:t,text:e}),Ki(o)}function Di(t){return`${t.getAttribute("aria-label")??""} ${t.getAttribute("title")??""}`}function bf(t){let e=Di(t);return sc.test(e)&&!/quote|引用/.test(e)?!1:/quote|引用/.test(e)&&Oi.test(e)?!0:Oi.test(e)&&!sc.test(e)}function dc(t){let e=t.cloneNode(!0),o=[...e.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of e.querySelectorAll("*"))!r.children.length&&n.has(g(r.textContent??""))&&r.remove();return g(e.textContent??"")}function yf(t){let e=lt(),o=t.parentElement,n=0;for(;o&&o!==e&&n<5;){if(n++,o.matches(c.composerInput)||o.querySelector(c.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=dc(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function _n(){let t=lt();if(!t)return null;for(let e of t.querySelectorAll("button, [role='button']")){if(e.closest("[data-bloom]")||!bf(e))continue;let o=yf(e),n=o?dc(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:e}}return null}function vf(t){let e=t.closest(c.searchUnit)??t.closest(c.oldMessage);return e&&(bt(e)??e.getAttribute("data-message-author-role"))==="user"?e:null}function Yi(t){return g(t).slice(0,48)}function Af(t,e){let o=Yi(t);if(o.length<uc)return null;let n=null;for(let r of Mo()){if(e&&(r===e||e.contains(r)||r.contains(e)))continue;let i=g(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function wf(t,e){let o=Yi(e),n=t;for(let r of t.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&g(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${tt("hit")}`)?.classList.remove(tt("hit")),n.classList.add(tt("hit")),window.clearTimeout(Ri),Ri=window.setTimeout(()=>n.classList.remove(tt("hit")),ff)}function lc(t){let e=t.closest(c.timelineScroll)??document.scrollingElement;if(!(e instanceof HTMLElement)&&e!==document.scrollingElement)return;let o=t.getBoundingClientRect();if(o.height<1||!e)return;let n=e.getBoundingClientRect(),r=lt()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||e.scrollTo({top:e.scrollTop+a,behavior:"smooth"})}function Gi(){if(!Kt||!Jn?.isConnected)return;let t=Jn.getBoundingClientRect();t.width<1||(Kt.style.top=`${Math.max(8,t.top+8)}px`,Kt.style.left=`${Math.max(8,t.right-Kt.offsetWidth-8)}px`)}function xf(t,e,o){Jn=t,Zn=e,Kt??=s("button",{class:`bloom-root ${tt("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),Kt.isConnected||document.body.append(Kt),wf(t,o),Gi()}function cc(){Kt?.remove(),Kt=null,Jn=null,Zn=null,document.querySelector(`.${tt("hit")}`)?.classList.remove(tt("hit"))}function mc(){return document.querySelector('[data-bloom="quote-chip"]')}function $n(){mc()?.remove()}function Sf(t){let o=lt()?.getBoundingClientRect();!o||o.width<8||(t.style.width=`${Math.max(120,o.width-24)}px`,t.style.left=`${o.left+12}px`,t.style.top=`${Math.max(8,o.top-t.offsetHeight-8)}px`)}function Ef(t){let e=mc();e||(e=s("div",{class:`bloom-root ${tt("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:tt("text")}),s("button",{class:tt("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(e));let o=e.querySelector(`.${tt("text")}`),n=g(t);o&&o.textContent!==n&&(o.textContent=n),e.dataset.text=t,Sf(e)}function Ni(){if(!Pi){Pi=!0;try{let t=Fi(),e=_n();Ee.store.persistAcrossChats&&e&&Ro(t)!==e.text&&gf(t,e.text);let o=Ee.store.persistAcrossChats?Ro(t):"";!o||e&&g(e.text)===g(o)?$n():Ef(o),Gi()}finally{Pi=!1}}}function qf(t){let e=t.closest('[data-bloom="quote-chip"]');if(e instanceof HTMLElement&&!t.closest(`.${tt("x")}`)){let i=e.dataset.text??e.querySelector(`.${tt("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:e}:null}let o=t.closest("blockquote");if(o instanceof HTMLElement&&!t.closest("a, button")){let i=vf(o),a=g(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=lt();if(!n||!n.contains(t)||go(t)||t.closest("button, [role='button']"))return null;let r=_n();return!r||!r.row.contains(t)?null:{text:r.text,skip:null,origin:r.row}}function Tf(t){let{target:e}=t;if(!(e instanceof Element))return;if(e.closest('[data-bloom="quote-back"]')){t.preventDefault(),t.stopPropagation(),Zn?.isConnected&&lc(Zn);return}if(e.closest(`.${tt("x")}`)){t.preventDefault(),t.stopPropagation(),Hi();return}let o=_n();if(o&&(e===o.dismiss||o.dismiss.contains(e))){Hi();return}if(Mf(e)&&pc(),!Ee.store.jumpToPassage)return;let n=qf(e);if(!n)return;let r=Af(n.text,n.skip);r&&(t.preventDefault(),t.stopPropagation(),xf(r,n.origin,n.text),lc(r))}function Mf(t){let e=t.closest("button, [role='button']");return!(e instanceof HTMLElement)||e.closest("[data-bloom]")||!lt()?.contains(e)?!1:/send|submit|发送|提交/i.test(Di(e))&&!Oi.test(Di(e))}function Cf(t){return!(t instanceof KeyboardEvent)||t.key!=="Enter"||t.shiftKey||t.isComposing?!1:go(t.target)}function pc(){if(!Ee.store.persistAcrossChats)return;let t=Fi(),e=Ro(t);if(e){if(!_n()){let o=Z(),n=Yi(e);n.length>=uc&&!g(o).includes(n)&&Rt(`> ${e}

${o}`.trim())}Hi(t)}}function Lf(t){Cf(t)&&pc()}function kf(t){!t.prevId&&t.id&&hf(t.id),Ni()}var fc=b({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:Ee,styles:ac,onSettingsChange(t){t==="jumpToPassage"&&!Ee.store.jumpToPassage&&cc(),t==="persistAcrossChats"&&!Ee.store.persistAcrossChats&&(sessionStorage.removeItem(Ui),$n()),Ni()},start(){We=new AbortController,document.addEventListener("pointerdown",Tf,{capture:!0,signal:We.signal}),document.addEventListener("keydown",Lf,{capture:!0,signal:We.signal}),addEventListener("scroll",Gi,{capture:!0,passive:!0,signal:We.signal}),Bi=St(kf),Ii=I(t=>G(t)&&Ni())},stop(){We?.abort(),We=void 0,Bi?.(),Bi=void 0,Ii?.(),Ii=void 0,window.clearTimeout(Ri),cc(),$n()}});var oe="data-bloom-invite",If=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,gc=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',Bf={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${c.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${oe}]`,`div:has(> [${oe}]:only-child)`]},hc=y({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),tr,ji=!1;function Pf(t){if(G(t))for(let e of document.querySelectorAll(`${gc}, [${oe}]`))!e.matches(gc)||!If.test(g(e.textContent??""))?e.removeAttribute(oe):e.hasAttribute(oe)||e.setAttribute(oe,"")}var bc=b({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:hc,styles:()=>wt(Object.entries(Bf).flatMap(([t,e])=>hc.store[t]?e:[])),start(){ji=!0,Et().then(()=>{ji&&!tr&&(tr=I(Pf))})},stop(){ji=!1,tr?.(),tr=void 0;for(let t of document.querySelectorAll(`[${oe}]`))t.removeAttribute(oe)}});var Ve=`form:has(:is(${c.composerInput})), ${c.oldComposerForm}`,er='[class*="ComposerLayoutBody"]',Qi='[class*="ComposerLayoutRoot"]',Of='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',Rf=`:is(${Ve}) ${er}, :is(${Ve}):not(:has(${er})) ${Qi}, :is(${Ve}):not(:has(${er})):not(:has(${Qi})) :is(${Of})`,Hf='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',Df='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',Nf="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))",Uf="var(--color-background-composer-surface, var(--composer-background-color, var(--color-bg-primary, Canvas)))",Ff="composer-fill",yc=y({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function Kf(){let{opacity:t,blur:e}=yc.store;if(t>=100)return"";{let i=`color-mix(in srgb, ${Uf} ${t}%, transparent)`;return`[class*="ComposerLayoutRoot"], [data-composer-layout], [data-chatgpt-composer]{--composer-layout-surface-background:${i}!important;--composer-background-color:${i}!important;--composer-layout-surface-backdrop-filter:blur(${e}px)!important}`}let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${Nf} ${t}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${e}px)!important;-webkit-backdrop-filter:blur(${e}px)!important`;return`:is(${Hf}), :is(${Ve}){${o}}:is(${Df}){display:none!important}${Rf}{${n}}:is(${Ve}):has(${er}) ${Qi}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${Ve}) :is(${c.composerInput}){background-color:transparent!important}`}function zi(){for(let t of document.querySelectorAll(`[data-bloom="${Ff}"]`))t.remove()}var vc=b({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:yc,styles:Kf,start(){zi()},stop(){zi()},onSettingsChange(){zi()}});var Yf=1200,Gf=8e3,jf=150,zf=20,Ac=6,Ji="continue where you left",Qf=/message delivery timed out|please try again/i,wc=/waiting for the complete answer/i,xc=y({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:Ji,placeholder:Ji}}),Wi=[],nr=0,Ho=!1,Do=0,Ze="",or="",Zi=0,$e=!1,No=!1,rr=!0,Je="",$i=0,ir=!1,Wf=()=>xc.store.prompt.trim()||Ji;function Sc(){return(xt(c.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function Ec(){let t=Sc();return!t||wc.test(t)||!Qf.test(t)?"":t}function Vf(){let t=Sc();return t&&wc.test(t)?t:""}function Jf(){let t=On()?.querySelectorAll(c.turn),e=t?.[t.length-1];return`${e?.getAttribute("data-turn-key")??""}:${e?.textContent?.length??0}`}function qc(t,e,o){if(o===nr){if(ct().generating||Z()!==t||e>=zf){$e=!1,ct().generating||(Ze="");return}ws(),setTimeout(()=>qc(t,e+1,o),jf)}}function Zf(t){let e=nr;if(ct().generating||Z()&&Z()!==t){$e=!1,Ze="";return}Rt(t),ir=!0,Cr(()=>{e===nr&&qc(t,0,e)})}function Tc(t){return t===Ze||Do>=Ac||ct().generating||Z()?!1:(Ze=t,Do+=1,$e=!0,Zf(Wf()),!0)}function $f(){if(Ho||$e||No)return;let t=Date.now(),e=Ec();if(e){if(Je="",e!==or){or=e,Zi=t;return}if(t-Zi<Yf)return;Tc(`${w()??""}:${e}`);return}if(or="",!Vf()){rr=!0,Je="";return}if(!rr||!ct().generating||Z())return;let n=`${w()??""}:${Jf()}`;if(n!==Je){Je=n,$i=t;return}if(t-$i<Gf||Do>=Ac)return;let r=Nr();r&&(No=!0,r.click())}function Vi(){nr+=1,Ho=!1,Do=0,Ze="",or="",Zi=0,$e=!1,No=!1,rr=!0,Je="",$i=0,ir=!1}var Mc=b({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:xc,start(){Vi(),Wi=[$.on("rise",()=>{Ho=!1,Ze="",$e=!1,ir&&(ir=!1,rr=!1,Je="")}),$.on("fall",({outcome:t})=>{if(No){No=!1,t==="left"?Ho=!0:Tc(`${w()??""}:stall`);return}(t==="stopped"||t==="left")&&(Ho=!0),t==="done"&&!Ec()&&(Do=0)}),$.on("context",({migrated:t})=>{t||Vi()}),$.on("tick",$f)]},stop(){for(let t of Wi)t();Wi=[],Vi()}});var Yt=D("bloom-csi-"),Xf=256,_f=160,ar=1,Cc=4,tg=.1,eg=.0015,og=250;function ng(t){return new Promise((e,o)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(t)})}function rg(t){return new Promise((e,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=t})}function ig(t,e){let o=Math.max(1/t.naturalWidth,1/t.naturalHeight)*e.zoom,n=1/(2*t.naturalWidth*o),r=1/(2*t.naturalHeight*o);return{zoom:e.zoom,x:et(e.x,n,1-n),y:et(e.y,r,1-r)}}function Lc(t,e,o){let n=t.width,r=t.getContext("2d");if(!r)return;let i=Math.max(n/e.naturalWidth,n/e.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(e,n/2-o.x*e.naturalWidth*i,n/2-o.y*e.naturalHeight*i,e.naturalWidth*i,e.naturalHeight*i)}function ag(t,e){let o=s("canvas");return o.width=o.height=Xf,Lc(o,t,e),o.toDataURL("image/png")}function kc(t){let e=null,o={x:J.store.cropX,y:J.store.cropY,zoom:J.store.cropZoom},n,r=s("canvas",{class:Yt("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=_f*devicePixelRatio;let i=s("div",{class:`bloom-muted ${Yt("status")}`}),a=s("div",{class:Yt("zoom")}),d=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(f,v=!0){e&&(o=ig(e,f),Lc(r,e,o),v&&(clearTimeout(n),n=setTimeout(()=>{e&&(J.store.cropX=o.x,J.store.cropY=o.y,J.store.cropZoom=o.zoom,J.store.avatarUrl=ag(e,o))},og)))}function u(){a.replaceChildren(En(o.zoom,ar,Cc,tg,"\xD7",f=>l({...o,zoom:f})))}async function m(f,v){i.textContent="";try{e=await rg(f),v&&(J.store.avatarSource=f,o={x:.5,y:.5,zoom:ar}),t.classList.add(Yt("has-image")),u(),l(o,v)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let p=f=>{f?.type.startsWith("image/")&&ng(f).then(v=>m(v,!0))};d.addEventListener("change",()=>p(d.files?.[0])),r.addEventListener("wheel",f=>{e&&(f.preventDefault(),l({...o,zoom:et(o.zoom*(1-f.deltaY*eg),ar,Cc)}),u())},{passive:!1}),r.addEventListener("pointerdown",f=>{if(!e)return;r.setPointerCapture(f.pointerId);let v={...o},A=r.getBoundingClientRect(),C=q=>{if(!e)return;let H=Math.max(A.width/e.naturalWidth,A.height/e.naturalHeight)*o.zoom;l({...o,x:v.x-(q.clientX-f.clientX)/(e.naturalWidth*H),y:v.y-(q.clientY-f.clientY)/(e.naturalHeight*H)})};r.addEventListener("pointermove",C),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",C),{once:!0})});let E=s("div",{class:Yt("cropper"),attrs:{tabindex:"0"},on:{paste:f=>p([...f.clipboardData?.files??[]].find(v=>v.type.startsWith("image/"))),dragover:f=>f.preventDefault(),drop:f=>{f.preventDefault(),p(f.dataTransfer?.files[0])}}},s("div",{class:Yt("stage")},r),s("div",{class:Yt("controls")},vo("",f=>f.trim()&&void m(f.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:Yt("buttons")},F("Choose file",()=>d.click()),F("Reset crop",()=>{l({x:.5,y:.5,zoom:ar}),u()}),F("Clear",()=>{e=null,t.classList.remove(Yt("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),J.store.avatarUrl="",J.store.avatarSource=""},"danger")),a,i,d));return t.append(E),J.store.avatarSource&&m(J.store.avatarSource,!1),()=>{clearTimeout(n),t.replaceChildren()}}var Ic=`/*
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
`;var Uo="data-bloom-csi-avatar",Xi="data-bloom-csi-sized",Rc="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",lg=32,J=y({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:t=>kc(t)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),Bc=[];function Hc(t){t.removeAttribute(Uo),t.removeAttribute(Xi)}function Pc(t){return(J.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${t}]`)])}function Oc(t=[]){if(!G(t))return;let e=J.store.displayName.trim()||null,o=!!J.store.avatarUrl,n=new Set(e?Pc("name"):[]);for(let i of document.querySelectorAll(Rc))n.has(i)||ce(i,null);for(let i of n)ce(i,e);let r=new Set(o?Pc("avatar"):[]);for(let i of document.querySelectorAll(`[${Uo}]`))r.has(i)||Hc(i);for(let i of r)i.hasAttribute(Uo)||i.setAttribute(Uo,""),i.toggleAttribute(Xi,!i.closest('[role="menu"]'))}function cg(){let t=J.store.avatarUrl;return t?`:root{--bloom-csi-url:url("${t.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${J.store.avatarSize}px}:is(${c.rail}, ${c.oldRail}) [${Xi}]{--bloom-csi-size:${lg}px}`:""}var Dc=b({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:J,styles:()=>`${cg()}
${Ic}`,start(){Bc=[Ct(),I(Oc)]},stop(){for(let t of Bc)t();for(let t of document.querySelectorAll(`[${Uo}]`))Hc(t);for(let t of document.querySelectorAll(Rc))ce(t,null)},onSettingsChange(){Oc()}});var Xe=D("bloom-greeting-"),Nc=30,Uc=100;function Fc(t){let e=-1,o=s("textarea",{class:`bloom-input ${Xe("input")}`,attrs:{maxlength:String(Uc),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=F("Add",i),r=s("div",{class:Xe("list")});function i(){let l=o.value.trim().slice(0,Uc);if(!l)return;let u=[...B.store.greetings];e>=0?u[e]=l:u.length<Nc&&u.push(l),B.store.greetings=u,e=-1,o.value="",a()}function a(){let{greetings:l}=B.store;n.textContent=e>=0?"Save":"Add",n.disabled=e<0&&l.length>=Nc,r.replaceChildren(...l.length?l.map((u,m)=>s("div",{class:Xe("row",m===e?"row-editing":"row-idle")},s("div",{class:Xe("text"),text:u}),V("edit","Edit",()=>{e=m,o.value=u,o.focus(),a()}),V("trash","Delete",()=>{B.store.greetings=l.filter((p,E)=>E!==m),e===m&&(e=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),t.append(s("div",{class:Xe("editor")},r,s("div",{class:Xe("form")},o,n))),a();let d=Be((l,u)=>l==="GreetingCustomizer"&&u==="greetings"&&a());return()=>{d(),t.replaceChildren()}}var Kc=`/*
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
`;var lr="data-bloom-greeting",dg=1e3,mg=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],B=y({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:t=>Fc(t)},greetings:{type:"custom",default:mg},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),sr,Yc=[],_i,Go=()=>Re()&&!ue(),pg=t=>t.replaceAll(/\s*\n\s*/g," ").trim(),jc=()=>B.store.greetings.filter(t=>typeof t=="string"&&t.trim());function jo(){let t=jc();if(t.length)if(B.store.order==="random"&&t.length>1){let e=B.store.lastRandom;for(;e===B.store.lastRandom;)e=Math.floor(Math.random()*t.length);B.store.lastRandom=e,B.store.index=e}else B.store.index=(B.store.index+1)%t.length}function fg(){return Go()&&st()?xt(c.homeHeading):null}function Fo(){for(let t of document.querySelectorAll(`[${lr}]`))t.removeAttribute(lr),ce(t,null)}function Ko(){for(let t of document.querySelectorAll("[data-bloom-placeholder]"))t.removeAttribute("data-bloom-placeholder")}function Gc(t){let e=st(),o=pg(t);if(!e||!o||Z(e)){Ko();return}e.getAttribute("data-bloom-placeholder")!==o&&e.setAttribute("data-bloom-placeholder",o)}function Yo(){let t=jc(),e=qs(),o=Go();if(!t.length||!e&&!o){Fo(),Ko();return}if(e){Fo(),Gc(t[0]??"");return}let n=fg();n?((B.store.index<0||B.store.index>=t.length)&&jo(),n.setAttribute(lr,""),ce(n,t[Math.max(0,B.store.index)%t.length]??"")):Fo(),B.store.heroOnlyOutsideProject?Ko():Gc(t[Math.max(0,B.store.index)%t.length]??"")}function ta(){clearInterval(sr),sr=void 0,B.store.mode==="interval"&&Go()&&(sr=setInterval(()=>{jo(),Yo()},B.store.intervalSec*dg))}function gg(t){B.store.mode!=="manual"||!(t.target instanceof Element)||!t.target.closest(`[${lr}]`)||getSelection()?.toString()||(jo(),Yo())}function hg(){Go()&&B.store.mode==="refresh"&&jo(),ta(),Yo()}var zc=b({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:B,styles:Kc,start(){Fo(),Ko(),_i=new AbortController,document.addEventListener("click",gg,{signal:_i.signal}),Go()&&B.store.mode==="refresh"&&jo(),ta(),Yc=[I(t=>G(t)&&Yo()),St(hg)]},stop(){_i?.abort();for(let t of Yc)t();clearInterval(sr),Fo(),Ko()},onSettingsChange(t){(t==="mode"||t==="intervalSec")&&ta(),Yo()}});var zo=D("bloom-history-"),ea=10,bg=3e3;function oa(t,e){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:zo("list")}),d=s("div",{class:zo("pager")}),l,u=F("Clear all",()=>{if(!l){u.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,u.textContent="Clear all"},bg);return}clearTimeout(l),l=void 0,u.textContent="Clear all",Qo([])},"danger");function m(){let E=[...qe.store.entries].toReversed(),f=o.trim().toLowerCase(),v=f?E.filter(L=>L.toLowerCase().includes(f)):E,A=Math.max(1,Math.ceil(v.length/ea));n=Math.min(n,A-1);let C=v.slice(n*ea,(n+1)*ea).map(L=>s("div",{class:zo("row")},s("button",{class:zo("text",r.has(L)?"text-open":"text-closed"),text:L,title:r.has(L)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(L)||r.add(L),m()}}}),e&&V("edit","Use",()=>e(L)),V("copy","Copy",()=>void _o(L)),V("trash","Delete",()=>Qo(qe.store.entries.filter(ft=>ft!==L)))));a.replaceChildren(...C.length?C:[s("div",{class:"bloom-muted",text:f?"No matching prompts.":"No saved prompts yet."})]),d.replaceChildren(s("span",{class:"bloom-muted",text:`${v.length} ${f?"matching":"saved"} \xB7 page ${n+1} of ${A}`}),F("Previous",()=>{n--,m()}),F("Next",()=>{n++,m()}),u);let[q,H]=d.querySelectorAll("button");q.disabled=n===0,H.disabled=n>=A-1,u.disabled=!E.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),t.append(s("div",{class:zo("manager")},i,a,d)),m();let p=Be((E,f)=>E==="InputHistory"&&f==="entries"&&m());return()=>{p(),clearTimeout(l),t.replaceChildren()}}var Qc=`/*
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
`;var Gt=D("bloom-history-"),vg=2e3,qe=y({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:t=>oa(t)},entries:{type:"custom",default:[]}}),K=null,na={text:"",at:0},It=null,ne=null,ra,to=()=>qe.store.entries.filter(t=>typeof t=="string");function Qo(t){qe.store.entries=t.slice(-qe.store.maxEntries)}function ia(t){let e=t.trim();if(!e)return;let o=Date.now();e===na.text&&o-na.at<vg||(na={text:e,at:o},Qo([...to().filter(n=>n!==e),e]))}function Wc(t){t.preventDefault()}function Ag(){let t=s("button",{class:Gt("hud-count"),attrs:{type:"button"},on:{mousedown:Wc,click:Eg}}),e=s("button",{class:Gt("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Wc,click:wg}});return s("div",{class:`bloom-root ${Gt("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},t,e)}function Vc(t,e){let o=st();if(!o||ne)return;It??=Ag();let n=`${t+1} / ${e}`,r=It.querySelector(`.${Gt("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();It.style.left=`${i.left+i.width/2}px`,It.style.top=`${i.top}px`,It.isConnected||document.body.append(It)}function _e(){K=null,It?.remove()}function wg(){K&&Rt(K.draft),_e(),st()?.focus()}function Jc(t){let e=to();if(!K)return;let o=e[t];K.index=t,K.shown=o,Rt(o),Vc(e.length-1-t,e.length)}function xg(t){let e=to();if(!e.length)return!1;if(!K){if(t===1)return!1;K={index:e.length,draft:Z(),shown:""}}let o=K.index+t;return o<0?!0:o>=e.length?(Rt(K.draft),_e(),!0):(Jc(o),!0)}function Sg(t){let e=to().indexOf(t);Wo(),!(e<0)&&(K??={index:e,draft:Z(),shown:""},Jc(e),st()?.focus())}function Wo(){if(!ne)return;ne.release(),ne.controller.abort(),ne.root.remove(),ne=null;let t=to();K&&t[K.index]===K.shown?Vc(t.length-1-K.index,t.length):K=null}function Eg(){if(ne)return;It?.remove();let t=s("div",{class:Gt("dialog-body")}),e=s("div",{class:`bloom-root ${Gt("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&Wo()}},s("div",{class:Gt("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:Gt("dialog-header")},s("h2",{class:Gt("dialog-title"),text:"Input history"}),V("close","Close",Wo)),t));e.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),Wo())},{capture:!0,signal:o.signal}),qt(e),ne={root:e,release:oa(t,Sg),controller:o},t.querySelector("input")?.focus()}function Zc(t){return go(t)?t:t instanceof HTMLElement?t.closest(c.composerInput):null}function qg(){if(st()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let e of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(e instanceof HTMLElement)||e.closest("[data-bloom]"))continue;let o=getComputedStyle(e);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function Tg(t){if(t.isComposing||t.key==="Process"||t.keyCode===229)return;let e=Zc(t.target);if(!e)return;if(t.key==="Enter"&&!t.shiftKey){ia(Z(e)),_e();return}if(t.key==="Escape"&&K){Rt(K.draft),_e(),t.preventDefault(),t.stopPropagation();return}if(t.key!=="ArrowUp"&&t.key!=="ArrowDown"||t.ctrlKey||t.metaKey||t.shiftKey||qg())return;let o=vs(e),n=t.key==="ArrowUp";!t.altKey&&!(n?o.first:o.last)||!n&&!K||xg(n?-1:1)&&(t.preventDefault(),t.stopPropagation())}function Mg(t){K&&Zc(t.target)&&Z()!==K.shown.trim()&&_e()}function Cg(t){t.target instanceof Element&&t.target.closest(c.sendButton)&&ia(Z())}var $c=b({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:qe,styles:Qc,start(){for(let e of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))e.remove();It=null,ra=new AbortController;let{signal:t}=ra;document.addEventListener("keydown",Tg,{capture:!0,signal:t}),document.addEventListener("input",Mg,{capture:!0,signal:t}),document.addEventListener("click",Cg,{capture:!0,signal:t}),document.addEventListener("submit",()=>ia(Z()),{capture:!0,signal:t})},stop(){ra?.abort(),Wo(),_e();for(let t of document.querySelectorAll('[data-bloom="history-hud"]'))t.remove();It=null},onSettingsChange(t){t==="maxEntries"&&Qo(to())}});var Xc=`/*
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
`;var kg=1500,Ig=5e3,Bg=2e3,ru=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],eo=y({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:ru,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),cr=new Map,aa=new Set,iu=0,ur,_c=[],tu="",dr=new Map;function au(t,e){cr.get(t)!==e&&(cr.set(t,e),clearTimeout(ur),ur=setTimeout(su,Bg))}function su(){let t={...eo.store.stamps,...Object.fromEntries(cr)};eo.store.stamps=Object.fromEntries(Object.entries(t).toSorted((e,o)=>o[1]-e[1]).slice(0,kg))}function Pg(t){let e=Dt(w())?.times;for(let o=t.length-1;o>=0;o--){let n=cr.get(t[o])??e?.get(t[o])??eo.store.stamps[t[o]];if(n)return n}return null}var Og=()=>ct().generating||Date.now()-iu<Ig;function la(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function lu(){let t=eo.store.sourceTimeZone;if(!t||t==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:t}),t}catch{return"UTC"}}function cu(t,e){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(t)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function uu(t){return Date.UTC(t.y,t.m-1,t.d,t.h,t.mi,t.s)}function eu(t,e){let o=t;for(let n=0;n<4;n++){let r=t-uu(cu(o,e));if(r===0)return o;o+=r}return o}function Rg(t,e){if(e==="UTC")return t;let o=(t%1e3+1e3)%1e3,n=t-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=eu(i,e),d=3600*1e3,l=Number.POSITIVE_INFINITY;for(let u of[-d,0,d]){let m=a+u;uu(cu(m,e))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:eu(i+d,e)+o}function Hg(t,e){let o=lu();return e||o==="UTC"?t:Rg(t,o)}function sa(t,e){return new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t)}function Dg(t){let e=la(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:e};if(sa(t,e)===sa(o,e))return new Intl.DateTimeFormat(void 0,n).format(t);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric"}).format(a),i=r(t)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(t)}function Ng(t,e){let o=new Date(e).toLocaleString(void 0,{timeZone:la()}),n=lu();if(n==="UTC"||e===t)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(t);return`${ru.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function Ug(t){let e=bt(t)??t.getAttribute("data-message-author-role")??t.closest(c.turn)?.getAttribute("data-turn")??t.querySelector(c.authorRole)?.getAttribute("data-message-author-role");if(Pn(e))return e;let o=Ae(t).at(-1);return Dt(w())?.chain.find(n=>n.id===o)?.role??null}var ou='[class*="group/activity-header"]';function Fg(t){let e=t.parentElement;if(!e)return null;let o=t.closest(c.turn);return o&&e!==o&&!o.contains(e)?null:e}function Kg(t){let e=t;for(let o=0;o<8&&e;o++){let n=Fg(e);if(!n)return null;let r=[...n.children],i=r.indexOf(e);for(let a=i-1;a>=0;a--){let d=r[a],l=d.matches(ou)?d:d.querySelector(ou);if(l)return l;if(d.matches(c.searchUnit)||d.querySelector(c.searchUnit))return null}if(n===e.closest(c.turn))return null;e=n}return null}function Yg(t){let e=t.parentElement;for(let o=0;o<4&&e;o++){if(e.classList.contains("flex-col"))return e;e=e.parentElement}return t.parentElement??t}function Gg(t,e){if(e==="assistant"){let o=Kg(t);if(o)return Yg(o)}return t}function nu(t){return t.querySelector(':scope > time[data-bloom="timestamp"]')}function jg(t,e){let o=`${t}:${e}`,n=dr.get(o);if(n)return n;let r=Hg(t,e),i={instant:r,text:Dg(r)};return dr.set(o,i),i}function zg({unit:t,role:e,target:o},n,r){let i=Ae(t);if(!i.length||!Zt(t)||t.querySelector("time:not([data-bloom])"))return;if(!n){nu(t)?.remove();return}let a=Pg(i),d=!1;if(!a&&Og()){a=Date.now();let E=i.at(-1);aa.add(E),au(E,a),d=!0}else a&&aa.has(i.at(-1))&&(d=!0);if(e==="assistant"&&r?.contains(t))return;let l=o.querySelector('time[data-bloom="timestamp"]')??nu(t);if(!a||eo.store.hideOwnMessages&&e==="user"){l?.remove();return}let{instant:u,text:m}=jg(a,d);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let p=s("time",{class:`bloom-timestamp bloom-timestamp-${e??"assistant"}`,text:m,title:Ng(a,u),attrs:{"data-bloom":"timestamp",datetime:new Date(u).toISOString()}});l&&l.replaceWith(p),(p.parentElement!==o||p!==o.firstElementChild)&&o.prepend(p)}var Vo=Qt(()=>{let t=sa(Date.now(),la());t!==tu&&(dr.clear(),tu=t);let e=ct().generating?[...document.querySelectorAll(c.turn)].at(-1):void 0,o=Mo().map(r=>{let i=Ug(r);return{unit:r,role:i,target:Gg(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)zg(r,n.get(r.target)===r.unit,e)}),du=b({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:eo,styles:Xc,start(){_c=[I(t=>G(t)&&Vo()),Lt.on("conversation",Vo),Lt.on("message-time",({messageId:t,time:e})=>{aa.delete(t),au(t,e),Vo()}),$.on("fall",()=>{iu=Date.now(),Vo()})]},stop(){for(let t of _c)t();ur&&(clearTimeout(ur),su());for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove()},onSettingsChange(t){if(t!=="stamps"){dr.clear();for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove();Vo()}}});var Qg=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],Wg=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],mu=y({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),pu=b({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:mu,styles:()=>wt([...Qg,...mu.store.hideDictationSettings?Wg:[]])});var Te="data-bloom-share",Vg=/^\/g\/g-p-/,Jg=/^(?:share|分享)$/i,Zg=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],$g=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${Te}="project"]`],ca=y({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),mr,ua=!1;function Xg(t){if(!G(t))return;let e=Vg.test(location.pathname)&&!w();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${Te}]`))!e||!Jg.test(g(o.textContent??""))?o.removeAttribute(Te):o.hasAttribute(Te)||o.setAttribute(Te,"project")}var fu=b({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:ca,styles:()=>wt([...ca.store.hideShareChat?Zg:[],...ca.store.hideShareProject?$g:[]]),start(){ua=!0,Et().then(()=>{ua&&!mr&&(mr=I(Xg))})},stop(){ua=!1,mr?.(),mr=void 0;for(let t of document.querySelectorAll(`[${Te}]`))t.removeAttribute(Te)}});var gu='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',_g='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',th="[data-bloom-profile-plan]",hu="visibility:hidden!important;user-select:none!important",yu=y({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function eh(){let{hideUsername:t,hideEmail:e,enlargePlan:o,alignPlanWithAvatar:n}=yu.store,r=[];return t&&r.push(n?`:is(${gu}){display:none!important}`:`:is(${gu}){${hu}}`),e&&r.push(`:is(${_g}){${hu}}`),t&&o&&r.push(`${th}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var bu,vu=b({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:yu,styles:eh,start(){bu=Ct()},stop(){bu?.()}});var jt="data-bloom-new-chat",oh=/^(?:new chat|新聊天)$/i,nh=`[data-bloom], [data-app-action-sidebar-project-row], ${c.rail}, ${c.oldRail}`,rh=`${c.oldSidebar}, #app-shell-sidebar, [data-sidebar-navigation-root], nav`,ih=`button, a, [role="button"], [${jt}]`,Au=y({hideSidebarNewChat:{type:"boolean",description:"Hide the full-width New chat button under the sidebar header.",default:!0}}),pr,da=!1;function ah(t){if(t.closest(nh)||!t.closest(rh))return!1;if(t instanceof HTMLAnchorElement)try{let e=new URL(t.href,location.origin);if(e.origin!==location.origin||e.pathname!=="/")return!1}catch{return!1}return oh.test(g(t.textContent??""))}function sh(t){if(G(t))for(let e of document.querySelectorAll(ih))ah(e)?e.hasAttribute(jt)||e.setAttribute(jt,""):e.removeAttribute(jt)}var wu=b({name:"NoSidebarNewChat",description:"Hide the full-width New chat button under the sidebar header. The Recents plus and the rail stay.",authors:["Bloom contributors"],tags:["ui"],icon:"edit",enabledByDefault:!0,startAt:"Init",settings:Au,styles:()=>wt(Au.store.hideSidebarNewChat?[`[${jt}]`,`div:has(> [${jt}]:only-child)`,`div:has(> div:only-child > [${jt}]:only-child)`]:[]),start(){da=!0,Et().then(()=>{da&&!pr&&(pr=I(sh))})},stop(){da=!1,pr?.(),pr=void 0;for(let t of document.querySelectorAll(`[${jt}]`))t.removeAttribute(jt)}});var lh=new Set(["chatgpt","new chat","\u65B0\u804A\u5929","codex"]);function ch(){let t=g(document.title.replace(/\s*[|–-]\s*(?:ChatGPT|Codex)$/i,""));return t&&!lh.has(t.toLowerCase())?t:null}function Jo(t){return t?xo(t)??(Oe(t,w())?ch():null):null}var xu=`/*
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
`;var rt=D("bloom-recent-"),Bt="home",dh=50,Su=140,mh=new Set(["Backquote"]),ph=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),S=y({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(t=>({label:t,value:t})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),re=null,pt=[],vt=0,ma,Eu=[],gr=()=>ue()?null:w()??(Re()?Bt:null);function qu(t,e){return Object.fromEntries(Object.entries(t).filter(([o])=>e.has(o)))}function Mu(t){let e=Jo(t);e&&S.store.titles[t]!==e&&(S.store.titles={...S.store.titles,[t]:e});let o=nl(location.href);o&&t===w()&&S.store.projects[t]!==o&&(S.store.projects={...S.store.projects,[t]:o})}function Tu(t){if(!t)return;let e=[t,...S.store.visits.filter(n=>n!==t)].slice(0,dh),o=new Set(e);S.store.visits=e,Object.keys(S.store.previews).some(n=>!o.has(n))&&(S.store.previews=qu(S.store.previews,o)),Object.keys(S.store.titles).some(n=>!o.has(n))&&(S.store.titles=qu(S.store.titles,o)),t!==Bt&&Mu(t)}function fh(t){if(!S.store.visits.includes(t))return;let{[t]:e,...o}=S.store.titles,{[t]:n,...r}=S.store.previews,{[t]:i,...a}=S.store.projects;S.store.visits=S.store.visits.filter(d=>d!==t),S.store.titles=o,S.store.previews=r,S.store.projects=a}function fr(t){if(!t||!S.store.visits.includes(t))return;let e={},o=Dt(t)?.chain??[];for(let r of o)e[r.role]=At(Rn(r),Su);if(t===w())for(let r of te()){let i=Ye(r);i&&(e[r.role]=At(i,Su))}let n=S.store.previews[t];!e.user&&!e.assistant||n?.user===e.user&&n?.assistant===e.assistant||(S.store.previews={...S.store.previews,[t]:e})}function gh(){let t=Number(S.store.maxRecent);return S.store.visits.filter(e=>e!==Bt||S.store.includeHome).slice(0,t)}function Cu(t){if(no(),t===gr())return;let e=t===Bt?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):ri(t)[0];e?e.click():location.assign(t===Bt?"/":`/c/${t}`)}function hh(t){let e=t===Bt?null:S.store.previews[t],o=e&&["user","assistant"].filter(n=>e[n]).map(n=>s("span",{class:rt("preview"),attrs:{"data-role":n},text:e[n]}));return s("span",{class:rt("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:rt("page")},...o):s("span",{class:rt("fallback")},N(t===Bt?"plus":"bloom")))}function bh(t,e){let o=t===Bt?"New chat":S.store.titles[t]??Jo(t)??"Untitled chat",n=t===Bt?null:S.store.projects[t];return s("button",{class:rt("item"),attrs:{type:"button",role:"option","aria-selected":String(e===vt),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>Cu(t),pointerenter:()=>e!==vt&&oo(e)}},hh(t),s("span",{class:rt("meta")},s("span",{class:`${rt("title")} bloom-truncate`,text:o}),n&&s("span",{class:rt("project")},N("folder"),s("span",{class:"bloom-truncate",text:n}))))}function Lu(){pt.length?Cu(pt[vt]):no()}function oo(t){pt.length&&(vt=(t+pt.length)%pt.length,re?.querySelectorAll(`.${rt("item")}`).forEach((e,o)=>e.setAttribute("aria-selected",String(o===vt))))}function yh(){fr(w());let t=gr();pt=gh(),t&&(pt=[t,...pt.filter(o=>o!==t)].slice(0,Number(S.store.maxRecent))),vt=pt.length>1?1:0;let e=pt.length?s("div",{class:rt("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...pt.map(bh)):s("div",{class:rt("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});e.style.setProperty("--bloom-recent-count",String(pt.length)),re=s("div",{class:`bloom-root ${rt("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&no()}},s("div",{class:rt("panel")},e)),qt(re)}function no(){re?.remove(),re=null}var vh=t=>mh.has(t.code)||ph.has(t.key);function Ah(t){if(t.ctrlKey&&!t.altKey&&!t.metaKey&&vh(t)){t.preventDefault(),t.stopPropagation(),re?oo(vt+(t.shiftKey?-1:1)):yh();return}if(!re)return;let o={Escape:no,Enter:Lu,ArrowRight:()=>oo(vt+1),ArrowDown:()=>oo(vt+1),ArrowLeft:()=>oo(vt-1),ArrowUp:()=>oo(vt-1)}[t.key];o&&(t.preventDefault(),t.stopPropagation(),o())}function wh(t){re&&t.key==="Control"&&Lu()}var ku=b({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:S,styles:xu,start(){ma=new AbortController;let{signal:t}=ma;addEventListener("keydown",Ah,{capture:!0,signal:t}),addEventListener("keyup",wh,{capture:!0,signal:t}),addEventListener("blur",no,{signal:t}),document.addEventListener("visibilitychange",()=>document.hidden&&fr(w()),{signal:t}),Eu=[St(({prevId:i})=>{fr(i),Tu(gr())}),Lt.on("conversation",({id:i})=>{S.store.visits.includes(i)&&Mu(i),fr(i)}),Lt.on("conversation-missing",({id:i})=>fh(i))];let{visits:e,titles:o,previews:n}=S.store,r=e.filter(i=>i!==Bt&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(S.store.visits=e.filter(i=>!r.includes(i))),Tu(gr())},stop(){ma?.abort();for(let t of Eu)t();no()}});var pa="data:audio/mpeg;base64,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";var Iu=new T("ResponseNotification"),xh=.5,Bu="BloomNoticeClaim",Sh=3e4,Zo=y({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:t=>(t.append(F("Preview",Du)),()=>t.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),Pu=null,fa=new Map,Ou=[],ga,Eh=t=>Uint8Array.from(atob(t.slice(t.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;function qh(t,e){let o=fa.get(e);return o||(o=(e.startsWith("data:")?Promise.resolve(Eh(e)):en(e)).then(n=>t.decodeAudioData(n)),o.catch(()=>fa.delete(e)),fa.set(e,o)),o}async function Ru(t){Pu??=new AudioContext;let e=Pu;e.state==="suspended"&&e.resume();let o=e.createBufferSource(),n=e.createGain();o.buffer=await qh(e,t),n.gain.value=xh,o.connect(n).connect(e.destination),o.start()}function Du(){let t=Zo.store.soundUrl.trim();Ru(t||pa).catch(e=>{Iu.warn("Sound failed",e),t&&Ru(pa).catch(o=>Iu.warn("Default chime failed",o))})}function Th(t){let e=`${t??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:e,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:e,silent:!0});o.onclick=()=>{focus(),o.close()}}function Mh(t){let e=tn(cn(Bu)??"");return t&&P(e)&&e.id===t&&Date.now()-Number(e.at)<Sh?!1:(un(Bu,{id:t,at:Date.now()}),!0)}function Hu(t){Zo.store.onlyWhenHidden&&!document.hidden||Mh(t)&&(Zo.store.sound&&Du(),Zo.store.browserNotification&&Th(Jo(t)))}function Ch(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(ga=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:ga.signal}))}var Nu=b({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:Zo,start(){Ch(),Ou=[$.on("fall",({conversationId:t,outcome:e})=>e==="done"&&Hu(t)),$.on("background",({conversationId:t})=>Hu(t))]},stop(){for(let t of Ou)t();ga?.abort()}});var Lh=`:is(${c.sidebarScroll}, :has(> ${c.sidebarScroll})) + :has(${c.menuButton})`,kh=`${c.rail} > :has(${c.menuButton})`,ba=`:is(${Lh}, ${kh}, ${c.oldProfile}):not(:hover)`,ha="[data-bloom-profile-avatar]",Ih=`:is(${ba}, ${ba} :has(${ha})) > :not(${ha}, :has(${ha}))`,Fu=y({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function Bh(){let{opacity:t,fadeAvatar:e}=Fu.store;return t>=100?"":`${e?ba:Ih}{opacity:${t/100}!important}`}var Uu,Ku=b({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:Fu,styles:Bh,start(){Uu=Ct()},stop(){Uu?.()}});var Yu=`/*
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
`;var Y=D("bloom-star-chats"),Oh=80,Rh=60,Hh=1200,Dh=120,$o=y({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),Nh=`:is(${c.turnActions}) ${c.readAloud}`,ya,va=!1,ie=!1,Ce=!1,hr=0,_=null,br="",R=null,Aa,ae;function xa(){let t=$o.store.messages;return Array.isArray(t)?t.filter(e=>P(e)&&typeof e.conversationId=="string"&&typeof e.messageId=="string"&&(e.role==="user"||e.role==="assistant")&&typeof e.snippet=="string"&&typeof e.starredAt=="number"):[]}var Gu=t=>t.replace(/^local:/,"").split(":").at(-1)??t;function yr(t,e){return t===e?!0:t.endsWith(e)||e.endsWith(t.replace(/^local:/,""))||Gu(t)===Gu(e)}function Sa(){let t=w();return t?xa().filter(e=>yr(e.conversationId,t)):[]}function Uh(t,e){return xa().some(o=>yr(o.conversationId,t)&&o.messageId===e)}function ju(t){let e=xa(),o=e.some(n=>yr(n.conversationId,t.conversationId)&&n.messageId===t.messageId);$o.store.messages=o?e.filter(n=>!(yr(n.conversationId,t.conversationId)&&n.messageId===t.messageId)):[{...t,starredAt:Date.now()},...e].slice(0,Oh)}function wa(t){return t.messageIds[0]||t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/,"")||t.el.getAttribute("data-turn-key")?.replace(/^history-content:/,"")||""}function Fh(t){return At(Ye(t)||g(t.el.textContent??""),Rh)}function Kh(t){let e=t.closest(c.turn);if(!e)return null;let o=te().filter(n=>e.contains(n.el));return o.find(n=>n.el.contains(t)||n.el===e)??o.findLast(n=>n.el.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function Yh(){let t=[...document.querySelectorAll(c.turnActions)].filter(e=>!e.closest(`[data-bloom], [role="dialog"], [inert], pre, ${c.sidebars}`));return t.filter(e=>!t.some(o=>o!==e&&o.contains(e)))}function Gh(t,e){let o=$o.store.replaceReadAloud?e.querySelector(c.readAloud):null;if(o&&!o.closest("[data-bloom]")){t.nextElementSibling!==o&&o.before(t);return}let n=jh(e);(t.parentElement!==n||n.lastElementChild!==t)&&n.append(t)}function jh(t){let e=[...t.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return e.length?[...t.children].find(n=>n instanceof HTMLElement&&n!==e[0]&&e.every(r=>n.contains(r)))??t:t}function zh(){let t=new Set,e=[],o=n=>{!(n instanceof HTMLButtonElement)||t.has(n)||(t.add(n),e.push(n))};for(let n of document.querySelectorAll(c.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=g(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return e}function Qh(){return zh().filter(e=>{if(e.dataset.bloom==="message-star"||e.closest("[data-bloom], [role='dialog'], [inert]")||e.closest(c.sidebars))return!1;let o=e.getBoundingClientRect();return o.width===0&&o.height===0?!!e.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((e,o)=>o.getBoundingClientRect().left-e.getBoundingClientRect().left||(e.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function zu(t,e,o,n){return s("button",{class:e,attrs:{type:"button","aria-label":t,[j]:t,...n?{[Tt]:n}:{}},on:{pointerdown:r=>r.stopPropagation(),mousedown:r=>r.stopPropagation(),click:r=>{r.preventDefault(),r.stopPropagation(),o(r)}}},N("star"))}function Wh(t,e){let o=e?"Unstar":"Star";t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-label",o),t.setAttribute(j,o)}function vr(){return ie||Ce}function ro(){hr&&window.clearTimeout(hr),hr=0}function io(){ie=!1,Ce=!1,ro(),ae?.enter(),_?.remove(),_=null,br="",R?.classList.remove(Y("-open")),R?.setAttribute("aria-expanded","false")}function Ar(t){return t instanceof Node&&!!(R?.contains(t)||_?.contains(t))}function Vh(t){t.classList.add(Y("-flash")),window.setTimeout(()=>t.classList.remove(Y("-flash")),Hh)}function Jh(t){let e=te().find(n=>wa(n)===t),o=e?.el.closest(c.turn)??e?.el;o&&(o.scrollIntoView({block:"start"}),Vh(o))}function Zh(){let t=w(),e=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!t||ue()){for(let n of o)n.remove();return}for(let n of Yh()){if(!Zt(n))continue;let r=Kh(n),i=r?wa(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=zu("Star",Y("-star"),()=>{let d=w(),l=te().find(u=>wa(u)===i);!d||!l||ju({conversationId:d,messageId:i,role:l.role,snippet:Fh(l)})},"top"),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),Wh(a,Uh(t,i)),Gh(a,n),e.add(a)}for(let n of o)e.has(n)||n.remove()}function $h(){if(!_||!R)return;let t=R.getBoundingClientRect(),e=_.offsetWidth||288,o=_.offsetHeight||120,n=t.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,t.top-o-6));let r=Math.max(8,Math.min(t.right-e,window.innerWidth-e-8));_.dataset.place=n>=t.bottom?"below":"above",_.style.left=`${Math.round(r)}px`,_.style.top=`${Math.round(n)}px`}function Xh(){if(!vr()||!R){_?.remove(),_=null,br="",R?.classList.remove(Y("-open")),R?.setAttribute("aria-expanded","false");return}let t=Sa(),e=t.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!_||br!==e){_?.remove();let o=t.map(n=>s("div",{class:Y("-row")},s("button",{class:Y("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),io(),Jh(n.messageId)}}},s("span",{class:Y("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:Y("-snip"),text:n.snippet||"Message"})),zu("Unstar",Y("-unstar"),()=>ju(n))));_=s("div",{class:`bloom-root ${Y("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{ro(),ae?.enter(),Ce=!0},pointerleave:n=>{Ar(n.relatedTarget)||ie||ae?.leave(n)}}},s("div",{class:Y("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:Y("-head"),text:"Starred"}),s("div",{class:Y("-body")},...o.length?o:[s("div",{class:Y("-empty"),text:"No starred messages in this chat"})])),document.body.append(_),br=e}$h(),R.classList.add(Y("-open")),R.setAttribute("aria-expanded","true")}function _h(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let t=Qh(),e=t?.parentElement??null,o=w();if(!t||!e||e.closest(c.sidebars)||!o||ue()||!Zt(e)){R?.remove(),R=null,io();return}R||(R=s("button",{class:Y("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false",[j]:"Starred messages",[Tt]:"bottom"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{ro(),ae?.enter(),hr=window.setTimeout(()=>{Ce=!0,Me()},Dh)},pointerleave:r=>{Ar(r.relatedTarget)||(ro(),vr()&&ae?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),ie=!ie,Ce=ie,ro(),ie||io(),Me()}}},N("star"))),(R.parentElement!==e||R.nextElementSibling!==t)&&t.before(R);let n=t.getBoundingClientRect();n.width>0&&(R.style.width=`${n.width}px`,R.style.height=`${n.height}px`),R.classList.toggle(Y("-here"),Sa().length>0),Xh()}function tb(){let t=new Set(Sa().map(e=>e.messageId));for(let e of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))e.classList.toggle(Y("-mark"),!!e.dataset.messageId&&t.has(e.dataset.messageId))}function Me(){if(!va){va=!0;try{for(let t of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();Zh(),_h(),tb()}finally{va=!1}}}function eb(){io(),R?.remove(),R=null;for(let t of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();for(let t of document.querySelectorAll(`.${Y("-mark")}`))t.classList.remove(Y("-mark"))}var Qu=b({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:$o,styles:()=>`${Yu}${$o.store.replaceReadAloud?wt([Nh]):""}`,onSettingsChange(t){(t==="messages"||t==="replaceReadAloud")&&Me()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();ae=Un({over:Ar,trigger:()=>R,panel:()=>_,setHeld(o){if(o){Ce=!0,Me();return}ie||(Ce=!1,Me())}}),ya=I(o=>G(o)&&Me());let t=o=>{Ar(o.target)||vr()&&io()};document.addEventListener("pointerdown",t,!0);let e=o=>{o.key!=="Escape"||!vr()||(o.preventDefault(),io())};document.addEventListener("keydown",e,!0),Aa=()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",e,!0)},Me()},stop(){ya?.(),ya=void 0,Aa?.(),Aa=void 0,ro(),ae?.dispose(),ae=void 0,eb()}});var Wu="filter:blur(6px)!important;transition:filter 0.2s ease",WS=`:is(${c.sidebars})`,Le="data-bloom-streamer-open",ob="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item",Vu=":not([data-app-action-sidebar-thread-row] *, [data-app-action-sidebar-project-row] *)";function nb(){return{conversations:{selectors:["[data-app-action-sidebar-thread-title]"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:["[data-app-action-sidebar-project-label]"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile] img","[data-bloom-menu] img","[data-bloom-settings-avatar]"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]","[data-bloom-settings-name]","[data-bloom-settings-username]",c.settingsAccountName,c.settingsAccountUsername],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]',"[data-bloom-settings-email]",c.settingsAccountEmail],hover:!1},accountAge:{selectors:["[data-bloom-settings-age]",c.settingsAccountAge],hover:!1},accountPlan:{selectors:["[data-bloom-settings-plan]",c.settingsAccountPlan],hover:!1},headerTitle:{selectors:[`[data-thread-title]${Vu}`,`[data-thread-title-trigger]${Vu}`],hover:!1}}}var Ju=y({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar, including on the official Settings page.",default:!0},accountName:{type:"boolean",description:"Blur the account name and username, including on the official Settings page.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email, including on the official Settings page.",default:!0},accountAge:{type:"boolean",description:"Blur the age or birth year on the official Settings account page.",default:!0},accountPlan:{type:"boolean",description:"Blur the plan on the official Settings account page.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function rb(t,e){let o=[`:is(${t}):hover`,`.bloom-recent-item:hover :is(${t})`,`:is(${t})[${Le}]`];return e&&o.push(`${e}:hover`,`${e}:hover :is(${t})`,`${e}:is(${t}):hover`,`${e}[${Le}]`,`${e}[${Le}] :is(${t})`),o.join(",")}function ib(){let t=nb();return Object.entries(t).filter(([e])=>Ju.store[e]).map(([,e])=>{let o=e.selectors.join(",");if(!e.hover)return`:is(${o}){${Wu}}`;let n="row"in e?e.row:void 0;return`:is(${o}){${Wu}}${rb(o,n)}{filter:none!important}`}).join(`
`)}function ab(t,e){for(let o of document.elementsFromPoint(t,e))if(o instanceof Element){let n=o.closest(ob);if(n)return n}return null}function Ta(t){for(let e of document.querySelectorAll(`[${Le}]`))e!==t&&e.removeAttribute(Le);t&&!t.hasAttribute(Le)&&t.setAttribute(Le,"")}var ao,sb=Qt(()=>{ao&&Ta(ab(ao.clientX,ao.clientY))});function Ea(t){ao=t,sb()}function lb(t){t.relatedTarget instanceof Node&&document.documentElement.contains(t.relatedTarget)||(ao=void 0,Ta(null))}var qa,wr,Zu=b({name:"StreamerMode",description:"Blur conversation titles, project names and your account details, including official Settings, while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:Ju,styles:ib,start(){qa=Ct(),wr=new AbortController;let t={capture:!0,signal:wr.signal,passive:!0};document.addEventListener("pointerover",Ea,t),document.addEventListener("pointermove",Ea,t),document.addEventListener("pointerout",Ea,t),window.addEventListener("pointerleave",lb,t)},stop(){wr?.abort(),wr=void 0,ao=void 0,Ta(null),qa?.(),qa=void 0}});var se=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),Ma=y({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function cb(){let t=[`${se}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${se}>*{margin-block:0!important}`];return Ma.store.italic||t.push(`${se}{font-style:inherit!important}`),Ma.store.quotes||(t.push(`${se}{quotes:none!important}`),t.push(`${se}::before,${se}::after,${se} p::before,${se} p::after{content:none!important}`)),t.join(`
`)}var $u=b({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:Ma,styles:cb});var ub=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],db=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",mb='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',Xu=y({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function pb(){let t=`${Xu.store.width}rem`;return`:root,[data-app-action-timeline-scroll],[data-chatgpt-composer],[data-composer-input]{--thread-content-max-width:${t}!important;--composer-adjacent-max-width:${t}!important}`}var _u=b({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:Xu,styles:pb});var fb=[yl,Us,ic,fc,bc,vc,Mc,Dc,zc,$c,du,pu,fu,vu,wu,ku,Nu,Ku,Qu,Zu,$u,_u],Ca=fb;var gb=new T("Bloom"),td="2.0.130";var La=0,xr,Xo="__bloomOnShortcut";function Sr(t){if(t.isComposing||!t.shiftKey||!(t.metaKey||t.ctrlKey)||t.key!=="b"&&t.key!=="B")return;t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation();let e=Zs();Xt();for(let o of document.querySelectorAll("[data-bloom='settings']"))o.remove();e||Ke()}function hb(){let t=gt;t[Xo]&&document.removeEventListener("keydown",t[Xo],!0),t[Xo]=Sr,document.addEventListener("keydown",Sr,!0)}function bb(){La++,document.removeEventListener("keydown",Sr,!0);let t=gt;t[Xo]===Sr&&delete t[Xo],xr?.(),xr=void 0,ds(),co(),rn()}async function ka(){let t=++La,e=()=>t===La;co(),rn();for(let o of Ca)o.updatedAt=Ls[o.name];Xa(Ca),Va(),ts(),on("base",ps),Ms(),hb(),bn("Init"),Yr().then(()=>{e()&&(Fa(),bn("DOMContentLoaded"))}),await Gr(),e()&&(bn("HostReady"),xr?.(),xr=_s(),us(),gb.info(`Bloom++ ${td} app host ready`))}var yb=new T("Boot");window===window.top&&(Ya(gt.Bloom),Ga(Ia),ka().catch(t=>yb.error("Startup failed",t)));})();
