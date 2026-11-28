// ==UserScript==
// @name         Bloom++ (ChatGPT app)
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.0.126
// @description  Bloom++ host for the official ChatGPT macOS app. Injected over loopback CDP; not a web userscript.
// @author       0-V-linuxdo & Bloom contributors
// @homepageURL  https://github.com/0-V-linuxdo/Bloom
// @supportURL   https://github.com/0-V-linuxdo/Bloom/issues
// @match        app://*/*
// @run-at       document-start
// @grant        none
// @license      GPL-3.0-or-later
// ==/UserScript==

/* Bloom++ v2.0.126 ChatGPT app host. SPDX-License-Identifier: GPL-3.0-or-later */

"use strict";(()=>{var Du=Object.defineProperty;var Nu=(t,e)=>{for(var o in e)Du(t,o,{get:e[o],enumerable:!0})};var T=class{constructor(e){this.tag=e}log(e,o){console[e](`[Bloom++] [${this.tag}]`,...o)}debug(...e){this.log("debug",e)}info(...e){this.log("info",e)}warn(...e){this.log("warn",e)}error(...e){this.log("error",e)}};var et=(t,e,o)=>Math.min(o,Math.max(e,t)),P=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),hr=t=>`${t}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,vt=(t,e)=>t.length>e?`${t.slice(0,e-1)}\u2026`:t,v=t=>t.replaceAll(/[​-‍﻿]/g,"").replaceAll(/\s+/g," ").trim();function xa(t,e){return`${t} ${e}${t===1?"":"s"}`}async function Wo(t){if(typeof GM_setClipboard=="function"){GM_setClipboard(t,"text");return}await navigator.clipboard.writeText(t)}function Vo(t){try{return JSON.parse(t)}catch{return}}var gt=typeof unsafeWindow>"u"?window:unsafeWindow,Uu=200,Fu=300;function Jo(t){return new Promise((e,o)=>GM_xmlhttpRequest({url:t,responseType:"arraybuffer",onload:({status:n,response:r})=>n>=Uu&&n<Fu?e(r):o(new Error(`HTTP ${n}`)),onerror:()=>o(new Error("Request failed")),ontimeout:()=>o(new Error("Request timed out"))}))}var Ku=new T("Styles"),Kt=new Map,oo=new Set,ae=new Map,br=!0,Sa=t=>t.replaceAll(/[^A-Za-z0-9_-]/g,"_"),Yu=t=>`:where(:root){--bloom-sheet-${Sa(t)}:1}`,Gu=(t,e)=>`${Yu(t)}${e}`,qa=t=>`bloom-style-${t}`;function Ea(t){try{return[...t.cssRules].map(e=>e.cssText).join(`
`)}catch{return""}}function ju(t,e){let o=Ea(t);return o?o.includes(`--bloom-sheet-${Sa(e)}`)?!0:e==="plugin-StreamerMode"?o.includes("blur(6px)")&&(o.includes("data-app-action-sidebar-thread-title")||o.includes("data-bloom-streamer-open")):e==="plugin-WiderChat"?o.includes("--composer-adjacent-max-width")&&o.includes("--thread-content-max-width"):e==="plugin-ComposerOpacity"?o.includes("--composer-layout-surface-backdrop-filter")||o.includes("--composer-layout-surface-background")&&o.includes("color-mix"):!1:!1}function Ta(t){let e=Ea(t);return e?!!(e.includes("--bloom-")||e.includes(".bloom-")||e.includes("[data-bloom")||e.includes("--bloom-sheet-")||e.includes("blur(6px)")&&e.includes("data-app-action-sidebar-thread-title")||e.includes("--composer-adjacent-max-width")&&e.includes("--thread-content-max-width")||e.includes("--composer-layout-surface-backdrop-filter")):!1}function Ma(){let t=document.adoptedStyleSheets.filter(e=>!oo.has(e)&&!Ta(e));document.adoptedStyleSheets=[...t,...Kt.values()]}function Ca(t){document.readyState==="loading"||t.parentNode===document.head||document.head.append(t)}function zu(t,e){let o=ae.get(t);o||(o=document.createElement("style"),o.id=qa(t),ae.set(t,o)),o.textContent!==e&&(o.textContent=e),Ca(o)}function Zo(t,e){let o=Gu(t,e);if(br)try{let n=Kt.get(t);n||(n=new gt.CSSStyleSheet,Kt.set(t,n),oo.add(n)),n.replaceSync(o),Ma();return}catch(n){Ku.warn("Constructed style sheets unavailable, using <style> after parsing",n),br=!1;let r=Kt.get(t);r&&oo.delete(r),Kt.delete(t)}zu(t,o)}function no(t){let e=Kt.get(t);e&&(oo.delete(e),Kt.delete(t)),ae.get(t)?.remove(),ae.delete(t);for(let o of document.querySelectorAll(`style[id="${qa(t)}"]`))o.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(o=>o!==e&&!ju(o,t)),br&&Ma()}catch{}}function ro(){Kt.clear(),oo.clear();for(let t of ae.values())t.remove();ae.clear();for(let t of document.querySelectorAll("style[id^='bloom-style-']"))t.remove();try{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(t=>!Ta(t))}catch{}}function ka(){for(let t of ae.values())Ca(t)}var H=t=>(...e)=>e.map(o=>t+o).join(" "),$o=(...t)=>t.filter(Boolean).join(" "),Yt=t=>t.length?`${t.map(e=>`${e}:not([data-bloom])`).join(",")}{display:none!important}`:"";var La="__bloomHost",yr=new T("Boot"),Qu=['[data-bloom="navigator"]','[data-bloom="settings"]','[data-bloom="history-hud"]','[data-bloom="history-dialog"]','[data-bloom="star-list"]','[data-bloom="entry"]','[data-bloom="menu-entry"]','[data-bloom="menu-flyout"]','[data-bloom="message-star"]','[data-bloom="starred"]','[data-bloom="chat-star"]','[data-bloom="queue"]','[data-bloom="recent"]','[data-bloom="quote-chip"]','[data-bloom="quote-back"]','[data-bloom="cls"]','[data-bloom="timestamp"]','[data-bloom="tooltip"]','[data-bloom="notices"]'].join(", "),Wu=["data-bloom-greeting","data-bloom-placeholder","data-bloom-streamer-open","data-bloom-share","data-bloom-invite","data-bloom-csi-avatar","data-bloom-csi-sized"];function Xo(){if(!(typeof document>"u"||!document.documentElement)){for(let t of document.querySelectorAll(Qu))t.remove();for(let t of Wu)for(let e of document.querySelectorAll(`[${t}]`))e.removeAttribute(t);for(let t of document.querySelectorAll("[data-bloom-text]"))t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text")}}function Vu(t){if(yr.warn("Replacing another Bloom++ instance",t.VERSION),t.destroy){t.destroy();return}for(let e of t.plugins?.values()??[]){try{e.stop?.()}catch(o){yr.error("Failed to stop previous plugin",o)}e.styles="",e.start=void 0}ro()}function Ia(t){let e=gt,o=new Set;for(let n of[t,e.Bloom,e[La]])if(!(!n||o.has(n))){o.add(n);try{Vu(n)}catch(r){yr.error("Failed to retire Bloom++",r)}}Xo()}function Ba(t){let e=gt;try{delete e.Bloom}catch{}Object.defineProperty(e,"Bloom",{value:t,configurable:!0,writable:!0}),Object.defineProperty(e,La,{value:t,configurable:!0,writable:!0})}var Aa={};Nu(Aa,{VERSION:()=>Ru,destroy:()=>Uh,init:()=>va,plugins:()=>X});var Ju=new T("Dom");function s(t,e={},...o){let n=document.createElement(t);e.class&&(n.className=e.class),e.text!=null&&(n.textContent=e.text),e.title&&(n.title=e.title);for(let[r,i]of Object.entries(e.attrs??{}))n.setAttribute(r,i);for(let[r,i]of Object.entries(e.on??{}))n.addEventListener(r,i);for(let r of o)r&&n.append(r);return n}var Pa=document.createElement("template");function Oa(t){return Pa.innerHTML=t.trim(),Pa.content.firstElementChild.cloneNode(!0)}var rt=t=>t instanceof HTMLElement&&t.isConnected&&t.getClientRects().length>0&&!t.closest("[inert]"),At=(t,e=document)=>[...e.querySelectorAll(t)].find(rt)??null,Zu=16,$u="onmessage=event=>setInterval(()=>postMessage(0),event.data)";function en(t,e){let o=setInterval(t,e),n;try{n=new Worker(URL.createObjectURL(new Blob([$u],{type:"text/javascript"}))),n.addEventListener("message",t),n.postMessage(e)}catch{n=void 0}return()=>{clearInterval(o),n?.terminate()}}function vr(t){document.hidden?setTimeout(t,Zu):requestAnimationFrame(t)}function Gt(t){let e=!1;return()=>{e||(e=!0,vr(()=>{e=!1;try{t()}catch(o){Ju.error("Scheduled task failed",o)}}))}}var _o=new Set,tn=[],io,Xu=Gt(()=>{let t=tn;tn=[];for(let e of _o)e(t)});function I(t){return _o.add(t),io||(io=new MutationObserver(e=>{tn.push(...e),Xu()}),io.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["inert","src","aria-busy","data-testid","aria-label","data-state","hidden"]})),t([]),()=>{_o.delete(t),!_o.size&&(io?.disconnect(),io=void 0,tn=[])}}var _u=t=>t instanceof Element&&(t.hasAttribute("data-bloom")||!!t.closest("[data-bloom]")),J=t=>!t.length||t.some(e=>!_u(e.target)),td=t=>`"${t.replaceAll("\\","\\\\").replaceAll('"','\\"').replaceAll(`
`,"\\A ")}"`;function se(t,e){if(e==null){t.removeAttribute("data-bloom-text"),t.style.removeProperty("--bloom-text-size"),t.style.removeProperty("--bloom-text");return}t.style.setProperty("--bloom-text",td(e)),t.getAttribute("data-bloom-text")!==e&&t.setAttribute("data-bloom-text",e)}function b(t){return t}var ed=new T("Storage");function on(t){try{return localStorage.getItem(t)??void 0}catch{return}}function nn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch(o){ed.warn("localStorage write failed",o)}}function Ra(t,e){addEventListener("storage",o=>{o.key===t&&e(o.newValue)})}var Ar="BloomSettings",od=100,jt={plugins:{}},rn=new Set,wr=new Set,Me;function Ha(t){let e=t;for(let o=0;typeof e=="string"&&o<2;o++)e=Vo(e);return!P(e)||!P(e.plugins)||!Object.keys(e.plugins).length?null:e}function Da(){let t=Ha(on(Ar));t&&(jt.plugins=t.plugins)}var Na=(t,e)=>`${t}
${e}`;function xr(){Me=void 0,wr.clear(),nn(Ar,jt)}function nd(t){let e=Ha(t);if(!e)return;let o=[];for(let n of new Set([...Object.keys(jt.plugins),...Object.keys(e.plugins)])){let r=jt.plugins[n]??={},i=P(e.plugins[n])?e.plugins[n]:{};for(let a of new Set([...Object.keys(r),...Object.keys(i)]))wr.has(Na(n,a))||JSON.stringify(r[a])===JSON.stringify(i[a])||(i[a]===void 0?delete r[a]:r[a]=i[a],o.push([n,a]))}for(let[n,r]of o)for(let i of rn)i(n,r)}function Sr(){Me&&(clearTimeout(Me),xr())}function Ua(t){let e=Object.keys(jt.plugins).filter(o=>!t.has(o));if(!e.length)return e;for(let o of e)delete jt.plugins[o];return clearTimeout(Me),xr(),e}var it=(t,e)=>jt.plugins[t]?.[e];function ht(t,e,o){let n=jt.plugins[t]??={};o===void 0?delete n[e]:n[e]=o,wr.add(Na(t,e)),clearTimeout(Me),Me=setTimeout(xr,od);for(let r of rn)r(t,e)}function Ce(t){return rn.add(t),()=>void rn.delete(t)}function qr(t){return t.type==="component"?void 0:t.default}function A(t){let e={def:t,pluginName:"",store:new Proxy({},{get:(o,n)=>it(e.pluginName,n)??(t[n]&&qr(t[n])),set:(o,n,r)=>(ht(e.pluginName,n,r),!0)}),reset(){for(let o of Object.keys(t))t[o].type!=="custom"&&it(e.pluginName,o)!==void 0&&ht(e.pluginName,o)}};return e}var Fa=t=>{let e=()=>{let o=it("Settings",t);return Array.isArray(o)?o.filter(n=>typeof n=="string"):[]};return{has:o=>e().includes(o),list:e,toggle(o){let n=e();ht("Settings",t,n.includes(o)?n.filter(r=>r!==o):[o,...n])}}},an=Fa("pinnedPlugins"),sn=Fa("starredPlugins");addEventListener("pagehide",Sr);Ra(Ar,nd);var lo=new T("PluginManager"),X=new Map,zt=new Set,cn=new Set,Er=new Set,ao=new Map,rd=2880*60*1e3;function Ka(t){for(let e of t)e.settings&&(e.settings.pluginName=e.name),X.set(e.name,e)}var Ya=()=>{let t=it("Settings","knownPlugins");return P(t)?t:null};function Ga(){let t=Ua(new Set(X.keys()));t.length&&lo.info(`Dropped settings of removed plugins: ${t.join(", ")}`);let e=Ya(),o=Date.now(),n={...e},r=[...X.values()].filter(i=>!i.hidden&&!i.required&&!(i.name in n));for(let i of r)n[i.name]=e?o:0;for(let i of Object.keys(n))X.has(i)||delete n[i];JSON.stringify(n)!==JSON.stringify(e)&&ht("Settings","knownPlugins",n)}var ja=t=>{let e=Ya()?.[t];return!!e&&Date.now()-e<rd},za=t=>ao.get(t);function Qa(){for(let t of Er)t()}function Tr(t,e){let o=ao.get(t);(e?o?.join(`
`)===e.join(`
`):!o)||(e?ao.set(t,e):ao.delete(t),Qa())}var Lt=t=>!!t.required||(it(t.name,"enabled")??!!t.enabledByDefault),Mr=t=>zt.has(t),so=t=>`plugin-${t.name}`;function Wa(t){if(!t.styles)return;let e=typeof t.styles=="function"?t.styles():t.styles;e?Zo(so(t),e):no(so(t))}function Va(t){if(!zt.has(t.name))try{Wa(t),t.start?.(),zt.add(t.name)}catch(e){no(so(t)),lo.error(`Failed to start ${t.name}`,e)}}function un(t){zt.delete(t.name),no(so(t));try{t.stop?.()}catch(e){lo.error(`Failed to stop ${t.name}`,e)}}var Cr=t=>t.startAt??"HostReady";function Ja(t){if(Lt(t)){cn.has(Cr(t))&&Va(t);return}un(t)}function dn(t){cn.add(t);for(let e of X.values())Cr(e)===t&&Ja(e);lo.info(`${t}: ${[...zt].join(", ")}`)}function Za(t){un(t)}function $a(t){Lt(t)&&cn.has(Cr(t))&&Va(t)}function Xa(t,e){ht(t.name,"enabled",e),Sr()}function id(){for(let t of X.values())t.required||Lt(t)||(zt.has(t.name)?un(t):no(so(t)))}var ln;function _a(){ln?.(),ln=I(()=>id())}function ts(){ln?.(),ln=void 0;for(let t of X.values())un(t);zt.clear(),cn.clear(),ao.clear()}function es(t){return Er.add(t),()=>void Er.delete(t)}Ce((t,e)=>{let o=X.get(t);if(o){if(e==="enabled"){typeof it(t,"enabled")=="boolean"&&Ja(o),Qa();return}if(zt.has(t))try{Wa(o),o.onSettingsChange?.(e)}catch(n){lo.error(`Settings change failed for ${t}`,n)}}});var os=`/*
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
`;var sd=new T("Events");function ke(){let t=new Map;return{on(e,o){let n=t.get(e);return n||t.set(e,n=new Set),n.add(o),()=>void n.delete(o)},emit(e,o){for(let n of t.get(e)??[])try{n(o)}catch(r){sd.error(`Listener for ${String(e)} failed`,r)}}}}function ns(t,e){let o=t instanceof Element?[t,...t.querySelectorAll("*")]:[...t.querySelectorAll("*")];for(let n of o){let r=n.shadowRoot;r&&(e(r),ns(r,e))}}function Qt(t,e=document){let o=[...e.querySelectorAll(t)];return ns(e,n=>o.push(...n.querySelectorAll(t))),o}var It=(t,e=document)=>Qt(t,e).find(rt)??null;var c={rail:"[data-app-navigation-rail]",sidebarScroll:"[data-app-action-sidebar-scroll]",sidebars:"[data-app-action-sidebar-scroll], [data-app-navigation-rail]",menuButton:'button[aria-haspopup="menu"]',oldSidebar:"[data-app-action-sidebar-scroll]",oldRail:"[data-app-navigation-rail]",oldProfile:'button[aria-label="Open profile menu" i]',threadRow:"[data-app-action-sidebar-thread-row]",threadSelected:"[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected='true']",threadTitle:"[data-app-action-sidebar-thread-title]",projectRow:"[data-app-action-sidebar-project-row]",projectLabel:"[data-app-action-sidebar-project-label]",destination:"[data-sidebar-destination]",conversationLink:"[data-app-action-sidebar-thread-row]",timelineScroll:"[data-app-action-timeline-scroll]",conversationTarget:"[data-chatgpt-conversation-selection-target]",newTurn:"[data-turn-key]",oldTurn:"[data-turn-key]",turn:"[data-turn-key]",messageUnit:"[data-chatgpt-search-message-ids]",oldMessage:"[data-message-id]",authorRole:"[data-message-author-role]",userBubble:'[class~="group/user-message"]',assistantReply:"[data-response-annotation-target]",assistantSentTime:"[data-assistant-message-sent-time]",oldThread:"[data-app-action-timeline-scroll]",turnActions:'.turn-action-controls, [class*="turn-action-controls"]',readAloud:'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="\u6717\u8BFB"], [aria-label^="\u6717\u8BFB"], [aria-label="\u505C\u6B62\u6717\u8BFB"], [data-testid*="read-aloud" i])',generatedImage:'[class~="group/generated-image-preview"], img[alt="Generated image"]',markdown:".markdown, .prose",searchUnit:"[data-chatgpt-search-unit-key]",assistantMarkdown:"[data-markdown-text-style='assistant-message']",activityHeader:'[class*="group/activity-header"]',recovery:".text-chatgpt-recovery, [class*='recovery']",turnBusy:'[role="status"][aria-busy="true"], .result-streaming',composer:"[data-chatgpt-composer], [data-composer-input]",composerInput:'[data-composer-input] [contenteditable="true"].ProseMirror, [contenteditable="true"].ProseMirror',composerConversation:"[data-above-composer-conversation-id]",oldComposerForm:"[data-chatgpt-composer]",sendButton:'button[aria-label="Send" i], button[aria-label="Send prompt" i], button[aria-label="Send message" i]',stopButton:'button[aria-label="Stop" i], button[aria-label^="Stop " i], button[aria-label="\u505C\u6B62" i], button[aria-label^="\u505C\u6B62"]',composerFooter:"[data-chatgpt-composer]",modelTrigger:'button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i], [data-chatgpt-composer] button[aria-haspopup="menu"]',modelItem:'[role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitem"]',effortSlider:'[role="menu"] [data-reasoning-slider]',homeHeading:'main h1:not([aria-hidden="true"]), [role="main"] h1:not([aria-hidden="true"]), [data-testid="home-heading"], [data-homepage-takeover] h1, .heading-xl, [class~="heading-xl"]',headerMore:'button[aria-label="More" i], button[aria-label="\u66F4\u591A"], button[aria-label="Chat actions" i], button[aria-label="\u804A\u5929\u64CD\u4F5C"], button[aria-label="\u5BF9\u8BDD\u64CD\u4F5C"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',headerTitle:"[data-thread-title], [data-thread-title-trigger]",profile:'button[aria-label="Open profile menu" i]',rightPanel:"aside[data-app-shell-focus-area='right-panel']",summaryPanel:"[data-summary-panel-variant]"};var rs=/[​-‍﻿]/g,st=()=>It(c.composerInput),co=t=>t instanceof HTMLElement&&t.matches(c.composerInput),lt=(t=st())=>t?.closest("form")??t?.closest(c.composer)??It(c.composer);function Z(t=st()){if(!t)return"";if(t instanceof HTMLTextAreaElement)return t.value.replace(rs,"").trim();let e=t.cloneNode(!0);for(let n of e.querySelectorAll('[contenteditable="false"], button'))n.remove();let o=[...e.querySelectorAll("p")].map(n=>n.textContent??"").join(`
`);return(o.trim()?o:e.textContent??"").replace(rs,"").trim()}var ld=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;function is(t,e){let o=e?"insertText":"deleteContentBackward";t.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:o,data:e||null})),t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:o,data:e||null}))}function Bt(t,e=st()){if(!e)return!1;if(e.focus(),e instanceof HTMLTextAreaElement)return ld?.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0})),e.setSelectionRange(t.length,t.length),!0;let o=getSelection();return o?.selectAllChildren(e),typeof document.execCommand=="function"?t?document.execCommand("insertText",!1,t):document.execCommand("delete"):is(e,t),Z(e)!==t.trim()&&is(e,t),o?.selectAllChildren(e),o?.collapseToEnd(),!0}function as(t,e){let o=t;for(;o&&o!==e;){if(o instanceof HTMLElement&&o.parentElement===e)return o;o=o.parentNode}return null}function ss(t,e,o){let n=document.createRange();return n.selectNodeContents(t),o?n.setEnd(e.startContainer,e.startOffset):n.setStart(e.endContainer,e.endOffset),n.toString().includes(`
`)?!0:!!n.cloneContents().querySelector("br")}function ls(t){if(t instanceof HTMLTextAreaElement){let{selectionStart:p,selectionEnd:q,value:f}=t;return{first:!f.slice(0,p).includes(`
`),last:!f.slice(q).includes(`
`)}}let e=getSelection();if(!e?.rangeCount||!t.contains(e.anchorNode))return{first:!0,last:!0};let o=e.getRangeAt(0),n=[...t.children].filter(p=>p instanceof HTMLElement),r=as(o.startContainer,t),i=as(o.endContainer,t),a=!r||r===n[0],d=!i||i===n[n.length-1],l=o.getBoundingClientRect(),u=(r??t).getBoundingClientRect(),m=Number.parseFloat(getComputedStyle(r??t).lineHeight)||24;return l.height?{first:a&&l.top-u.top<m,last:d&&u.bottom-l.bottom<m}:{first:a&&!ss(r??t,o,!0),last:d&&!ss(i??t,o,!1)}}var cs=t=>{let e=lt();return(e&&It(t,e))??It(t)},kr=()=>cs(c.stopButton),cd=()=>{let t=cs(c.sendButton);return t&&!t.matches(c.stopButton)?t:null};function us(){let t=cd();if(t){t.disabled||t.click();return}st()?.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,bubbles:!0,cancelable:!0}))}var ds=()=>rt(kr());var mn=new T("AppProtocol"),uo=ke();function ud(t){let e=t;if(typeof e=="string")try{e=JSON.parse(e)}catch{return null}if(Array.isArray(e)||!e||typeof e!="object")return null;let o=e,n=o.notification&&typeof o.notification=="object"?o.notification:o;if(typeof n.method!="string")return null;let r=n.params&&typeof n.params=="object"?n.params:void 0;return{method:n.method,params:r}}function mo(t){if(Array.isArray(t)){for(let o of t)mo(o);return}let e=ud(t);e&&uo.emit("note",e)}var Ir=new WeakMap,Lr=new WeakMap;function dd(t,e){let o=Ir.get(t);if(o)return o;let n=r=>{mo(r.data),typeof t=="function"?t.call(e,r):t.handleEvent(r)};return Ir.set(t,n),n}function md(){let t=MessagePort.prototype,e=t.addEventListener,o=t.removeEventListener;t.addEventListener=function(r,i,a){return r!=="message"?e.call(this,r,i,a):e.call(this,r,dd(i,this),a)},t.removeEventListener=function(r,i,a){return r!=="message"?o.call(this,r,i,a):o.call(this,r,Ir.get(i)??i,a)};let n=Object.getOwnPropertyDescriptor(t,"onmessage");n?.set&&Object.defineProperty(t,"onmessage",{configurable:!0,enumerable:n.enumerable,get(){return Lr.has(this)?Lr.get(this):n.get?.call(this)},set(r){Lr.set(this,r),n.set.call(this,function(a){mo(a.data),r?.call(this,a)})}})}function pd(){let t=window.electronBridge,e=t?.subscribeToWorkerMessages;if(!(!t||typeof e!="function"))try{t.subscribeToWorkerMessages=(o,n)=>e.call(t,o,r=>{mo(r),n(r)})}catch(o){mn.warn("electronBridge.subscribeToWorkerMessages is not writable",o)}}function fd(){addEventListener("message",t=>mo(t.data));try{md()}catch(t){mn.warn("MessagePort wrap failed",t)}try{pd()}catch(t){mn.warn("electronBridge wrap failed",t)}mn.info("Listening for app-server notifications")}fd();var gd=new T("AppRoute"),hd=500,fn=new Set,gn=null,pn;function w(){return Qt(c.threadRow).find(e=>{let o=e.getAttribute("data-app-action-sidebar-thread-selected"),n=e.getAttribute("data-app-action-sidebar-thread-active"),r=e.getAttribute("aria-current");return o==="true"||n==="true"||r==="page"||r==="true"})?.getAttribute("data-app-action-sidebar-thread-id")??null}var Le=()=>!w(),ps=()=>!1,le=()=>!1;function ms(){let t=w();if(t===gn)return;let{href:e}=location,o={prevHref:e,href:e,prevId:gn,id:t};gn=t;for(let n of fn)try{n(o)}catch(r){gd.error("Route listener failed",r)}}function bd(){let t=new MutationObserver(ms);(()=>{document.body&&t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-app-action-sidebar-thread-selected","data-app-action-sidebar-thread-id"]})})();let o=setInterval(ms,hd);return()=>{t.disconnect(),clearInterval(o)}}function wt(t){return fn.add(t),pn||(gn=w(),pn=bd()),()=>{fn.delete(t),!fn.size&&(pn?.(),pn=void 0)}}var yd=250,vd=400,$=ke(),ce=!1,Ie=null,me=!1,ue="done",de=!1,fs=!1,ct=()=>({generating:ce,conversationId:w()}),Ad=t=>{if(!t)return!0;let e=w();return e?e===t||e.endsWith(t)||t.endsWith(e.replace(/^local:/,"")):!0};function wd(t){return t==="interrupted"||t==="aborted"||t==="cancelled"?"stopped":t==="failed"||t==="error"?"error":"done"}function xd(){return de||ds()}function Sd(t){Ie=null,ce=!1,de=!1,$.emit("fall",{conversationId:w(),outcome:t}),me=!1,ue="done"}function qd(){let t=xd();t&&!ce&&(ce=!0,me=!1,ue="done",$.emit("rise",{conversationId:w()})),t||!ce?Ie=null:Ie==null?Ie=Date.now():Date.now()-Ie>=vd&&Sd(me?"stopped":ue)}function po(){qd(),$.emit("tick",ct())}function Ed({prevId:t,id:e}){t!==e&&(ce&&(de=!1,Ie=null,ce=!1,me=!1,ue="done",$.emit("fall",{conversationId:t,outcome:"left"})),$.emit("context",{prevId:t,id:e,migrated:!t&&!!e}),po())}function Td(t){if(Ad(t.params?.threadId)){if(t.method==="turn/started"){de=!0,po();return}if(t.method==="turn/interrupt"){de=!1,ue="stopped",me=!0,po();return}t.method==="turn/completed"&&(de=!1,ue=wd(t.params?.turn?.status),ue==="stopped"&&(me=!0),po())}}function Md(t){t.target instanceof Element&&t.target.closest(c.stopButton)&&(me=!0,de=!1)}function gs(){fs||(fs=!0,uo.on("note",Td),wt(Ed),document.addEventListener("click",Md,!0),en(po,yd))}var Cd="__reactContainer$",hs="__reactFiber$";function Pr(){return document.readyState!=="loading"?Promise.resolve():new Promise(t=>document.addEventListener("DOMContentLoaded",()=>t(),{once:!0}))}var Br=(t,e)=>Object.keys(t.wrappedJSObject??t).some(o=>o.startsWith(e)),Wt=t=>!Br(document,Cd)||Br(t,hs);function Vt(){return document.body?Promise.resolve():new Promise(t=>{let e=new MutationObserver(()=>{document.body&&(e.disconnect(),t())});e.observe(document,{childList:!0,subtree:!0})})}async function Or(){await Vt();let t=Date.now()+8e3;for(;!Br(document.body,hs)&&Date.now()<t;)await new Promise(e=>setTimeout(e,100))}var bs={BetterNavigator:1793589484e3,BetterQuotes:1793365944e3,ChatStateFavicons:1790623094e3,Cleaner:1793267811e3,CompleteToast:1793354069e3,ComposerOpacity:1793344667e3,Continue:1790939902e3,CustomSidebarIdentity:1790658669e3,GreetingCustomizer:1793586308e3,InputHistory:1793365944e3,MessageTimestamps:1793589756e3,NoDictation:1793335268e3,NoShareLink:1790658669e3,NoSidebarIdentity:1790616549e3,NoSidebarNewChat:1795877146e3,PromptQueue:1793365944e3,RecentTopics:1793365944e3,ResponseNotification:1793354069e3,Settings:1795876174e3,SidebarIdentityOpacity:1790682605e3,StarChats:1795875297e3,StreamerMode:1793344667e3,TemporaryChat:1792014624e3,UserQuotes:1793345744e3,WiderChat:179333264e4};var M=t=>`<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,kd="M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z",Ld={bloom:`<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${kd}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,close:M('<path d="M18 6 6 18M6 6l12 12"/>'),gear:M('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),star:M('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),pin:M('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),info:M('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),search:M('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),trash:M('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),edit:M('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),send:M('<path d="M12 19V5M5 12l7-7 7 7"/>'),copy:M('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),chevron:M('<path d="m6 9 6 6 6-6"/>'),play:M('<path d="M7 4v16l13-8z"/>'),plus:M('<path d="M12 5v14M5 12h14"/>'),check:M('<path d="m5 12 5 5 9-10"/>'),alert:M('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),bubble:M('<path d="M4 5h16v11H9l-5 4z"/>'),layout:M('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),eye:M('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),eyeOff:M('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),clock:M('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),list:M('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),bell:M('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),history:M('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),broom:M('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),width:M('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),user:M('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),share:M('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),mic:M('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),queue:M('<path d="M4 6h16M4 12h16M4 18h10"/>'),favicon:M('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),spark:M('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),quote:M('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),folder:M('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),ghost:M('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')},N=t=>Oa(Ld[t]);function Rr(t){if(typeof t.showPopover=="function"){t.setAttribute("popover","manual");try{t.showPopover()}catch{t.matches(":popover-open")||t.removeAttribute("popover")}}}function xt(t,e=document.body){e.append(t),Rr(t)}var G="data-bloom-tip",St="data-bloom-tip-side",Id=6,Bd=4,Pt=8,Pd=200,ut,Dr=null,Hr=null,hn;function Od(t){let e=Number(getComputedStyle(t).zoom);return Number.isFinite(e)&&e>0?e:1}function Rd(t,e){if(!ut)return;let o=t.getBoundingClientRect(),{width:n,height:r}=ut.getBoundingClientRect(),i=e?Bd:Id,a=o.left+o.width/2,d=o.top+o.height/2,l=o.left-i-n,u=o.right+i,m=o.top-i-r,p=o.bottom+i,q=E=>et(E,Pt,innerWidth-n-Pt),f=E=>et(E,Pt,innerHeight-r-Pt),h,y;if(e==="right"||e==="left"){let E=e==="right",R=u+n<=innerWidth-Pt,k=l>=Pt;E&&R||!E&&!k&&R?h=u:k?h=l:h=q(E?u:l),y=f(d-r/2)}else if(e==="bottom"||e==="top"){let E=e==="bottom",R=p+r<=innerHeight-Pt,k=m>=Pt;E&&R||!E&&!k&&R?y=p:k?y=m:y=f(E?p:m),h=q(a-n/2)}else y=p+r<=innerHeight-Pt?p:m,h=q(a-n/2);let C=Od(ut);ut.style.left=`${h/C}px`,ut.style.top=`${y/C}px`}function Hd(t){Dr=t,ut??=s("div",{class:"bloom-root bloom-tooltip",attrs:{role:"tooltip","data-bloom":"tooltip"}}),ut.textContent=t.getAttribute(G);let e=t.getAttribute(St);e?ut.setAttribute("data-side",e):ut.removeAttribute("data-side"),xt(ut),Rd(t,e)}function Be(t){if(t===Dr&&ut?.isConnected||t===Hr||(Hr=t,clearTimeout(hn),hn=void 0,Dr=null,ut?.remove(),!t))return;let e=t.hasAttribute(St)?Pd:0,o=()=>{hn=void 0,Hr===t&&Hd(t)};e?hn=setTimeout(o,e):o()}var ys=t=>t instanceof Element?t.closest(`[${G}]`):null;function vs(){let t=new AbortController,e={passive:!0,signal:t.signal};return document.addEventListener("pointerover",o=>Be(ys(o.target)),e),document.addEventListener("pointerout",o=>o.relatedTarget||Be(null),e),document.addEventListener("focusin",o=>o.target instanceof Element&&o.target.matches(":focus-visible")&&Be(ys(o.target)),e),document.addEventListener("focusout",()=>Be(null),e),document.addEventListener("pointerdown",()=>Be(null),e),()=>{t.abort(),Be(null)}}function Jt(t,e,o,n=!1){let r=s("button",{class:"bloom-switch",attrs:{type:"button",role:"switch","aria-checked":String(t),"aria-label":o,"data-bloom":"control",...n?{"aria-disabled":"true"}:{}}});return n||r.addEventListener("click",i=>{i.stopPropagation();let a=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(a)),e(a)===!1&&r.setAttribute("aria-checked",String(!a))}),r}function F(t,e,o){return s("button",{class:$o("bloom-button",o&&`bloom-button-${o}`),text:t,attrs:{type:"button","data-bloom":"control"},on:{click:e}})}function W(t,e,o,n){let r=s("button",{class:"bloom-icon-button",attrs:{type:"button","aria-label":e,"data-bloom":"control",[G]:e},on:{click:o}},N(t));return n!=null&&r.setAttribute("aria-pressed",String(n)),r}function bn(t,e,o,n,r,i){let a=s("input",{attrs:{type:"range",min:String(e),max:String(o),step:String(n)}});a.value=String(t);let d=s("output",{text:`${a.value}${r}`});return a.addEventListener("input",()=>{d.textContent=`${a.value}${r}`,i(Number(a.value))}),s("div",{class:"bloom-slider"},a,d)}function Nr(t,e,o){let n=s("select",{class:"bloom-select"},...e.map(r=>s("option",{text:r.label,attrs:{value:r.value}})));return n.value=t,n.addEventListener("change",()=>o(n.value)),n}function fo(t,e,o="",n="text"){let r=s("input",{class:"bloom-input",attrs:{type:n,placeholder:o}});return r.value=t,r.addEventListener("change",()=>e(r.value)),r}var yn=["showSidebarEntry","showSidebarEntryOnHover","showAccountMenuEntry"],As=1,Pe={showSidebarEntry:!0,showSidebarEntryOnHover:!1,showAccountMenuEntry:!1},Ur=t=>Object.hasOwn(Pe,t),Fr=t=>it("Settings",t)??Pe[t],ws=(t,e)=>!Ur(t)||e!==!1||yn.some(o=>o!==t&&Fr(o));function xs(){if(it("Settings","entryRevision")!==As){for(let t of yn)ht("Settings",t);ht("Settings","entryRevision",As)}}var Dd=new T("Themes"),Nd=/^https:\/\/\S+\.css(?:[?#]|$)/i,Ud=/\/\*\*[^]*?@name[ \t]+([^\n*]+)/,j=A({themes:{type:"custom",default:[]},quickCss:{type:"custom",default:""},quickCssEnabled:{type:"custom",default:!0}});async function Ss(t){let e=new TextDecoder().decode(await Jo(t));if(!e.trim())throw new Error("Theme file is empty.");return e}var vn=(t,e)=>{j.store.themes=j.store.themes.map(o=>o.id===t?{...o,...e}:o)},qs=t=>{j.store.themes=j.store.themes.filter(e=>e.id!==t)};async function Es(t){if(!Nd.test(t))throw new Error("Enter an https URL that ends in .css.");if(j.store.themes.some(n=>n.url===t))throw new Error("This theme is already added.");let e=await Ss(t),o=e.match(Ud)?.[1]?.trim()||decodeURIComponent(new URL(t).pathname.split("/").pop()??t).replace(/\.css$/i,"").replaceAll(/[-_]/g," ");j.store.themes=[...j.store.themes,{id:hr("theme"),name:o,url:t,css:e,enabled:!0}]}function Ts(t,e,o){if(!e.trim())throw new Error("Name is required.");if(!o.trim())throw new Error("CSS is required.");t?vn(t,{name:e.trim(),css:o}):j.store.themes=[...j.store.themes,{id:hr("theme"),name:e.trim(),css:o,enabled:!0}]}async function Fd(){await Promise.all(j.store.themes.filter(t=>t.url&&t.enabled).map(async({id:t,url:e,name:o})=>{try{let n=await Ss(e??"");j.store.themes.find(r=>r.id===t)?.css!==n&&vn(t,{css:n})}catch(n){Dd.warn(`Failed to refresh theme "${o}"`,n)}}))}var Ms=b({name:"Themes",description:"Applies Bloom++ themes and Quick CSS.",authors:["Bloom contributors"],tags:[],icon:"spark",required:!0,hidden:!0,startAt:"Init",settings:j,styles:()=>[...j.store.themes.filter(t=>t.enabled).map(t=>t.css),j.store.quickCssEnabled?j.store.quickCss:""].join(`
`),start(){Fd()}});var z=H("bloom-settings-"),Kd=3e3,Cs=(t,e)=>{let o=s("textarea",{class:`bloom-input ${z("css")}`,attrs:{spellcheck:"false",placeholder:"Paste your CSS here...","aria-label":e}});return o.value=t,o},Kr=(t,e)=>s("div",{class:z("section-header")},s("div",{class:z("field-label"),text:t}),s("div",{class:z("field-desc"),text:e}));function ks(){let{quickCss:t,quickCssEnabled:e}=j.store,o=Cs(t,"Quick CSS");return o.disabled=!e,o.addEventListener("input",()=>{j.store.quickCss=o.value}),s("div",{class:z("section")},s("div",{class:z("field","field-inline")},Kr("Quick CSS","Your own CSS, applied on every page as you type."),Jt(e,n=>{j.store.quickCssEnabled=n,o.disabled=!n},"Enable Quick CSS")),o)}function Ls(){let t=s("div",{class:z("section")}),e=null,o=()=>s("div",{class:z("section-error"),attrs:{role:"alert"}});function n(){let l=s("input",{class:"bloom-input",attrs:{type:"url",placeholder:"https://raw.githubusercontent.com/...","aria-label":"Theme URL"}}),u=o(),m=F("Add",async()=>{m.disabled=!0,u.textContent="";try{await Es(l.value.trim()),d()}catch(p){u.textContent=p instanceof Error?p.message:String(p),m.disabled=!1}});return s("div",{class:z("section-block")},Kr("Online themes","Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),s("div",{class:z("section-row")},l,m),u)}function r(){let l=e==="new"?null:e,u=s("input",{class:"bloom-input",attrs:{placeholder:"My theme","aria-label":"Theme name"}});u.value=l?.name??"";let m=Cs(l?.css??"","Theme CSS"),p=o();return s("div",{class:z("section-block")},u,m,p,s("div",{class:z("section-row")},F("Save",()=>{try{Ts(l?.id??null,u.value,m.value),e=null,d()}catch(q){p.textContent=q instanceof Error?q.message:String(q)}}),F("Cancel",()=>{e=null,d()})))}function i(){return s("div",{class:z("section-block")},s("div",{class:z("field","field-inline")},Kr("Local themes","CSS stored only on this device."),!e&&F("New local theme",()=>{e="new",d()})),e&&r())}function a(l){let u,m=W("trash","Remove",()=>{if(u){clearTimeout(u),qs(l.id),d();return}m.setAttribute("aria-pressed","true"),m.setAttribute(G,"Click again to remove"),u=setTimeout(()=>{u=void 0,m.removeAttribute("aria-pressed"),m.setAttribute(G,"Remove")},Kd)});return s("div",{class:z("theme")},s("div",{class:z("theme-text")},s("div",{class:`${z("card-name")} bloom-truncate`,text:l.name}),s("div",{class:`${z("field-desc")} bloom-truncate`,text:l.url??"Local"})),l.url?W("copy","Copy URL",()=>void Wo(l.url??"")):W("edit","Edit",()=>{e=l,d()}),m,Jt(l.enabled,p=>vn(l.id,{enabled:p}),`Enable ${l.name}`))}function d(){let{themes:l}=j.store;t.replaceChildren(n(),i(),l.length?s("div",{class:z("themes")},...l.map(a)):s("div",{class:z("empty"),text:"No themes yet."}))}return d(),t}var Yd=new T("SettingsPanel"),g=H("bloom-settings-"),Gd=10080*60*1e3,jd=3e3,Is="Toggle features. Some need a reload. Click the sliders icon to configure.",zd="Paused: can't find its place on this page.",Qd=[{id:"favorites",label:"Favorites"},{id:"recent",label:"Recent"},{id:"all",label:"All"},{id:"chat",label:"Chat"},{id:"ui",label:"UI"},{id:"privacy",label:"Privacy"},{id:"other",label:"Other"}],Wd=[{id:"plugins",label:"Plugins"},{id:"themes",label:"Themes"},{id:"css",label:"Quick CSS"}],Vd=[{label:"All",value:"all"},{label:"Enabled",value:"enabled"},{label:"Disabled",value:"disabled"}],Jd={favorites:"No favorites yet. Star a plugin to see it here.",recent:"No plugins updated in the last 7 days."},Ps=new Set(["chat","ui","privacy"]),Q=null,go="plugins",fe="all",Yr="all",An="",Gr=[],Os=()=>[...X.values()].filter(t=>!t.hidden),Zd=t=>!!t.updatedAt&&Date.now()-t.updatedAt<Gd;function $d(t){switch(fe){case"favorites":return sn.has(t.name);case"recent":return Zd(t);case"all":return!0;case"other":return!t.tags.some(e=>Ps.has(e));case"chat":case"ui":case"privacy":return t.tags.includes(fe)}}function Xd(t){switch(Yr){case"all":return!0;case"enabled":return Lt(t);case"disabled":return!Lt(t)}}function _d(t){let e=An.trim().toLowerCase();return!e||[t.name,t.description,...t.tags].some(o=>o.toLowerCase().includes(e))}function tm(t){let e=an.list(),o=n=>e.includes(n.name)?e.indexOf(n.name):e.length;return fe==="recent"?t.toSorted((n,r)=>(r.updatedAt??0)-(n.updatedAt??0)):t.toSorted((n,r)=>o(n)-o(r)||n.name.localeCompare(r.name))}var Rs=t=>t.settings?.def??{},Qr=t=>Object.values(Rs(t)).some(e=>e.type!=="custom");function em(t,e,o){let n=it(t.name,e)??qr(o),r=i=>{if(t.name==="Settings"&&!ws(e,i))return!1;ht(t.name,e,i)};switch(o.type){case"boolean":return Jt(n,r,o.description??e);case"slider":return bn(n,o.min,o.max,o.step??1,o.unit??"",r);case"select":return Nr(n,o.options,r);case"string":return fo(n,r,o.placeholder);case"number":return fo(String(n),i=>r(Number(i)),"","number");case"component":{let i=s("div",{class:g("component")});return Gr.push(o.render(i)),i}case"custom":return null}}var om=t=>t.replaceAll(/([A-Z])/g," $1").replace(/^./,e=>e.toUpperCase());function Wr(t){if(!Q)return;let e=Object.entries(Rs(t)).filter(([,i])=>i.type!=="custom").map(([i,a])=>{let d=em(t,i,a),l=a.type==="boolean",u=a.type!=="component"&&s("div",{class:g("field-label"),text:om(i)}),m=a.description&&s("div",{class:g("field-desc"),text:a.description});return s("div",{class:g("field",l?"field-inline":"field-stacked")},(u||m)&&s("div",{class:g("field-text")},u,m),d)}),o,n=F("Reset",()=>{if(!o){n.textContent="Click again to reset",o=setTimeout(()=>{o=void 0,n.textContent="Reset"},jd);return}clearTimeout(o),t.settings?.reset(),Oe(),Wr(t)},"danger"),r=s("div",{class:g("popup-backdrop"),on:{click:i=>i.target===i.currentTarget&&Oe()}},s("div",{class:g("popup"),attrs:{role:"dialog","aria-label":`${t.name} settings`}},s("div",{class:g("popup-header")},s("div",{class:g("card-icon")},N(t.icon)),s("div",{class:g("popup-title")},s("div",{class:g("card-name"),text:t.name}),s("div",{class:g("popup-authors"),text:t.authors.join(", ")})),W("close","Close",Oe)),s("p",{class:g("popup-desc"),text:t.description}),s("div",{class:g("fields")},...e),s("div",{class:g("popup-footer")},n)));Q.querySelector(`.${g("modal")}`)?.append(r)}function Oe(){for(let t of Gr)t();Gr=[],Q?.querySelector(`.${g("popup-backdrop")}`)?.remove()}function Bs(t){let e=Lt(t),o=sn.has(t.name),n=an.has(t.name),r=!!t.required,i=za(t.name);return s("div",{class:[g("card",e?"card-on":"card-off"),r?g("card-required"):""].filter(Boolean).join(" ")},s("div",{class:g("card-top")},s("div",{class:g("card-icon")},N(t.icon)),s("div",{class:g("card-actions")},W("star",o?"Unstar":"Star",()=>{sn.toggle(t.name),pe()},o),r?null:W("pin",n?"Unpin":"Pin to top",()=>{an.toggle(t.name),pe()},n),r?s("span",{class:g("required-mark"),attrs:{"aria-label":"Required",[G]:"This plugin is required for Bloom++ to work"}},N("alert")):null,Qr(t)&&W("gear","Settings",()=>Wr(t)),Jt(e,a=>Xa(t,a),r?`${t.name} is required`:`Enable ${t.name}`,r))),s("div",{class:g("card-name")},t.name,ja(t.name)&&s("span",{class:g("new-badge"),text:"New"})),s("div",{class:g("card-desc"),text:t.description,title:t.description}),i&&s("div",{class:g("card-issue"),attrs:{[G]:`Missing: ${i.join(", ")}`}},N("alert"),s("span",{text:zd})),s("div",{class:g("card-footer"),text:t.authors.join(", ")}))}function Hs(){let t=Os().some(o=>!o.tags.some(n=>Ps.has(n)));Q?.querySelector(`.${g("tabs")}`)?.replaceChildren(...Qd.filter(o=>o.id!=="other"||t).map(o=>s("button",{class:g("tab"),text:o.label,attrs:{type:"button",role:"tab","aria-selected":String(o.id===fe)},on:{click:()=>{fe=o.id,Hs(),pe()}}})))}function pe(){if(!Q)return;let t=Os().filter($d),e=Q.querySelector(`.${g("search")} input`);e&&(e.placeholder=`Search ${xa(t.length,"plugin")}...`);let o=tm(t.filter(u=>_d(u)&&Xd(u))),n=fe==="all",r=n?o.filter(u=>!u.required):o,i=n?o.filter(u=>u.required):[],a=[...r.map(Bs),...i.length?[s("div",{class:g("required-break"),attrs:{role:"separator"}}),...i.map(Bs)]:[]],d=An.trim()?"No plugins match your search.":Jd[fe]??"No plugins available.";Q.querySelector(`.${g("grid")}`)?.replaceChildren(...a.length?a:[s("div",{class:g("empty"),text:d})])}function nm(t){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),Q?.querySelector(`.${g("popup-backdrop")}`)?Oe():Zt())}var Ds,jr;function zr(){let t=Q?.querySelector(`.${g("body")}`);if(!Q||!t)return;for(let o of Q.querySelectorAll(`.${g("nav-item")}`))o.setAttribute("aria-selected",String(o.getAttribute("data-section")===go));if(Oe(),go==="themes"){t.replaceChildren(Ls());return}if(go==="css"){t.replaceChildren(ks());return}let e=s("input",{class:"bloom-input",attrs:{type:"search","aria-label":"Search plugins"}});e.value=An,e.addEventListener("input",()=>{An=e.value,pe()}),t.replaceChildren(s("div",{class:g("tabs"),attrs:{role:"tablist"}}),s("div",{class:g("toolbar")},s("label",{class:g("search")},N("search"),e),Nr(Yr,Vd,o=>{Yr=o,pe()})),s("div",{class:g("grid")})),Hs(),pe(),e.focus()}function Re(t,e){t&&(go=t),Q?(zr(),Rr(Q)):rm();let o=e&&X.get(e);o&&Wr(o)}function rm(){Q=s("div",{class:`bloom-root ${g("backdrop")}`,attrs:{"data-bloom":"settings"},on:{click:t=>t.target===t.currentTarget&&Zt()}},s("div",{class:g("modal"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Bloom++ settings"}},s("div",{class:g("header")},s("div",{class:g("logo")},N("bloom")),s("h2",{class:g("title"),text:"Bloom++"}),s("span",{class:g("hint"),attrs:{"aria-label":Is,tabindex:"0",[G]:Is}},N("info")),s("div",{class:g("nav"),attrs:{role:"tablist"}},...Wd.map(t=>s("button",{class:g("nav-item"),text:t.label,attrs:{type:"button",role:"tab","data-section":t.id},on:{click:()=>{go=t.id,zr()}}}))),s("span",{class:g("version"),text:"v2.0.126"}),W("close","Close",Zt)),s("div",{class:g("body")}))),Q.addEventListener("keydown",t=>t.stopPropagation()),jr=new AbortController,document.addEventListener("keydown",nm,{capture:!0,signal:jr.signal}),xt(Q),zr(),Ds=es(pe),Yd.debug("Opened")}function Zt(){Oe(),jr?.abort(),Ds?.(),Q?.remove(),Q=null}var He=()=>Q?Zt():Re(),Ns=()=>!!Q;var Us=new T("AppLandmarks"),im={Settings:[c.rail],WiderChat:[":root"],StreamerMode:[c.sidebarScroll,c.rail],ComposerOpacity:[c.composer,c.composerInput],ResponseNotification:[c.composerInput],InputHistory:[c.composerInput],Continue:[c.composerInput],StarChats:[c.turn],BetterNavigator:[c.timelineScroll,c.turn],BetterQuotes:[c.turn],MessageTimestamps:[c.turn],RecentTopics:[c.sidebarScroll]};function Fs(){let t=Le();for(let[e,o]of Object.entries(im)){let n=X.get(e);if(!n||n.required||!Lt(n)){Tr(e,null);continue}let r=o.some(i=>It(i));if(Tr(e,r||t&&o.includes(c.turn)?null:o),!r){if(!Mr(n.name))continue;Za(n),Us.warn(`${e} paused; missing ${o.join(", ")}`);continue}Mr(n.name)||($a(n),Us.info(`${e} resumed`))}}function Ks(){return Fs(),I(()=>Fs())}var Hy=new T("Route"),am=/\/c\/(?!local-)([\w-]+)/;var sm=()=>location.pathname.match(am)?.[1]??null;var Dy=location.href,Ny=sm();var lm=/^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i,cm=/\S+@\S+\.\S+/,um=3;var dm=t=>!!t.closest(".sr-only");function mm(t){return[...t.querySelectorAll("*")].filter(e=>!e.children.length&&!e.closest("[data-bloom]")&&!!v(e.textContent??"")&&!(e instanceof SVGElement))}var pm=t=>{if(/rounded-full/.test(t.getAttribute("class")??""))return!0;if(!t.clientWidth)return!1;let{borderRadius:e}=getComputedStyle(t);return e.includes("%")||Number.parseFloat(e)>=t.clientWidth/2};function wn(t,e,o){for(let n of t.querySelectorAll(`[${e}]`))n!==o&&n.removeAttribute(e);o&&!o.hasAttribute(e)&&o.setAttribute(e,"")}function fm(t,e){if(v(t.textContent??"").length>um)return null;let o=t.closest("button");for(let n=t;n&&n!==e&&n!==o;n=n.parentElement)if(pm(n))return n;return null}function xn(t,e){t.hasAttribute(`data-bloom-${e}`)||t.setAttribute(`data-bloom-${e}`,"");let o=t.querySelector("img:not([data-bloom] img)"),n=mm(t),r=o?null:n.map(m=>fm(m,t)).find(m=>m!=null),i=o?.closest("[class*=rounded-full]"),a=(i&&i!==t&&t.contains(i)?i:o??r)??t.querySelector("[class*=rounded-full]:not([data-bloom] *)");wn(t,`data-bloom-${e}-avatar`,a);let d=n.filter(m=>!a?.contains(m)&&!dm(m)),l=d.find(m=>lm.test(v(m.textContent??""))),u=d.find(m=>cm.test(m.textContent??""));wn(t,`data-bloom-${e}-plan`,l),wn(t,`data-bloom-${e}-email`,u),wn(t,`data-bloom-${e}-name`,d.find(m=>m!==l&&m!==u))}var Ys=()=>Qt(c.rail).filter(rt);function Gs(t){return It(c.profile,t)??[...t.querySelectorAll(c.menuButton)].findLast(rt)??null}function gm(t,e){return[...t.children].find(n=>n instanceof HTMLElement&&n!==e&&n.contains(e))??e}function js(){return Ys().flatMap(t=>{let e=Gs(t);if(!e)return[{kind:"rail",anchor:t,insert:n=>t.append(n)}];let o=gm(t,e);return[{kind:"rail",anchor:o,insert:n=>{if(o.parentElement===t){(n.parentElement!==t||n.nextElementSibling!==o)&&o.before(n);return}n.parentElement!==t&&t.append(n)}}]})}var Vr=()=>Ys().map(Gs).filter(t=>t!=null);function hm(t){let e=t.getAttribute("aria-expanded")==="true"&&t.getAttribute("aria-controls"),o=e?document.getElementById(e):null;return o?.matches('[role="menu"]')?o:null}function Sn(){return Vr().map(hm).find(t=>t!=null)??Qt('[role="menu"]').find(t=>!t.closest("[data-bloom]")&&/log ?out|sign out|退出/i.test(t.textContent??""))??null}var Jr=t=>Qt(c.threadRow).filter(e=>e.getAttribute("data-app-action-sidebar-thread-id")===t);function ho(t){let e=Jr(t)[0]??Qt(c.threadRow).find(n=>{let r=n.getAttribute("data-app-action-sidebar-thread-id")??"";return r.endsWith(t)||t.endsWith(r.replace(/^local:/,""))});return(e?.getAttribute("data-app-action-sidebar-thread-title")??v(e?.textContent??""))||null}function zs(t){return null}var Zr=0,qn;function bm(t){if(!J(t))return;for(let o of Vr())xn(o,"profile");let e=Sn();e&&xn(e,"menu")}function qt(){Zr++;let t=!0;return Vt().then(()=>{t&&Zr&&!qn&&(qn=I(bm))}),()=>{t&&(t=!1,!--Zr&&(qn?.(),qn=void 0))}}var Qs=`/*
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
`;var ot=H("bloom-entry-"),bo="data-bloom-host-tip",vm=4,Xr="--bloom-entry-x",_r=1,Ws=4,Vs=8,Am=150,dt=A({showSidebarEntry:{type:"boolean",description:"Always show the Bloom++ button above the account row in the sidebar.",default:Pe.showSidebarEntry},showSidebarEntryOnHover:{type:"boolean",description:"Show the Bloom++ button while the pointer is over the account row in the sidebar.",default:Pe.showSidebarEntryOnHover},showAccountMenuEntry:{type:"boolean",description:"Show Bloom++ at the top of the account menu.",default:Pe.showAccountMenuEntry},resetEntryPosition:{type:"component",description:"Drag the hover button sideways to move it. Reset puts it back on the right.",render:t=>(t.append(F("Reset position",()=>{dt.store.entryPosition=_r})),()=>t.replaceChildren())},showBloomMenu:{type:"boolean",description:"Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",default:!0},menuPlugins:{type:"component",description:"Plugins listed in that menu.",render:t=>(t.append(...$s().map(e=>s("div",{class:ot("menu-pick")},N(e.icon),s("span",{class:"bloom-truncate",text:e.name}),Jt(Xs(e),o=>{dt.store.menuPicks={...dt.store.menuPicks,[e.name]:o}},`List ${e.name} in the menu`)))),()=>t.replaceChildren())},entryPosition:{type:"custom",default:_r},menuPicks:{type:"custom",default:{}}}),ge=new Map,$t=null,yo,$s=()=>[...X.values()].filter(t=>!t.hidden).toSorted((t,e)=>t.name.localeCompare(e.name)),Xs=t=>dt.store.menuPicks[t.name]??Qr(t),Js=!1,$r=[];function wm(t,e,o){let n=t.currentTarget,r=e.clientWidth-n.offsetWidth;if(t.button!==0||r<=0||!e.classList.contains(ot("hover")))return;let i=dt.store.entryPosition,a=i,d=!1,l=new AbortController;n.setPointerCapture(t.pointerId),n.addEventListener("pointermove",m=>{!d&&Math.abs(m.clientX-t.clientX)<vm||(d=!0,o(),a=et(i+(m.clientX-t.clientX)/r,0,_r),e.style.setProperty(Xr,String(a)))},{signal:l.signal});let u=()=>{l.abort(),d&&(dt.store.entryPosition=a,e.style.removeProperty(Xr))};n.addEventListener("pointerup",u,{signal:l.signal}),n.addEventListener("lostpointercapture",u,{signal:l.signal})}function xm(t){let e=!1,o=s("button",{class:ot("button"),attrs:{type:"button","aria-label":"Bloom++ settings",...t==="rail"?{[G]:"Bloom++",[St]:"right"}:{}},on:{click:r=>{r.preventDefault(),r.stopPropagation(),e||He(),e=!1},pointerdown:r=>{e=!1,t!=="rail"&&wm(r,n,()=>{e=!0})}}},N("bloom"),t!=="rail"&&s("span",{class:ot("label"),text:"Bloom++"})),n=s("div",{class:`bloom-root ${ot("wrap")} ${ot(t)}`,attrs:{"data-bloom":"entry"}},o);return n}function vo(){clearTimeout(yo),$t?.remove(),$t=null}function _s(){clearTimeout(yo),yo=setTimeout(vo,Am)}var tl=t=>t.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0}));function Sm(t,e){if(clearTimeout(yo),$t?.isConnected||!dt.store.showBloomMenu)return;let o=(l,u,m)=>s("div",{class:ot("flyout-item"),attrs:{role:"menuitem"},on:{pointerdown:p=>{p.button===0&&(p.preventDefault(),p.stopPropagation(),vo(),tl(e),m())}}},N(u),s("span",{class:"bloom-truncate",text:l})),n=$s().filter(Xs);$t=s("div",{class:`bloom-root ${ot("flyout")}`,attrs:{"data-bloom":"menu-flyout",role:"menu","aria-label":"Bloom++"},on:{pointerenter:()=>clearTimeout(yo),pointerleave:_s}},o("Plugins","bloom",()=>Re("plugins")),o("Themes","spark",()=>Re("themes")),o("Quick CSS","edit",()=>Re("css")),n.length>0&&s("div",{class:ot("flyout-break"),attrs:{role:"separator"}}),...n.map(l=>o(l.name,l.icon,()=>Re("plugins",l.name)))),xt($t);let r=e.getBoundingClientRect(),{width:i,height:a}=$t.getBoundingClientRect(),d=r.right+Ws;$t.style.left=`${d+i>innerWidth?r.left-i-Ws:d}px`,$t.style.top=`${et(t.getBoundingClientRect().top,Vs,innerHeight-a-Vs)}px`}function qm(t){let e=s("div",{class:`bloom-root ${ot("menu-item")}`,attrs:{role:"menuitem",tabindex:"-1","data-bloom":"menu-entry"},on:{click:n=>{n.preventDefault(),n.stopPropagation(),vo(),tl(t),He()},pointerenter:()=>Sm(e,t),pointerleave:_s}},N("bloom"),s("span",{text:"Bloom++"}),dt.store.showBloomMenu&&s("span",{class:ot("menu-chevron")},N("chevron"))),o=t.querySelector('[role="menuitem"]');o?.parentElement?o.before(e):t.prepend(e)}function Em(t){let e=t.getAttribute("aria-label")??"";return/设置/.test(e)?"\u8BBE\u7F6E":"Settings"}function Tm(){let t=new Set;for(let e of document.querySelectorAll(`${c.rail} ${c.menuButton}, ${c.oldRail} ${c.menuButton}`)){let o=e.getAttribute("aria-label")??"";!(e.hasAttribute("data-bloom-profile")||/open profile menu/i.test(o)||/设置/.test(o))||(e.innerText??"").trim()||(e.setAttribute(G,Em(e)),e.setAttribute(St,"right"),e.setAttribute(bo,"profile"),t.add(e))}for(let e of document.querySelectorAll(`[${bo}="profile"]`))t.has(e)||(e.removeAttribute(G),e.removeAttribute(St),e.removeAttribute(bo))}function Mm(){for(let t of document.querySelectorAll(`[${bo}]`))t.removeAttribute(G),t.removeAttribute(St),t.removeAttribute(bo)}function Zs(){vo();for(let t of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]'))t.remove();ge.clear(),Mm()}function Cm(){for(let t of document.querySelectorAll('[data-bloom="menu-entry"]'))t.remove()}function el(){Tm();let{showSidebarEntry:t,showSidebarEntryOnHover:e,showAccountMenuEntry:o}=dt.store,n=t||e?js():[],r=new Set(n.map(a=>a.anchor));for(let[a,d]of ge)a.isConnected&&r.has(a)||(d.remove(),ge.delete(a));for(let a of document.querySelectorAll('[data-bloom="entry"]'))[...ge.values()].includes(a)||a.remove();for(let a of n){let d=ge.get(a.anchor);if(d?.isConnected||!Wt(a.anchor))continue;let l=d??xm(a.kind);ge.set(a.anchor,l),a.insert(l)}for(let a of ge.values())a.classList.toggle(ot("hover"),!t);if(!o){Cm();return}let i=Sn();i&&!i.querySelector('[data-bloom="menu-entry"]')&&qm(i),i||vo()}function km(t){yn.some(Fr)||(dt.store[Ur(t??"")?t:"showSidebarEntry"]=!0),el()}var ol=b({name:"Settings",description:"Bloom++ settings panel and its entries in the account menu and sidebar.",authors:["Bloom contributors"],tags:[],icon:"bloom",required:!0,startAt:"HostReady",settings:dt,styles:()=>`${Qs}[data-app-navigation-rail] [data-bloom=entry]{position:absolute;inset:auto;left:50%;bottom:100%;transform:translateX(-50%);width:max-content;margin:0;padding-block:0.25rem;pointer-events:none;z-index:5;display:flex;justify-content:center}[data-app-navigation-rail]>[data-bloom=entry]{bottom:2.75rem}[data-app-navigation-rail] [data-bloom=entry] .bloom-entry-button{pointer-events:auto}[data-app-navigation-rail]>[data-bloom=entry].bloom-entry-hover:not(:hover, :has(~ :hover)){display:none;transition:display 0s 0.2s allow-discrete}.${ot("hover")}{${Xr}:${dt.store.entryPosition}}`,start(){xs(),Zs(),$r=[I(el),vs(),qt()],!Js&&typeof GM_registerMenuCommand=="function"&&(GM_registerMenuCommand("Bloom++ settings",He),Js=!0)},stop(){for(let t of $r)t();$r=[],Zs(),Zt()},onSettingsChange:km});var Lm=["data-turn","data-message-author-role"],Im=/:(user|assistant)$/,ti=`${c.messageUnit}, ${c.oldMessage}`,Tn=t=>t==="user"||t==="assistant",al=()=>!!document.querySelector(c.timelineScroll),sl=()=>!!At(c.timelineScroll),ei=()=>w()??"",Mn=()=>al()?At(c.timelineScroll):document;function Ao(){if(al())return At(c.timelineScroll);let t=document.querySelector(c.turn);for(let e=t?.parentElement;e;e=e.parentElement){let{overflowY:o}=getComputedStyle(e);if((o==="auto"||o==="scroll")&&e.scrollHeight>e.clientHeight)return e}return document.scrollingElement}var Et=t=>{let e=t.getAttribute("data-chatgpt-search-unit-key")?.match(Im)?.[1];return Tn(e)?e:t.matches(c.userBubble)?"user":t.matches(c.assistantReply)||t.matches(c.assistantMarkdown)?"assistant":null},ll=t=>{let e=[...t.querySelectorAll(c.searchUnit)].filter(n=>Et(n)&&!n.parentElement?.closest(c.searchUnit));return e.length?e:[...t.querySelectorAll(`${c.userBubble}, ${c.assistantReply}`)].filter(n=>Et(n)&&!n.parentElement?.closest(`${c.userBubble}, ${c.assistantReply}`))},nl=t=>(t.getAttribute("data-chatgpt-search-message-ids")??t.getAttribute("data-message-id")??t.getAttribute("data-response-annotation-target"))?.split(/\s+/).filter(Boolean)??[];function he(t){let e=nl(t);if(e.length)return e;let o=[...new Set([...t.querySelectorAll(ti)].flatMap(nl))];if(o.length)return o;let n=t.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/,"");return n&&Et(t)==="user"?[n]:[]}function wo(t=Mn()){if(!t)return[];let e=ll(t);return e.length?e:[...t.querySelectorAll(ti)].filter(o=>!o.parentElement?.closest(ti))}function Bm(t,e){for(let o=t.length-1;o>=0;o--){let n=e.find(r=>r.id===t[o]);if(n)return n.role}return null}function Pm(t){for(let e of Lm){let o=t.getAttribute(e)??t.querySelector(`[${e}]`)?.getAttribute(e);if(Tn(o))return o}return t.querySelector(c.markdown)||t.querySelector(c.generatedImage)?"assistant":null}var Om=t=>!t.parentElement?.closest(c.turn);function Xt(){let t=Ot(w())?.chain??[];return[...Mn()?.querySelectorAll(c.turn)??[]].filter(Om).flatMap(o=>{let n=ll(o),r=n.length?n.map(i=>({el:i,known:Et(i)})):[{el:o,known:null}];if(n.length&&!r.some(i=>i.known==="assistant")){let i=u=>!n.some(m=>m.contains(u))&&v(u.textContent??""),a=[...o.querySelectorAll(c.assistantMarkdown)].find(u=>i(u)&&!En.test(v(u.textContent??""))),d=[...o.querySelectorAll(c.activityHeader)].findLast(i),l=a??d;l&&r.push({el:l,known:"assistant"})}return r}).map(({el:o,known:n},r)=>{let i=n?he(o):wo(o).flatMap(he),a=n??Pm(o)??Bm(i,t)??(r%2?"assistant":"user"),d=o.closest(c.turn)??o,l=!o.closest(c.searchUnit)&&!!d.querySelector(c.turnBusy),u=a==="assistant"&&(o.matches(c.turnBusy)||!!o.querySelector(c.turnBusy)||l);return{el:o,role:a,messageIds:i,streaming:u}})}var Rm="[data-bloom], .sr-only",cl=/^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i,En=/^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i,rl=new WeakMap;function De(t){let o=(t.el.closest(c.turn)??t.el).textContent?.length??0,n=rl.get(t.el);if(n?.length===o)return n.summary;let r=Hm(t);return rl.set(t.el,{length:o,summary:r}),r}function il(t){let e=new Set,o=[];for(let n of t.querySelectorAll(c.assistantMarkdown)){if(n.closest(c.searchUnit))continue;let r=v(n.textContent??"");!r||En.test(r)||cl.test(r)||e.has(r)||(e.add(r),o.push(r))}return o}function Hm(t){let e=t.el.querySelectorAll(c.generatedImage).length;if(t.role==="assistant"&&e)return e>1?`Image \xD7${e}`:"Image";let o=t.el.closest(c.turn);if(t.role==="assistant"&&o&&t.el.matches(c.assistantMarkdown)&&!t.el.closest(c.searchUnit)){let l=il(o);if(l.length)return l.join(" \xB7 ")}let n=t.el.querySelector(t.role==="assistant"?`${c.markdown}, ${c.assistantMarkdown}`:".whitespace-pre-wrap")??t.el,i=[...n.querySelectorAll(Rm)].map(l=>v(l.textContent??"")).filter(Boolean).reduce((l,u)=>l.replace(u,`
`),n.innerText||n.textContent||""),a=i.split(`
`).map(v).filter(l=>l&&!cl.test(l)&&!En.test(l));if(a.length)return a.join(" ");if(t.role==="assistant"&&o){let l=il(o);if(l.length)return l.join(" \xB7 ")}let d=i.split(`
`).map(v).filter(l=>En.test(l));return d.length?d.at(-1)??"":t.role==="user"&&t.el.querySelector("img, a[download], [data-testid*=file]")?"File":""}function Cn(t){return t.text?v(t.text):t.imageCount?t.imageCount>1?`Image \xD7${t.imageCount}`:"Image":t.hasFiles?"File":""}var oi=t=>t.matches(c.timelineScroll)&&getComputedStyle(t).flexDirection==="column-reverse";var ci=new T("AppNetwork"),Tt=ke(),kn=new Map,ul=new Map,Ne=new Map,dl=new Map,ii=new Map,be=new Map,ml=new Map,vl=new Set,xo=new Set,Dm=800,ui=6e3,Nm=200,Um=3,Fm=/\d{1,2}:\d{2}/,pl=new WeakMap,fl;var Km=t=>t==="user"||t==="assistant";function So(t){let e=t.replace(/^local:/,"");return[...new Set([t,e,`local:${e}`])]}function Al(t){let e=So(t);for(let n of e){let r=kn.get(n);if(r)return r}let o={id:e[0]??t,title:null,chain:[],times:new Map};for(let n of e)kn.set(n,o);return o}function Ln(t){return So(t)[0]??t}function In(t){if(!t)return!1;let e=Ln(t);if(!vl.has(e))return!1;let o=be.get(e);if(o==null||Date.now()-o<ui)return!1;if(xo.has(e))return!0;let n=Ne.get(e);return n==null||Date.now()-n<Dm?!1:(xo.add(e),!0)}function Ym(){fl||(fl=en(()=>{let t=w();if(!t)return;let e=Ln(t);xo.has(e)&&Date.now()-(be.get(e)??0)>=ui||Sl(t)},Nm))}function Gm(t){let e=ml.get(t);return e||(e=new Set,ml.set(t,e)),e}function jm(t,e){let o=Ln(t.id);vl.add(o),be.has(o)||be.set(o,Date.now());let{length:n}=t.chain;n>(dl.get(o)??0)&&(dl.set(o,n),Ne.set(o,Date.now()),xo.delete(o)),e>(ii.get(o)??0)&&(ii.set(o,e),xo.has(o)||Ne.set(o,Date.now())),Ne.has(o)||Ne.set(o,Date.now())}function Ot(t){if(!t)return null;Ym(),Sl(t);let e=So(t);return e.map(o=>kn.get(o)).find(o=>o&&(o.chain.length||o.title))??kn.get(e[0]??t)??null}function ai(t,e,o,n=null){return{id:t,role:e,createTime:n,text:v(o),hasFiles:!1,imageCount:0}}function si(t,e){let o=t.chain.find(r=>r.id===e.id);if(o){e.text&&(o.text=e.text),e.createTime!=null&&(o.createTime=e.createTime);return}if(t.chain.find(r=>r.role===e.role&&r.text&&r.text===e.text)){!t.times.has(e.id)&&e.createTime!=null&&t.times.set(e.id,e.createTime);return}t.chain.push(e)}function wl(t){let e=t.chain.map(o=>`${o.id}	${o.role}	${o.text}`).join(`
`);ul.get(t.id)!==e&&(ul.set(t.id,e),Tt.emit("conversation",t))}function gl(t){if(typeof t=="function")try{return v(String(t()??""))}catch(e){return ci.warn("Turn label failed",e),""}return typeof t=="string"?v(t):""}function hl(t){if(typeof t!="function")return"";try{let e=t();return typeof e=="string"?v(e):P(e)&&typeof e.response=="string"?v(e.response):""}catch(e){return ci.warn("Turn preview failed",e),""}}function xl(t){let e=Object.keys(t).find(o=>o.startsWith("__reactFiber$")||o.startsWith("__reactInternalInstance$"));return e?t[e]??null:null}function bl(t){if(!t)return null;let e=pl.get(t);if(e)return e;for(let o of t.querySelectorAll("span"))if(!(o.childElementCount||!Fm.test(o.textContent??"")))for(let n=xl(o),r=0;n&&r<Um;n=n.return,r++){let i=P(n.memoizedProps)?n.memoizedProps.sentAtMs:null;if(typeof i=="number")return pl.set(t,i),i}return null}function zm(t,e){for(let o of e.querySelectorAll(c.turn)){let n=o.getAttribute("data-turn-key")?.replace(/^.*turn:/,"");if(!n)continue;let r=bl(o.querySelector(c.userBubble)),i=bl([...o.querySelectorAll(c.assistantSentTime)].at(-1));r&&t.times.set(`turn:${n}`,r),i&&t.times.set(`${n}:assistant`,i);for(let a of o.querySelectorAll(c.searchUnit)){let d=Et(a)==="user"?r:i;if(d)for(let l of he(a))t.times.set(l,d)}if(i)for(let a of o.querySelectorAll(c.assistantReply))t.times.set(a.getAttribute("data-response-annotation-target"),i)}}function li(t,e,o,n){if(!t||e>24)return;let r=(P(t.memoizedProps)?t.memoizedProps:null)??(P(t.pendingProps)?t.pendingProps:null);if(r){if(Array.isArray(r.items)&&P(r.items[0])&&typeof r.items[0].turnKey=="string"){let i=r.items.filter(P);i.length>o.length&&(o.length=0,o.push(...i))}if(Array.isArray(r.entries)&&P(r.entries[0])&&typeof(r.entries[0].historyEntityKey??r.entries[0].turnId)=="string"){let i=r.entries.filter(P);i.length>n.length&&(n.length=0,n.push(...i))}}li(t.child??null,e+1,o,n),li(t.sibling??null,e,o,n)}function Qm(t,e){let o=typeof e.turnId=="string"?e.turnId:"",n=typeof e.turnKey=="string"?e.turnKey:"";return t.find(r=>{let i=typeof r.turnKey=="string"?r.turnKey:"";return!!i&&(o===i||n.endsWith(i)||n.includes(i))})??null}function yl(t,e){return So(t).some(o=>So(e).includes(o))}function di(t){let e=t.replace(/^history-content:/,"").replace(/^turn:/,"").replace(/:assistant$/,"");return e?[...new Set([t,e,`turn:${e}`,`${e}:assistant`,`local:${e}`])]:[]}function Wm(t){let e=new Set;for(let o of t.querySelectorAll("[data-turn-key], [data-response-annotation-target], [data-chatgpt-search-message-ids]"))for(let n of[o.getAttribute("data-turn-key"),o.getAttribute("data-response-annotation-target"),...(o.getAttribute("data-chatgpt-search-message-ids")??"").split(/\s+/)])if(n)for(let r of di(n))e.add(r);return e}function Vm(t){let e=new Set;for(let o of t.chain)for(let n of di(o.id))e.add(n);return e}function Jm(t){return t.getAttribute("data-response-annotation-conversation")??t.querySelector("[data-response-annotation-conversation]")?.getAttribute("data-response-annotation-conversation")??null}function Zm(){return[...document.querySelectorAll(`${c.conversationTarget}, ${c.timelineScroll}`)].filter(rt)}var ni=(t,e)=>e.length>t.length?e:t;function Sl(t){let e=Zm();if(!e.length)return;let o,n=[],r=[];for(let y of e){let C=Jm(y);if(C&&!yl(t,C))continue;let E=[],R=[];try{li(xl(y),0,E,R)}catch(Te){ci.warn("Fiber walk failed",Te);continue}let k=ni(E,R),ft=typeof k[0]?.conversationId=="string"?k[0].conversationId:"";if(ft&&!yl(t,ft))continue;let gr=ni(n,r);k.length>gr.length&&(o=y,n=E,r=R)}if(!o)return;let i=ni(n,r);if(!i.length)return;let a=typeof i[0]?.conversationId=="string"?i[0].conversationId:"",d=Al(t);d.title=ho(t)??ho(a||t)??d.title,zm(d,o);let l=Ln(t);be.has(l)||be.set(l,Date.now());let u=i.filter(y=>gl(y.getLabel)||hl(y.getPreview)).length,m=In(t);!m&&u>(ii.get(l)??0)&&Ne.delete(l);let p=Wm(o),q=Vm(d),f=Gm(l),h=Date.now()-(be.get(l)??0)<ui;for(let y of i){let C="";typeof y.turnId=="string"?C=y.turnId:typeof y.turnKey=="string"&&(C=y.turnKey.replace(/^.*turn:/,""));let E=typeof y.historyEntityKey=="string"?y.historyEntityKey:C?`turn:${C}`:"",R=Qm(n,y),k=gl(R?.getLabel??y.getLabel),ft=hl(R?.getPreview??y.getPreview);C&&!k&&!ft&&f.add(C);let gr=[E,C].some(Hu=>di(Hu).some(wa=>q.has(wa)||p.has(wa)));if(m&&!gr&&!(h&&C&&f.has(C)))continue;let Te=typeof y.timestampSeparatorAtMs=="number"?y.timestampSeparatorAtMs:null;E&&k&&(si(d,ai(E,"user",k,Te)),Te&&d.times.set(E,Te)),C&&ft&&si(d,ai(`${C}:assistant`,"assistant",ft,Te)),C&&(k||ft)&&f.delete(C)}jm(d,u),wl(d)}function $m(t){if(Km(t.role))return t.role;let e=typeof t.type=="string"?t.type:typeof t.itemType=="string"?t.itemType:"";return/user/i.test(e)?"user":/agent|assistant/i.test(e)?"assistant":null}function Xm(t){return typeof t.text=="string"?t.text:typeof t.content=="string"?t.content:P(t.content)&&typeof t.content.text=="string"?t.content.text:""}function ri(t,e){if(!t||!P(e))return;let o=typeof e.id=="string"?e.id:typeof e.itemId=="string"?e.itemId:"",n=$m(e),r=Xm(e);if(!o||!n)return;let i=Al(t);si(i,ai(o,n,r)),wl(i)}function _m(t){let e=t.params?.thread,o=t.params?.threadId??(P(e)&&typeof e.id=="string"?e.id:void 0);t.params?.item&&ri(o,t.params.item);for(let n of t.params?.items??[])ri(o,n);if(P(e)&&Array.isArray(e.items))for(let n of e.items)ri(o,n)}uo.on("note",_m);var tp=80,ep=420;function mi(t,e,o){return(t.x-o.x)*(e.y-o.y)-(e.x-o.x)*(t.y-o.y)}function op(t,e,o,n){let r=mi(t,e,o),i=mi(t,o,n),a=mi(t,n,e);return!((r<0||i<0||a<0)&&(r>0||i>0||a>0))}function np(t,e){let o=(e.left+e.right)/2-(t.left+t.right)/2,n=(e.top+e.bottom)/2-(t.top+t.bottom)/2;if(Math.abs(o)>=Math.abs(n)){let i=o<0?e.right:e.left;return[{x:i,y:e.top},{x:i,y:e.bottom}]}let r=n<0?e.bottom:e.top;return[{x:e.left,y:r},{x:e.right,y:r}]}function ql(t,e){let o=et(t.x,e.left,e.right),n=et(t.y,e.top,e.bottom);return Math.hypot(t.x-o,t.y-n)}function Bn(t){let e=t.closeDelay??tp,o=t.towardDelay??ep,n=0,r=!1,i=null,a=null,d=()=>{document.removeEventListener("pointermove",f,!0)},l=()=>{n&&window.clearTimeout(n),n=0,d(),i=null,a=null},u=()=>{l(),r&&(r=!1,t.setHeld(!1))},m=()=>{r||(r=!0,t.setHeld(!0))},p=h=>{n&&window.clearTimeout(n),n=window.setTimeout(u,h)},q=h=>{let y=t.panel(),C=t.trigger();if(!y||!i)return!1;let E=y.getBoundingClientRect();if(E.width<=0&&E.height<=0)return!1;let R=C?.getBoundingClientRect(),[k,ft]=R&&(R.width||R.height)?np(R,E):[{x:E.left,y:E.top},{x:E.right,y:E.bottom}];return op(h,i,k,ft)?!0:a!=null&&ql(h,E)<ql(a,E)-.25},f=h=>{let y={x:h.clientX,y:h.clientY};if(t.over(h.target)){l();return}q(y)?p(o):u(),a=y};return{enter(){l()},leave(h){if(t.over(h.relatedTarget)){l();return}i={x:h.clientX,y:h.clientY},a=i,m(),document.addEventListener("pointermove",f,!0),p(e)},dispose(){l(),r=!1}}}var El=`/*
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
`;var L=H("bloom-nav-"),Rn=80,ip=1200,ap=2,Tl=3e4,sp=200,lp=.9,cp=.28,up=24,Ue=8,dp=80,pi=80,Pl=`${c.rightPanel}, ${c.summaryPanel}`,mp={user:"\u2753",assistant:"\u{1F916}"},pp=["wheel","touchmove","pointerdown"],Fn=A({showAssistant:{type:"boolean",description:"List ChatGPT's replies in the navigator too, not only your messages.",default:!0},jumpEffect:{type:"select",description:"Effect on the message you jump to.",options:[{label:"Border",value:"border"},{label:"None",value:"none"}],default:"border"}}),x=null,U=[],mt=-1,ye=-1,Fe=null,ve="",gi=0,hi=[],Mo=null,Pn=null,On=new Set,Rt,qo,Ht,Eo="",bt=[],Co=null,Hn=new Set,Dn=new Map,_t=!1,fp=t=>Fn.store.showAssistant||t.role==="user",gp=t=>t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||t.messageIds[0]||t.role;function hp(t){return{role:t.role,summary:De(t),ids:t.messageIds,turn:t,streaming:t.streaming}}function Ol(t,e){let o=t.entries.at(-1);if(o?.role==="assistant"&&e.role==="assistant"){t.entries[t.entries.length-1]={...e,ids:[...new Set([...o.ids,...e.ids])]};return}t.entries.push(e)}function bp(){let t=[];for(let e of Xt()){let o=hp(e),n=gp(e),r=t.at(-1),i=!e.el.closest("[data-turn-key]");r&&(r.key===n||i&&o.role==="assistant")?Ol(r,o):t.push({key:n,entries:[o]})}return t}function yp(){let t=[];for(let e of Ot(ei()||w())?.chain??[]){let o={role:e.role,summary:Cn(e),ids:[e.id],turn:null,streaming:!1},n=t.at(-1);e.role==="assistant"&&n?Ol(n,o):t.push({key:e.id,entries:[o]})}return t}var Ke=t=>t.entries.flatMap(e=>e.ids);function Nn(t,e){let o=new Set(Ke(t));return Ke(e).some(n=>o.has(n))}var Dt=t=>v(t.entries.find(e=>e.role==="user")?.summary??""),fi=(t,e)=>t.filter(o=>Dt(o)===e).length,bi=t=>({...t,turn:null,streaming:!1});function vp(t,e){let o=new Set(e.flatMap(n=>n.entries.map(r=>r.turn?.el)).filter(n=>n!=null));return t.map(n=>({key:n.key,entries:n.entries.map(r=>{let i=r.turn?.el;if(!i||!i.isConnected||o.has(i))return bi(r);let a=i.closest("[data-turn-key]")?.getAttribute("data-turn-key");return a&&a!==n.key?bi(r):r})}))}function Ml(t,e){let o=e.entries.map((n,r)=>{let i=t.entries[r];if(!i)return n;let a=[...new Set([...n.ids,...i.ids])];return{...n,ids:a,summary:n.summary||i.summary}});for(let n of t.entries.slice(o.length))o.push(bi(n));return{key:t.key,entries:o}}function Rl(){let t=Ao();if(!t)return!1;let e=t.clientHeight-t.scrollHeight;return t.scrollTop-e<=Math.abs(t.scrollTop)}function Ap(t,e){let o=vp(t,e).filter(l=>e.some(u=>u.key===l.key)||!e.some(u=>Nn(u,l)));if(!e.length)return o;if(!o.length)return e;let n=e.findIndex(l=>o.some(u=>u.key===l.key));if(n<0)return Rl()?e.concat(o):o.concat(e);let r=e[n]?.key,i=o.findIndex(l=>l.key===r),a=o.slice(0,i).concat(e.slice(0,n),o.slice(i)),d=a.findIndex(l=>l.key===r);for(let l=n;l<e.length;l++){let u=e[l];if(!u)continue;let m=a.findIndex(p=>p.key===u.key);if(m>=0){let p=a[m];p&&(a[m]=Ml(p,u)),d=m}else{let p=Dt(u),q=p?a.findIndex((h,y)=>y>d&&!Un(h)&&Dt(h)===p):-1,[f]=q>=0?a.splice(q,1):[];a.splice(d+1,0,f?{...Ml(f,u),key:u.key}:u),d++}}return a}function wp(t,e){let o=0,n=0,r=0;for(let i=1-t.length;i<e.length;i++){let a=0,d=0;for(let u=0;u<t.length;u++){let m=e[u+i],p=t[u];!m||!p||(Nn(p,m)?(a+=3,d++):Dt(p)&&Dt(p)===Dt(m)&&a++)}let l=Rl()?i<r:i>r;(a>o||a===o&&d>n||a===o&&d===n&&l)&&(o=a,n=d,r=i)}return{score:o,offset:r}}function xp(t,e){let o=t.entries.map((n,r)=>{let i=e.entries[r];return i?{...n,ids:[...new Set([...n.ids,...i.ids])],summary:n.summary||i.summary}:n});for(let n of e.entries.slice(o.length))o.push({...n,turn:null});return{key:t.key,entries:o}}function vi(t){return t.map(e=>({key:e.key,entries:e.entries.map(o=>({...o}))}))}function Sp(t,e,o=!0){if(!e.length)return t;if(!t.length)return e;let{score:n,offset:r}=wp(t,e),i=vi(t);if(n>0)for(let l=0;l<i.length;l++){let u=e[l+r],m=i[l];if(!u||!m)continue;let p=Dt(m),q=!!p&&p===Dt(u)&&fi(t,p)===1&&fi(e,p)===1;(Nn(m,u)||q)&&(i[l]=xp(m,u))}let a=[],d=[];for(let l=0;l<e.length;l++){let u=e[l];if(!u)continue;let m=Dt(u);!m||fi(i,m)>0||i.some(p=>Nn(p,u))||o&&(n>0&&l<r?a.push(u):d.push(u))}return a.concat(i,d)}var Un=t=>t.entries.some(e=>e.turn?.el.isConnected);function qp(t,e,o){let n=t.findIndex(i=>Ke(i).includes(e));if(n>=0)return n+1;let r=t.find(Un);return o&&r&&Ke(r).includes(o)?0:t.length}function Ep(t){if(Co){let{parent:e,user:o}=Co;for(let n of t.slice(qp(t,e,o))){let r=Ke(n);if(!Un(n)&&!(o&&r.includes(o)))for(let i of r)Hn.add(i)}}return t.filter(e=>Un(e)||!Ke(e).some(o=>Hn.has(o)))}function Hl(){bt=[],Co=null,Hn.clear()}function Cl(t){return t.reduce((e,o)=>e+o.entries.length,0)}function kl(t,e){if(!t||!e.length)return;let o=Dn.get(t);(!o||Cl(e)>=Cl(o))&&Dn.set(t,vi(e))}function Tp(){let t=ei();if(t!==Eo){Eo&&bt.length&&kl(Eo,bt),Eo=t;let n=t?Dn.get(t):void 0;n?.length?(bt=vi(n),Co=null,Hn.clear(),_t=!0):(Hl(),_t=!1)}let e=bp(),o=yp();return!e.length&&!o.length&&!sl()?(bt=[],[]):(_t&&t&&!In(t)&&(_t=!1),bt=Ep(Sp(Ap(bt,e),o,!_t)),t&&bt.length&&kl(t,bt),!_t&&t&&bt.length&&In(t)&&(_t=!0),bt.flatMap(n=>n.entries).filter(fp).filter(n=>n.ids.length||n.summary||n.streaming))}function Mp(t){for(let o of t)o.streaming=!!o.turn?.el.isConnected&&!!o.turn.streaming;if(!ct().generating||t.some(o=>o.streaming))return;let e=t.at(-1);e&&(e.role==="assistant"||!Fn.store.showAssistant?e.streaming=!0:t.push({role:"assistant",summary:"",ids:[],turn:null,streaming:!0}))}function Dl(){let t=Tp();return Mp(t),t}function Nl(t){let e=t.getBoundingClientRect(),o=lt()?.getBoundingClientRect().top,n=Math.min(e.bottom,o&&o>e.top?o:e.bottom);return{top:e.top,bottom:n}}function Ul(t){return((t.matches(".whitespace-pre-wrap, .markdown, .prose, [data-markdown-text-style]")?t:t.querySelector(".whitespace-pre-wrap")??t.querySelector(".markdown, .prose, [data-markdown-text-style]"))??t).getBoundingClientRect().top}function Ll(t){let e=U[t]?.turn?.el;return e?.isConnected?e:null}function Cp(t){if(!U.length)return null;let e=t.scrollHeight-t.clientHeight,o=oi(t),n=Math.min(t.scrollTop,0),r=o?-n:e-t.scrollTop,i=o?e+n:t.scrollTop,a=e<=Ue||r<=Ue,d=e>Ue&&i<=Ue,{top:l,bottom:u}=Nl(t),m=Ll(0),p=m?Ul(m):Number.NaN,q=!!m&&p>=l-Ue&&p<=l+48,f=Ll(U.length-1),h=f?.getBoundingClientRect().bottom??Number.NaN,y=!!f&&h<=u+Ue&&h>=u-dp;return a||y?"bottom":d||q?"top":null}function kp(t){let{top:e,bottom:o}=Nl(t),n=e+Math.max(o-e,0)*cp,r=[],i=-1;if(U.forEach((d,l)=>{let u=d.turn?.el;if(!u?.isConnected){r.push(Number.NaN);return}let m=Ul(u);r.push(m),i<0&&(i=l),m<=n&&(i=l)}),i<0)return Math.max(U.findIndex(d=>d.turn),0);let a=r[mt];return Number.isFinite(a)?i===mt?mt:i>mt?i:a<=n+up?mt:i:i}function Lp(t){let e=Cp(t);return e==="bottom"?U.length-1:e==="top"?0:kp(t)}function Il(t){Fn.store.jumpEffect==="border"&&(t.classList.add(L("flash")),setTimeout(()=>t.classList.remove(L("flash")),ip))}function Kn(t){let e=U[t],o=Ao();if(!e||!o)return;if(!e.turn&&!e.ids.length){ye=t,To(),o.scrollTo({top:oi(o)?0:o.scrollHeight});return}ye=t,Fe=t?null:{chat:w(),first:e.ids[0],until:Date.now()+Tl},To();let n=e.turn?.el;if(n?.isConnected){let u=Math.abs(n.getBoundingClientRect().top-o.getBoundingClientRect().top);n.scrollIntoView({block:"start",behavior:u<o.clientHeight*ap?"smooth":"auto"}),Il(n);return}let r=U.findIndex(u=>u.turn),i=r>=0&&t<r?-1:1,a=++gi,d=Date.now()+Tl,l=()=>{let u=Ao();if(a!==gi||Date.now()>d||!u)return;U=Dl();let m=U.find(q=>q.ids.some(f=>e.ids.includes(f)))?.turn?.el;if(m){m.scrollIntoView({block:"start"}),Il(m),ye=U.findIndex(q=>q.turn?.el===m),To();return}let p=u.scrollTop;u.scrollBy({top:i*u.clientHeight*lp,behavior:"instant"}),u.scrollTop===p?setTimeout(l,sp):requestAnimationFrame(l)};l()}function Ip(t,e){return s("button",{class:L("row"),attrs:{type:"button","data-index":String(e),"data-message-id":t.ids[0]??""},on:{click:()=>Kn(e)}},s("span",{text:mp[t.role]}),s("span",{class:"bloom-truncate",text:vt(t.summary||"\u2026",Rn)}))}function Bp(t){let e=1/0;for(let o of document.querySelectorAll(Pl)){if(!rt(o))continue;let n=o.getBoundingClientRect();n.width<pi||n.height<pi||n.left<t.left+pi||n.left<e&&(e=n.left)}return Number.isFinite(e)?e:null}function Bl(t){if(!x)return;let e=t.getBoundingClientRect(),o=lt()?.getBoundingClientRect().top,r=Math.min(e.bottom,o&&o>e.top?o:e.bottom)-e.top,i=Math.min(e.right,Bp(e)??1/0);x.style.right=`${document.documentElement.clientWidth-i}px`,x.style.top=`${e.top}px`,x.style.height=r>1?`${r}px`:""}function Pp(){let t=Ao();if(U=Dl(),!U.length||!t){Ht?.dispose(),Ht=void 0,x?.remove(),x=null,ve="";return}if(Mo!==t){qo?.abort(),qo=new AbortController,t.addEventListener("scroll",Gt(To),{passive:!0,signal:qo.signal});for(let n of pp)t.addEventListener(n,Kl,{passive:!0,signal:qo.signal});Mo=t,Rt?.disconnect(),Rt=new ResizeObserver(()=>{t.isConnected&&Bl(t)}),Rt.observe(t),Pn=null,On=new Set}let e=lt();if(e&&e!==Pn&&Rt&&(Rt.observe(e),Pn=e),Rt)for(let n of document.querySelectorAll(Pl))On.has(n)||(Rt.observe(n),On.add(n));Dp(),Bl(t);let o=JSON.stringify(U.map(n=>[n.role,n.ids]));o!==ve?(ve=o,ye=-1,Rp(),Fe&&Date.now()<Fe.until&&Fe.chat===w()&&U[0]?.ids[0]!==Fe.first&&Kn(0)):Op(),To()}function To(){if(!x||!Mo)return;mt=ye>=0?ye:Lp(Mo),x.querySelectorAll(`.${L("tick")}`).forEach((e,o)=>e.classList.toggle(L("tick-current"),o===mt)),x.querySelectorAll(`.${L("row")}`).forEach(e=>e.setAttribute("aria-current",String(Number(e.dataset.index)===mt)));let t=x.querySelector(`.${L("toc-head")}`);t&&(t.textContent=`${mt+1} / ${U.length}`)}function Op(){x?.querySelectorAll(`.${L("tick")}`).forEach((t,e)=>{let o=U[e],n=vt(o.summary,Rn);t.title!==n&&(t.title=n),t.classList.toggle(L("tick-streaming"),o.streaming)}),x?.querySelectorAll(`.${L("row")}`).forEach(t=>{let e=t.lastElementChild,o=vt(U[Number(t.dataset.index)].summary||"\u2026",Rn);e&&e.textContent!==o&&(e.textContent=o)})}function Rp(){x?.querySelector(`.${L("rail")}`)?.replaceChildren(...U.map((e,o)=>s("button",{class:$o(L("tick"),L(`tick-${e.role}`),e.streaming&&L("tick-streaming"),o===mt&&L("tick-current")),title:vt(e.summary,Rn),attrs:{type:"button","aria-label":`Jump to message ${o+1}`,"data-message-id":e.ids[0]??""},on:{click:()=>Kn(o)}}))),x?.querySelector(`.${L("toc-list")}`)?.replaceChildren(...U.map(Ip))}var Mt=Gt(Pp);function yi(t){if(t===x)return;let e=t.__bloomNavStop;if(e&&e!==Ai)try{e()}catch{}t.isConnected&&t!==x&&t.remove()}function Fl(){let t=[...document.querySelectorAll('[data-bloom="navigator"]')];if(x&&!x.isConnected&&(x=null),x&&t.includes(x)){for(let e of t)yi(e);return}x=t[0]??null;for(let e of t.slice(1))yi(e)}function Hp(){Ht?.dispose(),Ht=Bn({over:t=>t instanceof Node&&!!x?.contains(t),trigger:()=>x?.querySelector(`.${L("rail")}`),panel:()=>x?.querySelector(`.${L("toc")}`),setHeld:t=>x?.classList.toggle(L("open"),t)})}function Dp(){Fl(),x&&!x.querySelector(`.${L("rail")}`)&&(x.remove(),x=null,ve=""),x||(x=s("div",{class:`bloom-root ${L("root")}`,attrs:{"data-bloom":"navigator"},on:{pointerenter:()=>Ht?.enter(),pointerleave:t=>Ht?.leave(t)}},s("div",{class:L("rail")}),s("div",{class:L("bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:L("toc")},s("div",{class:L("toc-head")}),s("div",{class:L("toc-list")}))),ve=""),Ht||Hp(),x.isConnected||document.body.append(x),x.querySelector(`.${L("tick")}`)||(ve=""),x.__bloomNavStop=Ai}function Kl(){ye=-1,Fe=null,gi++}function Ai(){for(let t of hi)t();hi=[],qo?.abort(),Rt?.disconnect(),Rt=void 0,Mo=null,Pn=null,On=new Set,removeEventListener("keydown",Yl,!0),removeEventListener("resize",Mt),Ht?.dispose(),Ht=void 0,x&&delete x.__bloomNavStop,x?.remove(),x=null,ve="",Hl(),Dn.clear(),Eo="",_t=!1;for(let t of document.querySelectorAll('[data-bloom="navigator"]'))yi(t)}var Np=t=>!!t&&(t.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']")||!!t.closest("[contenteditable='true']"));function Yl(t){if(!x||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||Np(document.activeElement)||At("[data-bloom='settings'], [role='dialog']"))return;let o={ArrowUp:mt-1,ArrowDown:mt+1,Home:0,End:U.length-1}[t.key];if(o==null){Kl();return}o<0||o>=U.length||(t.preventDefault(),t.stopPropagation(),Kn(o))}var Gl=b({name:"BetterNavigator",description:"An outline beside the thread: one tick per message, hover for the list, click to jump.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"list",enabledByDefault:!0,settings:Fn,styles:El,start(){Fl(),hi=[I(t=>J(t)&&Mt()),wt(Mt),Tt.on("conversation",Mt),Tt.on("generate-start",({parentId:t,userId:e})=>{t&&(Co={parent:t,user:e},Mt())}),$.on("rise",Mt),$.on("fall",Mt)],addEventListener("keydown",Yl,!0),addEventListener("resize",Mt,{passive:!0}),Mt()},stop:Ai,onSettingsChange:Mt});var jl=`/*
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
`;var tt=H("bloom-quotes-"),ki="BloomBetterQuotes",Fp=40,Vl=8,Kp=1800,qi=/close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i,zl=/submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i,Ae=A({jumpToPassage:{type:"boolean",description:"Click a quote to jump to the passage, and the badge to jump back.",default:!0},persistAcrossChats:{type:"boolean",description:"Keep the composer quote card when switching chats and coming back.",default:!0}}),wi,xi,Ye,Si=!1,Ei=0,Yn=null,Gn=null,Nt=null;function Li(){return w()??"draft"}function zn(){try{let t=JSON.parse(sessionStorage.getItem(ki)??"[]");return Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&typeof e.id=="string"&&typeof e.text=="string"&&!!e.text):[]}catch{return[]}}function Ii(t){try{sessionStorage.setItem(ki,JSON.stringify(t.slice(-Fp)))}catch{}}function ko(t){return zn().find(e=>e.id===t)?.text??""}function Yp(t,e){let o=zn().filter(n=>n.id!==t);o.push({id:t,text:e}),Ii(o)}function Ti(t=Li()){Ii(zn().filter(e=>e.id!==t)),jn()}function Gp(t){let e=ko("draft");if(!e||ko(t))return;let o=zn().filter(n=>n.id!=="draft");o.push({id:t,text:e}),Ii(o)}function Mi(t){return`${t.getAttribute("aria-label")??""} ${t.getAttribute("title")??""}`}function jp(t){let e=Mi(t);return zl.test(e)&&!/quote|引用/.test(e)?!1:/quote|引用/.test(e)&&qi.test(e)?!0:qi.test(e)&&!zl.test(e)}function Jl(t){let e=t.cloneNode(!0),o=[...e.querySelectorAll("button, [role='button']")],n=new Set(o.map(r=>r.getAttribute("aria-label")).filter(Boolean));for(let r of o)r.remove();for(let r of e.querySelectorAll("*"))!r.children.length&&n.has(v(r.textContent??""))&&r.remove();return v(e.textContent??"")}function zp(t){let e=lt(),o=t.parentElement,n=0;for(;o&&o!==e&&n<5;){if(n++,o.matches(c.composerInput)||o.querySelector(c.composerInput)||o.closest("aside, [role='status'], [role='alert']")||o.querySelector("h1, h2, h3, h4, h5, h6"))return null;let r=Jl(o);if(r.length>=2&&r.length<=240)return o;o=o.parentElement}return null}function Qn(){let t=lt();if(!t)return null;for(let e of t.querySelectorAll("button, [role='button']")){if(e.closest("[data-bloom]")||!jp(e))continue;let o=zp(e),n=o?Jl(o):"";if(o&&n.length>=2)return{row:o,text:n,dismiss:e}}return null}function Qp(t){let e=t.closest(c.searchUnit)??t.closest(c.oldMessage);return e&&(Et(e)??e.getAttribute("data-message-author-role"))==="user"?e:null}function Bi(t){return v(t).slice(0,48)}function Wp(t,e){let o=Bi(t);if(o.length<Vl)return null;let n=null;for(let r of wo()){if(e&&(r===e||e.contains(r)||r.contains(e)))continue;let i=v(r.textContent??"");if(!i.includes(o))continue;let a=o.length/Math.max(i.length,1);(!n||a>n.score)&&(n={el:r,score:a})}return n?.el??null}function Vp(t,e){let o=Bi(e),n=t;for(let r of t.querySelectorAll("p, li, blockquote, pre, h1, h2, h3"))if(!r.closest("[data-bloom]")&&v(r.textContent??"").includes(o)){n=r;break}document.querySelector(`.${tt("hit")}`)?.classList.remove(tt("hit")),n.classList.add(tt("hit")),window.clearTimeout(Ei),Ei=window.setTimeout(()=>n.classList.remove(tt("hit")),Kp)}function Ql(t){let e=t.closest(c.timelineScroll)??document.scrollingElement;if(!(e instanceof HTMLElement)&&e!==document.scrollingElement)return;let o=t.getBoundingClientRect();if(o.height<1||!e)return;let n=e.getBoundingClientRect(),r=lt()?.getBoundingClientRect(),i=r&&r.top>n.top?r.top:n.bottom,a=o.top+o.height/2-(n.top+i)/2;Math.abs(a)<8||e.scrollTo({top:e.scrollTop+a,behavior:"smooth"})}function Pi(){if(!Nt||!Yn?.isConnected)return;let t=Yn.getBoundingClientRect();t.width<1||(Nt.style.top=`${Math.max(8,t.top+8)}px`,Nt.style.left=`${Math.max(8,t.right-Nt.offsetWidth-8)}px`)}function Jp(t,e,o){Yn=t,Gn=e,Nt??=s("button",{class:`bloom-root ${tt("back")}`,attrs:{type:"button","data-bloom":"quote-back","aria-label":"Back to quote"},text:"Back"}),Nt.isConnected||document.body.append(Nt),Vp(t,o),Pi()}function Wl(){Nt?.remove(),Nt=null,Yn=null,Gn=null,document.querySelector(`.${tt("hit")}`)?.classList.remove(tt("hit"))}function Zl(){return document.querySelector('[data-bloom="quote-chip"]')}function jn(){Zl()?.remove()}function Zp(t){let o=lt()?.getBoundingClientRect();!o||o.width<8||(t.style.width=`${Math.max(120,o.width-24)}px`,t.style.left=`${o.left+12}px`,t.style.top=`${Math.max(8,o.top-t.offsetHeight-8)}px`)}function $p(t){let e=Zl();e||(e=s("div",{class:`bloom-root ${tt("chip")}`,attrs:{"data-bloom":"quote-chip"}},s("span",{class:tt("text")}),s("button",{class:tt("x"),attrs:{type:"button","aria-label":"Remove quote"},text:"\xD7"})),document.body.append(e));let o=e.querySelector(`.${tt("text")}`),n=v(t);o&&o.textContent!==n&&(o.textContent=n),e.dataset.text=t,Zp(e)}function Ci(){if(!Si){Si=!0;try{let t=Li(),e=Qn();Ae.store.persistAcrossChats&&e&&ko(t)!==e.text&&Yp(t,e.text);let o=Ae.store.persistAcrossChats?ko(t):"";!o||e&&v(e.text)===v(o)?jn():$p(o),Pi()}finally{Si=!1}}}function Xp(t){let e=t.closest('[data-bloom="quote-chip"]');if(e instanceof HTMLElement&&!t.closest(`.${tt("x")}`)){let i=e.dataset.text??e.querySelector(`.${tt("text")}`)?.textContent??"";return i?{text:i,skip:null,origin:e}:null}let o=t.closest("blockquote");if(o instanceof HTMLElement&&!t.closest("a, button")){let i=Qp(o),a=v(o.textContent??"");if(i&&a)return{text:a,skip:i,origin:o}}let n=lt();if(!n||!n.contains(t)||co(t)||t.closest("button, [role='button']"))return null;let r=Qn();return!r||!r.row.contains(t)?null:{text:r.text,skip:null,origin:r.row}}function _p(t){let{target:e}=t;if(!(e instanceof Element))return;if(e.closest('[data-bloom="quote-back"]')){t.preventDefault(),t.stopPropagation(),Gn?.isConnected&&Ql(Gn);return}if(e.closest(`.${tt("x")}`)){t.preventDefault(),t.stopPropagation(),Ti();return}let o=Qn();if(o&&(e===o.dismiss||o.dismiss.contains(e))){Ti();return}if(tf(e)&&$l(),!Ae.store.jumpToPassage)return;let n=Xp(e);if(!n)return;let r=Wp(n.text,n.skip);r&&(t.preventDefault(),t.stopPropagation(),Jp(r,n.origin,n.text),Ql(r))}function tf(t){let e=t.closest("button, [role='button']");return!(e instanceof HTMLElement)||e.closest("[data-bloom]")||!lt()?.contains(e)?!1:/send|submit|发送|提交/i.test(Mi(e))&&!qi.test(Mi(e))}function ef(t){return!(t instanceof KeyboardEvent)||t.key!=="Enter"||t.shiftKey||t.isComposing?!1:co(t.target)}function $l(){if(!Ae.store.persistAcrossChats)return;let t=Li(),e=ko(t);if(e){if(!Qn()){let o=Z(),n=Bi(e);n.length>=Vl&&!v(o).includes(n)&&Bt(`> ${e}

${o}`.trim())}Ti(t)}}function of(t){ef(t)&&$l()}function nf(t){!t.prevId&&t.id&&Gp(t.id),Ci()}var Xl=b({name:"BetterQuotes",description:"Jump between a quote and its source, and keep the composer quote card when switching chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,settings:Ae,styles:jl,onSettingsChange(t){t==="jumpToPassage"&&!Ae.store.jumpToPassage&&Wl(),t==="persistAcrossChats"&&!Ae.store.persistAcrossChats&&(sessionStorage.removeItem(ki),jn()),Ci()},start(){Ye=new AbortController,document.addEventListener("pointerdown",_p,{capture:!0,signal:Ye.signal}),document.addEventListener("keydown",of,{capture:!0,signal:Ye.signal}),addEventListener("scroll",Pi,{capture:!0,passive:!0,signal:Ye.signal}),xi=wt(nf),wi=I(t=>J(t)&&Ci())},stop(){Ye?.abort(),Ye=void 0,xi?.(),xi=void 0,wi?.(),wi=void 0,window.clearTimeout(Ei),Wl(),jn()}});var te="data-bloom-invite",rf=/^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i,_l=':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)',af={hideDownloadApps:['a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="\u4E0B\u8F7D"])'],hideDisclaimer:['[data-testid*="disclaimer" i]','[class*="vt-disclaimer"]',`${c.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`],hideUpgrade:['[data-testid*="upgrade" i]:not([data-testid*="model" i])',':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])','a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="\u5347\u7EA7"])'],hideLockedModels:['[data-testid="model-lock-icon"]',':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])','[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])','[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'],hideHomePromo:[':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'],hideNotices:['aside:has(button[aria-label="Dismiss migration notice"])','div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])','main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])','main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'],hideAds:[':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="\u8D5E\u52A9"], [aria-label="\u5E7F\u544A"])','iframe:is([src*="doubleclick"], [src*="/ads/"])'],hideInvite:[`[${te}]`,`div:has(> [${te}]:only-child)`]},tc=A({hideDownloadApps:{type:"boolean",description:"Hide Download apps and Get the app.",default:!0},hideDisclaimer:{type:"boolean",description:"Hide the \u201CChatGPT can make mistakes\u201D notice.",default:!0},hideUpgrade:{type:"boolean",description:"Hide Upgrade, Get Plus, Get Pro and Try Go prompts.",default:!0},hideLockedModels:{type:"boolean",description:"Hide locked models in the model picker.",default:!0},hideHomePromo:{type:"boolean",description:"Hide promo banners on the home page.",default:!0},hideAds:{type:"boolean",description:"Hide ads and sponsored slots.",default:!0},hideNotices:{type:"boolean",description:"Hide the \u201CMigrate your GPTs to plugins\u201D notice and the Team \u201CTurn on auto-reload\u201D banner.",default:!0},hideInvite:{type:"boolean",description:"Hide Invite team members in the sidebar.",default:!0}}),Wn,Oi=!1;function sf(t){if(J(t))for(let e of document.querySelectorAll(`${_l}, [${te}]`))!e.matches(_l)||!rf.test(v(e.textContent??""))?e.removeAttribute(te):e.hasAttribute(te)||e.setAttribute(te,"")}var ec=b({name:"Cleaner",description:"Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",authors:["Bloom contributors"],tags:["ui"],icon:"broom",enabledByDefault:!0,startAt:"Init",settings:tc,styles:()=>Yt(Object.entries(af).flatMap(([t,e])=>tc.store[t]?e:[])),start(){Oi=!0,Vt().then(()=>{Oi&&!Wn&&(Wn=I(sf))})},stop(){Oi=!1,Wn?.(),Wn=void 0;for(let t of document.querySelectorAll(`[${te}]`))t.removeAttribute(te)}});var Ge=`form:has(:is(${c.composerInput})), ${c.oldComposerForm}`,Vn='[class*="ComposerLayoutBody"]',Hi='[class*="ComposerLayoutRoot"]',lf='[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]',cf=`:is(${Ge}) ${Vn}, :is(${Ge}):not(:has(${Vn})) ${Hi}, :is(${Ge}):not(:has(${Vn})):not(:has(${Hi})) :is(${lf})`,uf='#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])',df='#thread-bottom-container::after, #thread-bottom::after, [class*="content-fade"]',mf="var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))",pf="var(--color-background-composer-surface, var(--composer-background-color, var(--color-bg-primary, Canvas)))",ff="composer-fill",oc=A({opacity:{type:"slider",description:"Composer background opacity. 100 keeps ChatGPT's own fill.",min:0,max:100,default:100,unit:"%"},blur:{type:"slider",description:"Backdrop blur, used when opacity is below 100.",min:0,max:40,default:16,unit:"px"}});function gf(){let{opacity:t,blur:e}=oc.store;if(t>=100)return"";{let i=`color-mix(in srgb, ${pf} ${t}%, transparent)`;return`[class*="ComposerLayoutRoot"], [data-composer-layout], [data-chatgpt-composer]{--composer-layout-surface-background:${i}!important;--composer-background-color:${i}!important;--composer-layout-surface-backdrop-filter:blur(${e}px)!important}`}let o="background-color:transparent!important;background-image:none!important;box-shadow:none!important",n=`background-color:color-mix(in srgb, ${mf} ${t}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${e}px)!important;-webkit-backdrop-filter:blur(${e}px)!important`;return`:is(${uf}), :is(${Ge}){${o}}:is(${df}){display:none!important}${cf}{${n}}:is(${Ge}):has(${Vn}) ${Hi}{background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important}:is(${Ge}) :is(${c.composerInput}){background-color:transparent!important}`}function Ri(){for(let t of document.querySelectorAll(`[data-bloom="${ff}"]`))t.remove()}var nc=b({name:"ComposerOpacity",description:"Make the composer see-through with a blur, so the thread shows behind it.",authors:["Bloom contributors"],tags:["ui","chat"],icon:"layout",enabledByDefault:!0,startAt:"Init",settings:oc,styles:gf,start(){Ri()},stop(){Ri()},onSettingsChange(){Ri()}});var hf=1200,bf=8e3,yf=150,vf=20,rc=6,Ui="continue where you left",Af=/message delivery timed out|please try again/i,ic=/waiting for the complete answer/i,ac=A({prompt:{type:"string",description:"Sent when a reply stops on a delivery error.",default:Ui,placeholder:Ui}}),Di=[],Zn=0,Lo=!1,Io=0,ze="",Jn="",Fi=0,Qe=!1,Bo=!1,$n=!0,je="",Ki=0,Xn=!1,wf=()=>ac.store.prompt.trim()||Ui;function sc(){return(At(c.recovery)?.textContent??"").replaceAll(/\s+/g," ").trim()}function lc(){let t=sc();return!t||ic.test(t)||!Af.test(t)?"":t}function xf(){let t=sc();return t&&ic.test(t)?t:""}function Sf(){let t=Mn()?.querySelectorAll(c.turn),e=t?.[t.length-1];return`${e?.getAttribute("data-turn-key")??""}:${e?.textContent?.length??0}`}function cc(t,e,o){if(o===Zn){if(ct().generating||Z()!==t||e>=vf){Qe=!1,ct().generating||(ze="");return}us(),setTimeout(()=>cc(t,e+1,o),yf)}}function qf(t){let e=Zn;if(ct().generating||Z()&&Z()!==t){Qe=!1,ze="";return}Bt(t),Xn=!0,vr(()=>{e===Zn&&cc(t,0,e)})}function uc(t){return t===ze||Io>=rc||ct().generating||Z()?!1:(ze=t,Io+=1,Qe=!0,qf(wf()),!0)}function Ef(){if(Lo||Qe||Bo)return;let t=Date.now(),e=lc();if(e){if(je="",e!==Jn){Jn=e,Fi=t;return}if(t-Fi<hf)return;uc(`${w()??""}:${e}`);return}if(Jn="",!xf()){$n=!0,je="";return}if(!$n||!ct().generating||Z())return;let n=`${w()??""}:${Sf()}`;if(n!==je){je=n,Ki=t;return}if(t-Ki<bf||Io>=rc)return;let r=kr();r&&(Bo=!0,r.click())}function Ni(){Zn+=1,Lo=!1,Io=0,ze="",Jn="",Fi=0,Qe=!1,Bo=!1,$n=!0,je="",Ki=0,Xn=!1}var dc=b({name:"Continue",description:"Send a continue prompt when a reply stops on a delivery error.",authors:["Bloom contributors"],tags:["chat"],icon:"play",enabledByDefault:!0,settings:ac,start(){Ni(),Di=[$.on("rise",()=>{Lo=!1,ze="",Qe=!1,Xn&&(Xn=!1,$n=!1,je="")}),$.on("fall",({outcome:t})=>{if(Bo){Bo=!1,t==="left"?Lo=!0:uc(`${w()??""}:stall`);return}(t==="stopped"||t==="left")&&(Lo=!0),t==="done"&&!lc()&&(Io=0)}),$.on("context",({migrated:t})=>{t||Ni()}),$.on("tick",Ef)]},stop(){for(let t of Di)t();Di=[],Ni()}});var Ut=H("bloom-csi-"),Tf=256,Mf=160,_n=1,mc=4,Cf=.1,kf=.0015,Lf=250;function If(t){return new Promise((e,o)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>o(n.error),n.readAsDataURL(t)})}function Bf(t){return new Promise((e,o)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=()=>o(new Error("Image failed to load")),n.src=t})}function Pf(t,e){let o=Math.max(1/t.naturalWidth,1/t.naturalHeight)*e.zoom,n=1/(2*t.naturalWidth*o),r=1/(2*t.naturalHeight*o);return{zoom:e.zoom,x:et(e.x,n,1-n),y:et(e.y,r,1-r)}}function pc(t,e,o){let n=t.width,r=t.getContext("2d");if(!r)return;let i=Math.max(n/e.naturalWidth,n/e.naturalHeight)*o.zoom;r.clearRect(0,0,n,n),r.drawImage(e,n/2-o.x*e.naturalWidth*i,n/2-o.y*e.naturalHeight*i,e.naturalWidth*i,e.naturalHeight*i)}function Of(t,e){let o=s("canvas");return o.width=o.height=Tf,pc(o,t,e),o.toDataURL("image/png")}function fc(t){let e=null,o={x:V.store.cropX,y:V.store.cropY,zoom:V.store.cropZoom},n,r=s("canvas",{class:Ut("canvas"),attrs:{"aria-label":"Avatar crop. Drag to move, scroll to zoom."}});r.width=r.height=Mf*devicePixelRatio;let i=s("div",{class:`bloom-muted ${Ut("status")}`}),a=s("div",{class:Ut("zoom")}),d=s("input",{attrs:{type:"file",accept:"image/*",hidden:""}});function l(f,h=!0){e&&(o=Pf(e,f),pc(r,e,o),h&&(clearTimeout(n),n=setTimeout(()=>{e&&(V.store.cropX=o.x,V.store.cropY=o.y,V.store.cropZoom=o.zoom,V.store.avatarUrl=Of(e,o))},Lf)))}function u(){a.replaceChildren(bn(o.zoom,_n,mc,Cf,"\xD7",f=>l({...o,zoom:f})))}async function m(f,h){i.textContent="";try{e=await Bf(f),h&&(V.store.avatarSource=f,o={x:.5,y:.5,zoom:_n}),t.classList.add(Ut("has-image")),u(),l(o,h)}catch{i.textContent="Couldn't load that image. Download it and choose the file instead."}}let p=f=>{f?.type.startsWith("image/")&&If(f).then(h=>m(h,!0))};d.addEventListener("change",()=>p(d.files?.[0])),r.addEventListener("wheel",f=>{e&&(f.preventDefault(),l({...o,zoom:et(o.zoom*(1-f.deltaY*kf),_n,mc)}),u())},{passive:!1}),r.addEventListener("pointerdown",f=>{if(!e)return;r.setPointerCapture(f.pointerId);let h={...o},y=r.getBoundingClientRect(),C=E=>{if(!e)return;let R=Math.max(y.width/e.naturalWidth,y.height/e.naturalHeight)*o.zoom;l({...o,x:h.x-(E.clientX-f.clientX)/(e.naturalWidth*R),y:h.y-(E.clientY-f.clientY)/(e.naturalHeight*R)})};r.addEventListener("pointermove",C),r.addEventListener("pointerup",()=>r.removeEventListener("pointermove",C),{once:!0})});let q=s("div",{class:Ut("cropper"),attrs:{tabindex:"0"},on:{paste:f=>p([...f.clipboardData?.files??[]].find(h=>h.type.startsWith("image/"))),dragover:f=>f.preventDefault(),drop:f=>{f.preventDefault(),p(f.dataTransfer?.files[0])}}},s("div",{class:Ut("stage")},r),s("div",{class:Ut("controls")},fo("",f=>f.trim()&&void m(f.trim(),!0),"https://\u2026 or data:image/\u2026","url"),s("div",{class:Ut("buttons")},F("Choose file",()=>d.click()),F("Reset crop",()=>{l({x:.5,y:.5,zoom:_n}),u()}),F("Clear",()=>{e=null,t.classList.remove(Ut("has-image")),r.getContext("2d")?.clearRect(0,0,r.width,r.height),a.replaceChildren(),V.store.avatarUrl="",V.store.avatarSource=""},"danger")),a,i,d));return t.append(q),V.store.avatarSource&&m(V.store.avatarSource,!1),()=>{clearTimeout(n),t.replaceChildren()}}var gc=`/*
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
`;var Po="data-bloom-csi-avatar",Yi="data-bloom-csi-sized",vc="[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])",Hf=32,V=A({displayName:{type:"string",description:"Name shown in the sidebar. Leave empty to keep yours.",default:"",placeholder:"Display name"},avatarSize:{type:"slider",description:"Avatar size in the expanded sidebar.",min:24,max:64,default:40,unit:"px"},applyToMenu:{type:"boolean",description:"Also use them at the top of the account menu.",default:!0},cropper:{type:"component",description:"Paste, drop or choose an image, then drag and zoom to crop it.",render:t=>fc(t)},avatarUrl:{type:"custom",default:""},avatarSource:{type:"custom",default:""},cropX:{type:"custom",default:.5},cropY:{type:"custom",default:.5},cropZoom:{type:"custom",default:1}}),hc=[];function Ac(t){t.removeAttribute(Po),t.removeAttribute(Yi)}function bc(t){return(V.store.applyToMenu?["profile","menu"]:["profile"]).flatMap(o=>[...document.querySelectorAll(`[data-bloom-${o}-${t}]`)])}function yc(t=[]){if(!J(t))return;let e=V.store.displayName.trim()||null,o=!!V.store.avatarUrl,n=new Set(e?bc("name"):[]);for(let i of document.querySelectorAll(vc))n.has(i)||se(i,null);for(let i of n)se(i,e);let r=new Set(o?bc("avatar"):[]);for(let i of document.querySelectorAll(`[${Po}]`))r.has(i)||Ac(i);for(let i of r)i.hasAttribute(Po)||i.setAttribute(Po,""),i.toggleAttribute(Yi,!i.closest('[role="menu"]'))}function Df(){let t=V.store.avatarUrl;return t?`:root{--bloom-csi-url:url("${t.replaceAll(/["\\\n]/g,"")}");--bloom-csi-size:${V.store.avatarSize}px}:is(${c.rail}, ${c.oldRail}) [${Yi}]{--bloom-csi-size:${Hf}px}`:""}var wc=b({name:"CustomSidebarIdentity",description:"Use your own avatar and display name in the sidebar. Only you see it.",authors:["Bloom contributors"],tags:["ui"],icon:"user",settings:V,styles:()=>`${Df()}
${gc}`,start(){hc=[qt(),I(yc)]},stop(){for(let t of hc)t();for(let t of document.querySelectorAll(`[${Po}]`))Ac(t);for(let t of document.querySelectorAll(vc))se(t,null)},onSettingsChange(){yc()}});var We=H("bloom-greeting-"),xc=30,Sc=100;function qc(t){let e=-1,o=s("textarea",{class:`bloom-input ${We("input")}`,attrs:{maxlength:String(Sc),rows:"2",placeholder:"New greeting","aria-label":"Greeting text"}}),n=F("Add",i),r=s("div",{class:We("list")});function i(){let l=o.value.trim().slice(0,Sc);if(!l)return;let u=[...B.store.greetings];e>=0?u[e]=l:u.length<xc&&u.push(l),B.store.greetings=u,e=-1,o.value="",a()}function a(){let{greetings:l}=B.store;n.textContent=e>=0?"Save":"Add",n.disabled=e<0&&l.length>=xc,r.replaceChildren(...l.length?l.map((u,m)=>s("div",{class:We("row",m===e?"row-editing":"row-idle")},s("div",{class:We("text"),text:u}),W("edit","Edit",()=>{e=m,o.value=u,o.focus(),a()}),W("trash","Delete",()=>{B.store.greetings=l.filter((p,q)=>q!==m),e===m&&(e=-1),a()}))):[s("div",{class:"bloom-muted",text:"No greetings. The official heading stays."})])}o.addEventListener("keydown",l=>{l.key==="Enter"&&(l.ctrlKey||l.metaKey)&&i()}),t.append(s("div",{class:We("editor")},r,s("div",{class:We("form")},o,n))),a();let d=Ce((l,u)=>l==="GreetingCustomizer"&&u==="greetings"&&a());return()=>{d(),t.replaceChildren()}}var Ec=`/*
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
`;var er="data-bloom-greeting",Uf=1e3,Ff=[`Ask not what your country can do for you
\u2014 ask what you can do for your country.`,"It always seems impossible until it is done.","The best way to predict the future is to create it."],B=A({mode:{type:"select",description:"When the greeting changes.",options:[{label:"Each visit to home",value:"refresh"},{label:"Timer while on home",value:"interval"},{label:"Click the greeting",value:"manual"}],default:"refresh"},order:{type:"select",description:"Which greeting comes next.",options:[{label:"Sequential",value:"sequential"},{label:"Random",value:"random"}],default:"sequential"},intervalSec:{type:"slider",description:"Seconds between changes in timer mode.",min:1,max:3600,default:10,unit:"s"},heroOnlyOutsideProject:{type:"boolean",description:"Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.",default:!0},editor:{type:"component",description:"Up to 30 greetings, 100 characters each.",render:t=>qc(t)},greetings:{type:"custom",default:Ff},index:{type:"custom",default:-1},lastRandom:{type:"custom",default:-1}}),tr,Tc=[],Gi,Do=()=>Le()&&!le(),Kf=t=>t.replaceAll(/\s*\n\s*/g," ").trim(),Cc=()=>B.store.greetings.filter(t=>typeof t=="string"&&t.trim());function No(){let t=Cc();if(t.length)if(B.store.order==="random"&&t.length>1){let e=B.store.lastRandom;for(;e===B.store.lastRandom;)e=Math.floor(Math.random()*t.length);B.store.lastRandom=e,B.store.index=e}else B.store.index=(B.store.index+1)%t.length}function Yf(){return Do()&&st()?At(c.homeHeading):null}function Oo(){for(let t of document.querySelectorAll(`[${er}]`))t.removeAttribute(er),se(t,null)}function Ro(){for(let t of document.querySelectorAll("[data-bloom-placeholder]"))t.removeAttribute("data-bloom-placeholder")}function Mc(t){let e=st(),o=Kf(t);if(!e||!o||Z(e)){Ro();return}e.getAttribute("data-bloom-placeholder")!==o&&e.setAttribute("data-bloom-placeholder",o)}function Ho(){let t=Cc(),e=ps(),o=Do();if(!t.length||!e&&!o){Oo(),Ro();return}if(e){Oo(),Mc(t[0]??"");return}let n=Yf();n?((B.store.index<0||B.store.index>=t.length)&&No(),n.setAttribute(er,""),se(n,t[Math.max(0,B.store.index)%t.length]??"")):Oo(),B.store.heroOnlyOutsideProject?Ro():Mc(t[Math.max(0,B.store.index)%t.length]??"")}function ji(){clearInterval(tr),tr=void 0,B.store.mode==="interval"&&Do()&&(tr=setInterval(()=>{No(),Ho()},B.store.intervalSec*Uf))}function Gf(t){B.store.mode!=="manual"||!(t.target instanceof Element)||!t.target.closest(`[${er}]`)||getSelection()?.toString()||(No(),Ho())}function jf(){Do()&&B.store.mode==="refresh"&&No(),ji(),Ho()}var kc=b({name:"GreetingCustomizer",description:"Replace the home heading with your own lines. A project composer shows the first line.",authors:["Bloom contributors"],tags:["ui"],icon:"bubble",settings:B,styles:Ec,start(){Oo(),Ro(),Gi=new AbortController,document.addEventListener("click",Gf,{signal:Gi.signal}),Do()&&B.store.mode==="refresh"&&No(),ji(),Tc=[I(t=>J(t)&&Ho()),wt(jf)]},stop(){Gi?.abort();for(let t of Tc)t();clearInterval(tr),Oo(),Ro()},onSettingsChange(t){(t==="mode"||t==="intervalSec")&&ji(),Ho()}});var Uo=H("bloom-history-"),zi=10,zf=3e3;function Qi(t,e){let o="",n=0,r=new Set,i=s("input",{class:"bloom-input",attrs:{type:"search",placeholder:"Search history...","aria-label":"Search history"}}),a=s("div",{class:Uo("list")}),d=s("div",{class:Uo("pager")}),l,u=F("Clear all",()=>{if(!l){u.textContent="Click again to clear",l=setTimeout(()=>{l=void 0,u.textContent="Clear all"},zf);return}clearTimeout(l),l=void 0,u.textContent="Clear all",Fo([])},"danger");function m(){let q=[...we.store.entries].toReversed(),f=o.trim().toLowerCase(),h=f?q.filter(k=>k.toLowerCase().includes(f)):q,y=Math.max(1,Math.ceil(h.length/zi));n=Math.min(n,y-1);let C=h.slice(n*zi,(n+1)*zi).map(k=>s("div",{class:Uo("row")},s("button",{class:Uo("text",r.has(k)?"text-open":"text-closed"),text:k,title:r.has(k)?"Collapse":"Expand",attrs:{type:"button"},on:{click:()=>{r.delete(k)||r.add(k),m()}}}),e&&W("edit","Use",()=>e(k)),W("copy","Copy",()=>void Wo(k)),W("trash","Delete",()=>Fo(we.store.entries.filter(ft=>ft!==k)))));a.replaceChildren(...C.length?C:[s("div",{class:"bloom-muted",text:f?"No matching prompts.":"No saved prompts yet."})]),d.replaceChildren(s("span",{class:"bloom-muted",text:`${h.length} ${f?"matching":"saved"} \xB7 page ${n+1} of ${y}`}),F("Previous",()=>{n--,m()}),F("Next",()=>{n++,m()}),u);let[E,R]=d.querySelectorAll("button");E.disabled=n===0,R.disabled=n>=y-1,u.disabled=!q.length}i.addEventListener("input",()=>{o=i.value,n=0,m()}),t.append(s("div",{class:Uo("manager")},i,a,d)),m();let p=Ce((q,f)=>q==="InputHistory"&&f==="entries"&&m());return()=>{p(),clearTimeout(l),t.replaceChildren()}}var Lc=`/*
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
`;var Ft=H("bloom-history-"),Wf=2e3,we=A({maxEntries:{type:"slider",description:"How many sent prompts to keep.",min:10,max:500,step:10,default:100},manager:{type:"component",description:"Search, copy or delete saved prompts.",render:t=>Qi(t)},entries:{type:"custom",default:[]}}),K=null,Wi={text:"",at:0},Ct=null,ee=null,Vi,Je=()=>we.store.entries.filter(t=>typeof t=="string");function Fo(t){we.store.entries=t.slice(-we.store.maxEntries)}function Ji(t){let e=t.trim();if(!e)return;let o=Date.now();e===Wi.text&&o-Wi.at<Wf||(Wi={text:e,at:o},Fo([...Je().filter(n=>n!==e),e]))}function Ic(t){t.preventDefault()}function Vf(){let t=s("button",{class:Ft("hud-count"),attrs:{type:"button"},on:{mousedown:Ic,click:Xf}}),e=s("button",{class:Ft("hud-x"),text:"\xD7",attrs:{type:"button","aria-label":"Exit history"},on:{mousedown:Ic,click:Jf}});return s("div",{class:`bloom-root ${Ft("hud")}`,attrs:{"data-bloom":"history-hud",role:"group","aria-live":"polite","aria-label":"Input history"}},t,e)}function Bc(t,e){let o=st();if(!o||ee)return;Ct??=Vf();let n=`${t+1} / ${e}`,r=Ct.querySelector(`.${Ft("hud-count")}`);r?.replaceChildren(n),r?.setAttribute("aria-label",`Show input history (${n})`);let i=(o.closest("form")??o).getBoundingClientRect();Ct.style.left=`${i.left+i.width/2}px`,Ct.style.top=`${i.top}px`,Ct.isConnected||document.body.append(Ct)}function Ve(){K=null,Ct?.remove()}function Jf(){K&&Bt(K.draft),Ve(),st()?.focus()}function Pc(t){let e=Je();if(!K)return;let o=e[t];K.index=t,K.shown=o,Bt(o),Bc(e.length-1-t,e.length)}function Zf(t){let e=Je();if(!e.length)return!1;if(!K){if(t===1)return!1;K={index:e.length,draft:Z(),shown:""}}let o=K.index+t;return o<0?!0:o>=e.length?(Bt(K.draft),Ve(),!0):(Pc(o),!0)}function $f(t){let e=Je().indexOf(t);Ko(),!(e<0)&&(K??={index:e,draft:Z(),shown:""},Pc(e),st()?.focus())}function Ko(){if(!ee)return;ee.release(),ee.controller.abort(),ee.root.remove(),ee=null;let t=Je();K&&t[K.index]===K.shown?Bc(t.length-1-K.index,t.length):K=null}function Xf(){if(ee)return;Ct?.remove();let t=s("div",{class:Ft("dialog-body")}),e=s("div",{class:`bloom-root ${Ft("backdrop")}`,attrs:{"data-bloom":"history-dialog"},on:{click:n=>n.target===n.currentTarget&&Ko()}},s("div",{class:Ft("dialog"),attrs:{role:"dialog","aria-modal":"true","aria-label":"Input history"}},s("div",{class:Ft("dialog-header")},s("h2",{class:Ft("dialog-title"),text:"Input history"}),W("close","Close",Ko)),t));e.addEventListener("keydown",n=>n.stopPropagation());let o=new AbortController;document.addEventListener("keydown",n=>{n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),Ko())},{capture:!0,signal:o.signal}),xt(e),ee={root:e,release:Qi(t,$f),controller:o},t.querySelector("input")?.focus()}function Oc(t){return co(t)?t:t instanceof HTMLElement?t.closest(c.composerInput):null}function _f(){if(st()?.closest("[data-chatgpt-composer], [data-composer-input], form")?.querySelector('[aria-expanded="true"]'))return!0;for(let e of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')){if(!(e instanceof HTMLElement)||e.closest("[data-bloom]"))continue;let o=getComputedStyle(e);if(!(o.display==="none"||o.visibility==="hidden"))return!0}return!1}function tg(t){if(t.isComposing||t.key==="Process"||t.keyCode===229)return;let e=Oc(t.target);if(!e)return;if(t.key==="Enter"&&!t.shiftKey){Ji(Z(e)),Ve();return}if(t.key==="Escape"&&K){Bt(K.draft),Ve(),t.preventDefault(),t.stopPropagation();return}if(t.key!=="ArrowUp"&&t.key!=="ArrowDown"||t.ctrlKey||t.metaKey||t.shiftKey||_f())return;let o=ls(e),n=t.key==="ArrowUp";!t.altKey&&!(n?o.first:o.last)||!n&&!K||Zf(n?-1:1)&&(t.preventDefault(),t.stopPropagation())}function eg(t){K&&Oc(t.target)&&Z()!==K.shown.trim()&&Ve()}function og(t){t.target instanceof Element&&t.target.closest(c.sendButton)&&Ji(Z())}var Rc=b({name:"InputHistory",description:"Press \u2191 and \u2193 in the composer to bring back prompts you sent before. Click the counter to browse history.",authors:["Bloom contributors"],tags:["chat"],icon:"history",enabledByDefault:!0,settings:we,styles:Lc,start(){for(let e of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]'))e.remove();Ct=null,Vi=new AbortController;let{signal:t}=Vi;document.addEventListener("keydown",tg,{capture:!0,signal:t}),document.addEventListener("input",eg,{capture:!0,signal:t}),document.addEventListener("click",og,{capture:!0,signal:t}),document.addEventListener("submit",()=>Ji(Z()),{capture:!0,signal:t})},stop(){Vi?.abort(),Ko(),Ve();for(let t of document.querySelectorAll('[data-bloom="history-hud"]'))t.remove();Ct=null},onSettingsChange(t){t==="maxEntries"&&Fo(Je())}});var Hc=`/*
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
`;var rg=1500,ig=5e3,ag=2e3,Yc=[{label:"UTC",value:"UTC"},{label:"\u7F8E\u56FD\u4E1C\u90E8",value:"America/New_York"},{label:"\u7F8E\u56FD\u4E2D\u90E8",value:"America/Chicago"},{label:"\u7F8E\u56FD\u5C71\u5730",value:"America/Denver"},{label:"\u7F8E\u56FD\u897F\u90E8",value:"America/Los_Angeles"},{label:"\u65E5\u672C",value:"Asia/Tokyo"},{label:"\u53F0\u6E7E",value:"Asia/Taipei"}],Ze=A({sourceTimeZone:{type:"select",description:"Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",options:Yc,default:"UTC"},hideOwnMessages:{type:"boolean",description:"Don't add times to your own messages.",default:!1},stamps:{type:"custom",default:{}}}),or=new Map,Zi=new Set,Gc=0,nr,Dc=[],Nc="",rr=new Map;function jc(t,e){or.get(t)!==e&&(or.set(t,e),clearTimeout(nr),nr=setTimeout(zc,ag))}function zc(){let t={...Ze.store.stamps,...Object.fromEntries(or)};Ze.store.stamps=Object.fromEntries(Object.entries(t).toSorted((e,o)=>o[1]-e[1]).slice(0,rg))}function sg(t){let e=Ot(w())?.times;for(let o=t.length-1;o>=0;o--){let n=or.get(t[o])??e?.get(t[o])??Ze.store.stamps[t[o]];if(n)return n}return null}var lg=()=>ct().generating||Date.now()-Gc<ig;function Xi(){return Intl.DateTimeFormat().resolvedOptions().timeZone}function Qc(){let t=Ze.store.sourceTimeZone;if(!t||t==="UTC")return"UTC";try{return Intl.DateTimeFormat(void 0,{timeZone:t}),t}catch{return"UTC"}}function Wc(t,e){let o={};for(let n of new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(t)))o[n.type]=n.value;return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,s:+o.second}}function Vc(t){return Date.UTC(t.y,t.m-1,t.d,t.h,t.mi,t.s)}function Uc(t,e){let o=t;for(let n=0;n<4;n++){let r=t-Vc(Wc(o,e));if(r===0)return o;o+=r}return o}function cg(t,e){if(e==="UTC")return t;let o=(t%1e3+1e3)%1e3,n=t-o,r=new Date(n),i=Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate(),r.getUTCHours(),r.getUTCMinutes(),r.getUTCSeconds()),a=Uc(i,e),d=3600*1e3,l=Number.POSITIVE_INFINITY;for(let u of[-d,0,d]){let m=a+u;Vc(Wc(m,e))===i&&m<l&&(l=m)}return l!==Number.POSITIVE_INFINITY?l+o:Uc(i+d,e)+o}function ug(t,e){let o=Qc();return e||o==="UTC"?t:cg(t,o)}function $i(t,e){return new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t)}function dg(t){let e=Xi(),o=Date.now(),n={hour:"2-digit",minute:"2-digit",timeZone:e};if($i(t,e)===$i(o,e))return new Intl.DateTimeFormat(void 0,n).format(t);let r=a=>new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric"}).format(a),i=r(t)===r(o)?{}:{year:"numeric"};return new Intl.DateTimeFormat(void 0,{...i,month:"short",day:"numeric",...n}).format(t)}function mg(t,e){let o=new Date(e).toLocaleString(void 0,{timeZone:Xi()}),n=Qc();if(n==="UTC"||e===t)return o;let r=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC"}).format(t);return`${Yc.find(a=>a.value===n)?.label??n} ${r} \u2192 ${o}`}function pg(t){let e=Et(t)??t.getAttribute("data-message-author-role")??t.closest(c.turn)?.getAttribute("data-turn")??t.querySelector(c.authorRole)?.getAttribute("data-message-author-role");if(Tn(e))return e;let o=he(t).at(-1);return Ot(w())?.chain.find(n=>n.id===o)?.role??null}var Fc='[class*="group/activity-header"]';function fg(t){let e=t.parentElement;if(!e)return null;let o=t.closest(c.turn);return o&&e!==o&&!o.contains(e)?null:e}function gg(t){let e=t;for(let o=0;o<8&&e;o++){let n=fg(e);if(!n)return null;let r=[...n.children],i=r.indexOf(e);for(let a=i-1;a>=0;a--){let d=r[a],l=d.matches(Fc)?d:d.querySelector(Fc);if(l)return l;if(d.matches(c.searchUnit)||d.querySelector(c.searchUnit))return null}if(n===e.closest(c.turn))return null;e=n}return null}function hg(t){let e=t.parentElement;for(let o=0;o<4&&e;o++){if(e.classList.contains("flex-col"))return e;e=e.parentElement}return t.parentElement??t}function bg(t,e){if(e==="assistant"){let o=gg(t);if(o)return hg(o)}return t}function Kc(t){return t.querySelector(':scope > time[data-bloom="timestamp"]')}function yg(t,e){let o=`${t}:${e}`,n=rr.get(o);if(n)return n;let r=ug(t,e),i={instant:r,text:dg(r)};return rr.set(o,i),i}function vg({unit:t,role:e,target:o},n,r){let i=he(t);if(!i.length||!Wt(t)||t.querySelector("time:not([data-bloom])"))return;if(!n){Kc(t)?.remove();return}let a=sg(i),d=!1;if(!a&&lg()){a=Date.now();let q=i.at(-1);Zi.add(q),jc(q,a),d=!0}else a&&Zi.has(i.at(-1))&&(d=!0);if(e==="assistant"&&r?.contains(t))return;let l=o.querySelector('time[data-bloom="timestamp"]')??Kc(t);if(!a||Ze.store.hideOwnMessages&&e==="user"){l?.remove();return}let{instant:u,text:m}=yg(a,d);if(l?.textContent===m&&l.parentElement===o&&l===o.firstElementChild)return;let p=s("time",{class:`bloom-timestamp bloom-timestamp-${e??"assistant"}`,text:m,title:mg(a,u),attrs:{"data-bloom":"timestamp",datetime:new Date(u).toISOString()}});l&&l.replaceWith(p),(p.parentElement!==o||p!==o.firstElementChild)&&o.prepend(p)}var Yo=Gt(()=>{let t=$i(Date.now(),Xi());t!==Nc&&(rr.clear(),Nc=t);let e=ct().generating?[...document.querySelectorAll(c.turn)].at(-1):void 0,o=wo().map(r=>{let i=pg(r);return{unit:r,role:i,target:bg(r,i)}}),n=new Map(o.map(r=>[r.target,r.unit]));for(let r of o)vg(r,n.get(r.target)===r.unit,e)}),Jc=b({name:"MessageTimestamps",description:"Show when each message was sent.",authors:["Bloom contributors"],tags:["chat"],icon:"clock",enabledByDefault:!0,settings:Ze,styles:Hc,start(){Dc=[I(t=>J(t)&&Yo()),Tt.on("conversation",Yo),Tt.on("message-time",({messageId:t,time:e})=>{Zi.delete(t),jc(t,e),Yo()}),$.on("fall",()=>{Gc=Date.now(),Yo()})]},stop(){for(let t of Dc)t();nr&&(clearTimeout(nr),zc());for(let t of document.querySelectorAll('time[data-bloom="timestamp"]'))t.remove()},onSettingsChange(t){if(t!=="stamps"){rr.clear();for(let e of document.querySelectorAll('time[data-bloom="timestamp"]'))e.remove();Yo()}}});var Ag=['form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="\u542C\u5199"], [aria-label*="\u542C\u5199"], [aria-label="\u8BED\u97F3\u8F93\u5165"])','button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])','[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="\u8BED\u97F3"])','[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'],wg=['[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="\u542C\u5199"]))','[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="\u542C\u5199"])'],Zc=A({hideDictationSettings:{type:"boolean",description:"Also hide dictation rows in ChatGPT settings.",default:!0}}),$c=b({name:"NoDictation",description:"Hide the composer Dictation button. Voice mode stays.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"mic",startAt:"Init",settings:Zc,styles:()=>Yt([...Ag,...Zc.store.hideDictationSettings?wg:[]])});var xe="data-bloom-share",xg=/^\/g\/g-p-/,Sg=/^(?:share|分享)$/i,qg=['[data-testid="share-chat-button"]','[data-testid="share-button"]','[data-testid="conversation-share-button"]','button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="\u5206\u4EAB"], [aria-label="\u5206\u4EAB\u5BF9\u8BDD"])'],Eg=['[data-testid="share-project-button"]','[data-testid="project-share-button"]','button:is([aria-label="Share project" i], [aria-label="\u5206\u4EAB\u9879\u76EE"])',`[${xe}="project"]`],_i=A({hideShareChat:{type:"boolean",description:"Hide Share on conversations.",default:!0},hideShareProject:{type:"boolean",description:"Hide Share inside projects.",default:!0}}),ir,ta=!1;function Tg(t){if(!J(t))return;let e=xg.test(location.pathname)&&!w();for(let o of document.querySelectorAll(`button[aria-haspopup="dialog"], [${xe}]`))!e||!Sg.test(v(o.textContent??""))?o.removeAttribute(xe):o.hasAttribute(xe)||o.setAttribute(xe,"project")}var Xc=b({name:"NoShareLink",description:"Hide Share on conversations and inside projects.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"share",startAt:"Init",settings:_i,styles:()=>Yt([..._i.store.hideShareChat?qg:[],..._i.store.hideShareProject?Eg:[]]),start(){ta=!0,Vt().then(()=>{ta&&!ir&&(ir=I(Tg))})},stop(){ta=!1,ir?.(),ir=void 0;for(let t of document.querySelectorAll(`[${xe}]`))t.removeAttribute(xe)}});var _c='[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child',Mg='[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]',Cg="[data-bloom-profile-plan]",tu="visibility:hidden!important;user-select:none!important",ou=A({hideUsername:{type:"boolean",description:"Hide the display name next to the sidebar avatar.",default:!0},hideEmail:{type:"boolean",description:"Hide an email address on the account chip.",default:!0},enlargePlan:{type:"boolean",description:"When the name is hidden, show the plan label at 14px.",default:!0},alignPlanWithAvatar:{type:"boolean",description:"When the name is hidden, drop its line so the plan sits level with the avatar.",default:!1}});function kg(){let{hideUsername:t,hideEmail:e,enlargePlan:o,alignPlanWithAvatar:n}=ou.store,r=[];return t&&r.push(n?`:is(${_c}){display:none!important}`:`:is(${_c}){${tu}}`),e&&r.push(`:is(${Mg}){${tu}}`),t&&o&&r.push(`${Cg}{font-size:14px!important;line-height:1.25!important}`),r.join(`
`)}var eu,nu=b({name:"NoSidebarIdentity",description:"Hide the sidebar display name. The avatar stays clickable.",authors:["Bloom contributors"],tags:["ui","privacy"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:ou,styles:kg,start(){eu=qt()},stop(){eu?.()}});var Lg=new Set(["chatgpt","new chat","\u65B0\u804A\u5929","codex"]);function Ig(){let t=v(document.title.replace(/\s*[|–-]\s*(?:ChatGPT|Codex)$/i,""));return t&&!Lg.has(t.toLowerCase())?t:null}function Go(t){return t?ho(t)??(t===w()?Ig():null):null}var ru=`/*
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
`;var nt=H("bloom-recent-"),kt="home",Pg=50,iu=140,Og=new Set(["Backquote"]),Rg=new Set(["`","~","\xB7","\uFF40","\uFF5E"]),S=A({maxRecent:{type:"select",description:"How many chats the switcher lists.",options:["3","4","5","6","7","8","9","10","11","12"].map(t=>({label:t,value:t})),default:"5"},includeHome:{type:"boolean",description:"List the New chat page as well.",default:!0},visits:{type:"custom",default:[]},titles:{type:"custom",default:{}},previews:{type:"custom",default:{}},projects:{type:"custom",default:{}}}),oe=null,pt=[],yt=0,ea,au=[],sr=()=>le()?null:w()??(Le()?kt:null);function su(t,e){return Object.fromEntries(Object.entries(t).filter(([o])=>e.has(o)))}function cu(t){let e=Go(t);e&&S.store.titles[t]!==e&&(S.store.titles={...S.store.titles,[t]:e});let o=zs(location.href);o&&t===w()&&S.store.projects[t]!==o&&(S.store.projects={...S.store.projects,[t]:o})}function lu(t){if(!t)return;let e=[t,...S.store.visits.filter(n=>n!==t)].slice(0,Pg),o=new Set(e);S.store.visits=e,Object.keys(S.store.previews).some(n=>!o.has(n))&&(S.store.previews=su(S.store.previews,o)),Object.keys(S.store.titles).some(n=>!o.has(n))&&(S.store.titles=su(S.store.titles,o)),t!==kt&&cu(t)}function Hg(t){if(!S.store.visits.includes(t))return;let{[t]:e,...o}=S.store.titles,{[t]:n,...r}=S.store.previews,{[t]:i,...a}=S.store.projects;S.store.visits=S.store.visits.filter(d=>d!==t),S.store.titles=o,S.store.previews=r,S.store.projects=a}function ar(t){if(!t||!S.store.visits.includes(t))return;let e={},o=Ot(t)?.chain??[];for(let r of o)e[r.role]=vt(Cn(r),iu);if(t===w())for(let r of Xt()){let i=De(r);i&&(e[r.role]=vt(i,iu))}let n=S.store.previews[t];!e.user&&!e.assistant||n?.user===e.user&&n?.assistant===e.assistant||(S.store.previews={...S.store.previews,[t]:e})}function Dg(){let t=Number(S.store.maxRecent);return S.store.visits.filter(e=>e!==kt||S.store.includeHome).slice(0,t)}function uu(t){if(Xe(),t===sr())return;let e=t===kt?document.querySelector('[data-testid="create-new-chat-button"], nav a[href="/"], [data-sidebar-destination="builtin:home"]'):Jr(t)[0];e?e.click():location.assign(t===kt?"/":`/c/${t}`)}function Ng(t){let e=t===kt?null:S.store.previews[t],o=e&&["user","assistant"].filter(n=>e[n]).map(n=>s("span",{class:nt("preview"),attrs:{"data-role":n},text:e[n]}));return s("span",{class:nt("thumb"),attrs:{"aria-hidden":"true"}},o?.length?s("span",{class:nt("page")},...o):s("span",{class:nt("fallback")},N(t===kt?"plus":"bloom")))}function Ug(t,e){let o=t===kt?"New chat":S.store.titles[t]??Go(t)??"Untitled chat",n=t===kt?null:S.store.projects[t];return s("button",{class:nt("item"),attrs:{type:"button",role:"option","aria-selected":String(e===yt),"aria-label":n?`${o}, ${n}`:o},on:{click:()=>uu(t),pointerenter:()=>e!==yt&&$e(e)}},Ng(t),s("span",{class:nt("meta")},s("span",{class:`${nt("title")} bloom-truncate`,text:o}),n&&s("span",{class:nt("project")},N("folder"),s("span",{class:"bloom-truncate",text:n}))))}function du(){pt.length?uu(pt[yt]):Xe()}function $e(t){pt.length&&(yt=(t+pt.length)%pt.length,oe?.querySelectorAll(`.${nt("item")}`).forEach((e,o)=>e.setAttribute("aria-selected",String(o===yt))))}function Fg(){ar(w());let t=sr();pt=Dg(),t&&(pt=[t,...pt.filter(o=>o!==t)].slice(0,Number(S.store.maxRecent))),yt=pt.length>1?1:0;let e=pt.length?s("div",{class:nt("list"),attrs:{role:"listbox","aria-label":"Recent chats"}},...pt.map(Ug)):s("div",{class:nt("empty"),text:"Open a few chats, then hold Ctrl+` to switch."});e.style.setProperty("--bloom-recent-count",String(pt.length)),oe=s("div",{class:`bloom-root ${nt("backdrop")}`,attrs:{"data-bloom":"recent"},on:{mousedown:o=>o.target===o.currentTarget&&Xe()}},s("div",{class:nt("panel")},e)),xt(oe)}function Xe(){oe?.remove(),oe=null}var Kg=t=>Og.has(t.code)||Rg.has(t.key);function Yg(t){if(t.ctrlKey&&!t.altKey&&!t.metaKey&&Kg(t)){t.preventDefault(),t.stopPropagation(),oe?$e(yt+(t.shiftKey?-1:1)):Fg();return}if(!oe)return;let o={Escape:Xe,Enter:du,ArrowRight:()=>$e(yt+1),ArrowDown:()=>$e(yt+1),ArrowLeft:()=>$e(yt-1),ArrowUp:()=>$e(yt-1)}[t.key];o&&(t.preventDefault(),t.stopPropagation(),o())}function Gg(t){oe&&t.key==="Control"&&du()}var mu=b({name:"RecentTopics",description:"Hold Ctrl and press ` to switch between recently opened chats.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"clock",enabledByDefault:!0,settings:S,styles:ru,start(){ea=new AbortController;let{signal:t}=ea;addEventListener("keydown",Yg,{capture:!0,signal:t}),addEventListener("keyup",Gg,{capture:!0,signal:t}),addEventListener("blur",Xe,{signal:t}),document.addEventListener("visibilitychange",()=>document.hidden&&ar(w()),{signal:t}),au=[wt(({prevId:i})=>{ar(i),lu(sr())}),Tt.on("conversation",({id:i})=>{S.store.visits.includes(i)&&cu(i),ar(i)}),Tt.on("conversation-missing",({id:i})=>Hg(i))];let{visits:e,titles:o,previews:n}=S.store,r=e.filter(i=>i!==kt&&(i.startsWith("local-")||!(o[i]||n[i])));r.length&&(S.store.visits=e.filter(i=>!r.includes(i))),lu(sr())},stop(){ea?.abort();for(let t of au)t();Xe()}});var oa="data:audio/mpeg;base64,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";var pu=new T("ResponseNotification"),jg=.5,fu="BloomNoticeClaim",zg=3e4,jo=A({sound:{type:"boolean",description:"Play a sound when a reply finishes.",default:!0},soundUrl:{type:"string",description:"Custom sound URL. Leave empty for the default done chime.",default:"",placeholder:"https://\u2026/sound.mp3"},preview:{type:"component",render:t=>(t.append(F("Preview",vu)),()=>t.replaceChildren())},browserNotification:{type:"boolean",description:"Show a browser notification when a reply finishes.",default:!0},onlyWhenHidden:{type:"boolean",description:"Only notify when this tab is in the background.",default:!0}}),gu=null,na=new Map,hu=[],ra,Qg=t=>Uint8Array.from(atob(t.slice(t.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;function Wg(t,e){let o=na.get(e);return o||(o=(e.startsWith("data:")?Promise.resolve(Qg(e)):Jo(e)).then(n=>t.decodeAudioData(n)),o.catch(()=>na.delete(e)),na.set(e,o)),o}async function bu(t){gu??=new AudioContext;let e=gu;e.state==="suspended"&&e.resume();let o=e.createBufferSource(),n=e.createGain();o.buffer=await Wg(e,t),n.gain.value=jg,o.connect(n).connect(e.destination),o.start()}function vu(){let t=jo.store.soundUrl.trim();bu(t||oa).catch(e=>{pu.warn("Sound failed",e),t&&bu(oa).catch(o=>pu.warn("Default chime failed",o))})}function Vg(t){let e=`${t??"ChatGPT"} finished answering.`;if(typeof GM_notification=="function"){GM_notification({title:"Bloom++",text:e,silent:!0,onclick:()=>focus()});return}if(typeof Notification>"u"||Notification.permission!=="granted")return;let o=new Notification("Bloom++",{body:e,silent:!0});o.onclick=()=>{focus(),o.close()}}function Jg(t){let e=Vo(on(fu)??"");return t&&P(e)&&e.id===t&&Date.now()-Number(e.at)<zg?!1:(nn(fu,{id:t,at:Date.now()}),!0)}function yu(t){jo.store.onlyWhenHidden&&!document.hidden||Jg(t)&&(jo.store.sound&&vu(),jo.store.browserNotification&&Vg(Go(t)))}function Zg(){typeof GM_notification=="function"||typeof Notification>"u"||Notification.permission!=="default"||(ra=new AbortController,document.addEventListener("pointerdown",()=>void Notification.requestPermission(),{once:!0,signal:ra.signal}))}var Au=b({name:"ResponseNotification",description:"Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",authors:["Bloom contributors"],tags:["chat"],icon:"bell",enabledByDefault:!0,settings:jo,start(){Zg(),hu=[$.on("fall",({conversationId:t,outcome:e})=>e==="done"&&yu(t)),$.on("background",({conversationId:t})=>yu(t))]},stop(){for(let t of hu)t();ra?.abort()}});var $g=`:is(${c.sidebarScroll}, :has(> ${c.sidebarScroll})) + :has(${c.menuButton})`,Xg=`${c.rail} > :has(${c.menuButton})`,aa=`:is(${$g}, ${Xg}, ${c.oldProfile}):not(:hover)`,ia="[data-bloom-profile-avatar]",_g=`:is(${aa}, ${aa} :has(${ia})) > :not(${ia}, :has(${ia}))`,xu=A({opacity:{type:"slider",description:"Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.",min:0,max:100,default:50,unit:"%"},fadeAvatar:{type:"boolean",description:"Fade the avatar too, including a custom one.",default:!1}});function th(){let{opacity:t,fadeAvatar:e}=xu.store;return t>=100?"":`${e?aa:_g}{opacity:${t/100}!important}`}var wu,Su=b({name:"SidebarIdentityOpacity",description:"Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",authors:["Bloom contributors"],tags:["ui"],icon:"user",enabledByDefault:!0,startAt:"Init",settings:xu,styles:th,start(){wu=qt()},stop(){wu?.()}});var qu=`/*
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
`;var Y=H("bloom-star-chats"),oh=80,nh=60,rh=1200,ih=120,zo=A({replaceReadAloud:{type:"boolean",description:"Put the star where the reply's Read aloud button is, and hide that button.",default:!0},messages:{type:"custom",default:[]}}),ah=`:is(${c.turnActions}) ${c.readAloud}`,sa,la=!1,ne=!1,qe=!1,lr=0,_=null,cr="",O=null,ca,re;function da(){let t=zo.store.messages;return Array.isArray(t)?t.filter(e=>P(e)&&typeof e.conversationId=="string"&&typeof e.messageId=="string"&&(e.role==="user"||e.role==="assistant")&&typeof e.snippet=="string"&&typeof e.starredAt=="number"):[]}function ma(){let t=w();return t?da().filter(e=>e.conversationId===t):[]}function sh(t,e){return da().some(o=>o.conversationId===t&&o.messageId===e)}function Eu(t){let e=da(),o=e.some(n=>n.conversationId===t.conversationId&&n.messageId===t.messageId);zo.store.messages=o?e.filter(n=>!(n.conversationId===t.conversationId&&n.messageId===t.messageId)):[{...t,starredAt:Date.now()},...e].slice(0,oh)}function ua(t){return t.messageIds[0]||t.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")||t.el.getAttribute("data-turn-key")||""}function lh(t){return vt(De(t)||v(t.el.textContent??""),nh)}function ch(t){let e=t.closest(c.turn);if(!e)return null;let o=Xt().filter(n=>e.contains(n.el));return o.find(n=>n.el.contains(t)||n.el===e)??o.findLast(n=>n.el.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)??null}function uh(){let t=[...document.querySelectorAll(c.turnActions)].filter(e=>!e.closest(`[data-bloom], [role="dialog"], [inert], pre, ${c.sidebars}`));return t.filter(e=>!t.some(o=>o!==e&&o.contains(e)))}function dh(t,e){let o=zo.store.replaceReadAloud?e.querySelector(c.readAloud):null;if(o&&!o.closest("[data-bloom]")){t.nextElementSibling!==o&&o.before(t);return}let n=mh(e);(t.parentElement!==n||n.lastElementChild!==t)&&n.append(t)}function mh(t){let e=[...t.querySelectorAll("button")].filter(n=>n.dataset.bloom!=="message-star"&&!n.closest("[data-bloom]"));return e.length?[...t.children].find(n=>n instanceof HTMLElement&&n!==e[0]&&e.every(r=>n.contains(r)))??t:t}function ph(){let t=new Set,e=[],o=n=>{!(n instanceof HTMLButtonElement)||t.has(n)||(t.add(n),e.push(n))};for(let n of document.querySelectorAll(c.headerMore))o(n);for(let n of document.querySelectorAll("[role='tooltip']")){let r=v(n.textContent??"");if(r!=="More"&&r!=="\u66F4\u591A")continue;let i=n.parentElement;o(i?.querySelector("button[aria-haspopup='menu']")??n.previousElementSibling)}return e}function fh(){return ph().filter(e=>{if(e.dataset.bloom==="message-star"||e.closest("[data-bloom], [role='dialog'], [inert]")||e.closest(c.sidebars))return!1;let o=e.getBoundingClientRect();return o.width===0&&o.height===0?!!e.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]"):o.top>=0&&o.top<96&&o.left>window.innerWidth*.5}).toSorted((e,o)=>o.getBoundingClientRect().left-e.getBoundingClientRect().left||(e.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING?1:-1))[0]??null}function Tu(t,e,o,n){return s("button",{class:e,attrs:{type:"button","aria-label":t,[G]:t,...n?{[St]:n}:{}},on:{pointerdown:r=>r.stopPropagation(),mousedown:r=>r.stopPropagation(),click:r=>{r.preventDefault(),r.stopPropagation(),o(r)}}},N("star"))}function gh(t,e){let o=e?"Unstar":"Star";t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-label",o),t.setAttribute(G,o)}function ur(){return ne||qe}function _e(){lr&&window.clearTimeout(lr),lr=0}function to(){ne=!1,qe=!1,_e(),re?.enter(),_?.remove(),_=null,cr="",O?.classList.remove(Y("-open")),O?.setAttribute("aria-expanded","false")}function dr(t){return t instanceof Node&&!!(O?.contains(t)||_?.contains(t))}function hh(t){t.classList.add(Y("-flash")),window.setTimeout(()=>t.classList.remove(Y("-flash")),rh)}function bh(t){let e=Xt().find(n=>ua(n)===t),o=e?.el.closest(c.turn)??e?.el;o&&(o.scrollIntoView({block:"start"}),hh(o))}function yh(){let t=w(),e=new Set,o=[...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];if(!t||le()){for(let n of o)n.remove();return}for(let n of uh()){if(!Wt(n))continue;let r=ch(n),i=r?ua(r):"";if(!r||!i)continue;let a=n.querySelector('[data-place="action"]');(!a||a.dataset.id!==i)&&(a?.remove(),a=Tu("Star",Y("-star"),()=>{let d=w(),l=Xt().find(u=>ua(u)===i);!d||!l||Eu({conversationId:d,messageId:i,role:l.role,snippet:lh(l)})},"top"),a.dataset.bloom="message-star",a.dataset.place="action",a.dataset.id=i),gh(a,sh(t,i)),dh(a,n),e.add(a)}for(let n of o)e.has(n)||n.remove()}function vh(){if(!_||!O)return;let t=O.getBoundingClientRect(),e=_.offsetWidth||288,o=_.offsetHeight||120,n=t.bottom+6;n+o>window.innerHeight-8&&(n=Math.max(8,t.top-o-6));let r=Math.max(8,Math.min(t.right-e,window.innerWidth-e-8));_.dataset.place=n>=t.bottom?"below":"above",_.style.left=`${Math.round(r)}px`,_.style.top=`${Math.round(n)}px`}function Ah(){if(!ur()||!O){_?.remove(),_=null,cr="",O?.classList.remove(Y("-open")),O?.setAttribute("aria-expanded","false");return}let t=ma(),e=t.map(o=>`${o.messageId}	${o.snippet}`).join(`
`);if(!_||cr!==e){_?.remove();let o=t.map(n=>s("div",{class:Y("-row")},s("button",{class:Y("-jump"),attrs:{type:"button"},on:{click:r=>{r.preventDefault(),r.stopPropagation(),to(),bh(n.messageId)}}},s("span",{class:Y("-role"),text:n.role==="user"?"You":"ChatGPT"}),s("span",{class:Y("-snip"),text:n.snippet||"Message"})),Tu("Unstar",Y("-unstar"),()=>Eu(n))));_=s("div",{class:`bloom-root ${Y("-panel")}`,attrs:{"data-bloom":"star-list"},on:{pointerenter:()=>{_e(),re?.enter(),qe=!0},pointerleave:n=>{dr(n.relatedTarget)||ne||re?.leave(n)}}},s("div",{class:Y("-bridge"),attrs:{"aria-hidden":"true"}}),s("div",{class:Y("-head"),text:"Starred"}),s("div",{class:Y("-body")},...o.length?o:[s("div",{class:Y("-empty"),text:"No starred messages in this chat"})])),document.body.append(_),cr=e}vh(),O.classList.add(Y("-open")),O.setAttribute("aria-expanded","true")}function wh(){for(let r of document.querySelectorAll('[data-bloom="starred"]'))r.remove();let t=fh(),e=t?.parentElement??null,o=w();if(!t||!e||e.closest(c.sidebars)||!o||le()||!Wt(e)){O?.remove(),O=null,to();return}O||(O=s("button",{class:Y("-toggle"),attrs:{type:"button","data-bloom":"message-star","data-place":"header","aria-label":"Starred messages","aria-expanded":"false",[G]:"Starred messages",[St]:"bottom"},on:{pointerdown:r=>r.stopPropagation(),pointerenter:()=>{_e(),re?.enter(),lr=window.setTimeout(()=>{qe=!0,Se()},ih)},pointerleave:r=>{dr(r.relatedTarget)||(_e(),ur()&&re?.leave(r))},click:r=>{r.preventDefault(),r.stopPropagation(),ne=!ne,qe=ne,_e(),ne||to(),Se()}}},N("star"))),(O.parentElement!==e||O.nextElementSibling!==t)&&t.before(O);let n=t.getBoundingClientRect();n.width>0&&(O.style.width=`${n.width}px`,O.style.height=`${n.height}px`),O.classList.toggle(Y("-here"),ma().length>0),Ah()}function xh(){let t=new Set(ma().map(e=>e.messageId));for(let e of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row'))e.classList.toggle(Y("-mark"),!!e.dataset.messageId&&t.has(e.dataset.messageId))}function Se(){if(!la){la=!0;try{for(let t of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();yh(),wh(),xh()}finally{la=!1}}}function Sh(){to(),O?.remove(),O=null;for(let t of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]'))t.remove();for(let t of document.querySelectorAll(`.${Y("-mark")}`))t.classList.remove(Y("-mark"))}var Mu=b({name:"StarChats",description:"Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"star",enabledByDefault:!0,settings:zo,styles:()=>`${qu}${zo.store.replaceReadAloud?Yt([ah]):""}`,onSettingsChange(t){(t==="messages"||t==="replaceReadAloud")&&Se()},start(){for(let o of document.querySelectorAll('[data-bloom="star-list"]'))o.remove();re=Bn({over:dr,trigger:()=>O,panel:()=>_,setHeld(o){if(o){qe=!0,Se();return}ne||(qe=!1,Se())}}),sa=I(o=>J(o)&&Se());let t=o=>{dr(o.target)||ur()&&to()};document.addEventListener("pointerdown",t,!0);let e=o=>{o.key!=="Escape"||!ur()||(o.preventDefault(),to())};document.addEventListener("keydown",e,!0),ca=()=>{document.removeEventListener("pointerdown",t,!0),document.removeEventListener("keydown",e,!0)},Se()},stop(){sa?.(),sa=void 0,ca?.(),ca=void 0,_e(),re?.dispose(),re=void 0,Sh()}});var Cu="filter:blur(6px)!important;transition:filter 0.2s ease",i0=`:is(${c.sidebars})`,Ee="data-bloom-streamer-open",qh="[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item",ku=":not([data-app-action-sidebar-thread-row] *, [data-app-action-sidebar-project-row] *)";function Eh(){return{conversations:{selectors:["[data-app-action-sidebar-thread-title]"],hover:!0,row:"[data-app-action-sidebar-thread-row]"},projects:{selectors:["[data-app-action-sidebar-project-label]"],hover:!0,row:"[data-app-action-sidebar-project-row]"},accountAvatar:{selectors:["[data-bloom-profile] img","[data-bloom-menu] img"],hover:!1},accountName:{selectors:["[data-bloom-profile-name]","[data-bloom-menu-name]"],hover:!1},accountEmail:{selectors:["[data-bloom-profile-email]","[data-bloom-menu-email]",'[role="menu"] a[href^="mailto:"]'],hover:!1},headerTitle:{selectors:[`[data-thread-title]${ku}`,`[data-thread-title-trigger]${ku}`],hover:!1}}}var Lu=A({conversations:{type:"boolean",description:"Blur conversation titles in the sidebar and the recent chats switcher.",default:!0},projects:{type:"boolean",description:"Blur project names.",default:!0},accountAvatar:{type:"boolean",description:"Blur the account avatar.",default:!0},accountName:{type:"boolean",description:"Blur the account name.",default:!0},accountEmail:{type:"boolean",description:"Blur the account email.",default:!0},headerTitle:{type:"boolean",description:"Blur the conversation title at the top of the page.",default:!0}});function Th(t,e){let o=[`:is(${t}):hover`,`.bloom-recent-item:hover :is(${t})`,`:is(${t})[${Ee}]`];return e&&o.push(`${e}:hover`,`${e}:hover :is(${t})`,`${e}:is(${t}):hover`,`${e}[${Ee}]`,`${e}[${Ee}] :is(${t})`),o.join(",")}function Mh(){let t=Eh();return Object.entries(t).filter(([e])=>Lu.store[e]).map(([,e])=>{let o=e.selectors.join(",");if(!e.hover)return`:is(${o}){${Cu}}`;let n="row"in e?e.row:void 0;return`:is(${o}){${Cu}}${Th(o,n)}{filter:none!important}`}).join(`
`)}function Ch(t,e){for(let o of document.elementsFromPoint(t,e))if(o instanceof Element){let n=o.closest(qh);if(n)return n}return null}function ga(t){for(let e of document.querySelectorAll(`[${Ee}]`))e!==t&&e.removeAttribute(Ee);t&&!t.hasAttribute(Ee)&&t.setAttribute(Ee,"")}var eo,kh=Gt(()=>{eo&&ga(Ch(eo.clientX,eo.clientY))});function pa(t){eo=t,kh()}function Lh(t){t.relatedTarget instanceof Node&&document.documentElement.contains(t.relatedTarget)||(eo=void 0,ga(null))}var fa,mr,Iu=b({name:"StreamerMode",description:"Blur conversation titles, project names and your account details while you stream.",authors:["Bloom contributors"],tags:["privacy","ui"],icon:"eyeOff",startAt:"Init",settings:Lu,styles:Mh,start(){fa=qt(),mr=new AbortController;let t={capture:!0,signal:mr.signal,passive:!0};document.addEventListener("pointerover",pa,t),document.addEventListener("pointermove",pa,t),document.addEventListener("pointerout",pa,t),window.addEventListener("pointerleave",Lh,t)},stop(){mr?.abort(),mr=void 0,eo=void 0,ga(null),fa?.(),fa=void 0}});var ie=['[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)','[data-message-author-role="user"] blockquote:not(.twitter-tweet)','[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)','[class~="group/user-message"] blockquote:not(.twitter-tweet)'].join(","),ha=A({italic:{type:"boolean",description:"Render quoted lines in italic.",default:!0},quotes:{type:"boolean",description:"Wrap quoted lines in decorative quotation marks.",default:!1}});function Ih(){let t=[`${ie}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,`${ie}>*{margin-block:0!important}`];return ha.store.italic||t.push(`${ie}{font-style:inherit!important}`),ha.store.quotes||(t.push(`${ie}{quotes:none!important}`),t.push(`${ie}::before,${ie}::after,${ie} p::before,${ie} p::after{content:none!important}`)),t.join(`
`)}var Bu=b({name:"UserQuotes",description:"Show a left bar on quoted lines in your own messages.",authors:["Bloom contributors"],tags:["chat","ui"],icon:"quote",enabledByDefault:!0,startAt:"Init",settings:ha,styles:Ih});var Bh=["--thread-content-max-width","--thread-content-width","--user-chat-width","--composer-container-max-width","--thread-xl-max-width"],Ph=":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]",Oh='[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])',Pu=A({width:{type:"slider",description:"Maximum width of the thread and composer. ChatGPT uses about 40\u201348rem.",min:40,max:96,default:64,unit:"rem"}});function Rh(){let t=`${Pu.store.width}rem`;return`:root,[data-app-action-timeline-scroll],[data-chatgpt-composer],[data-composer-input]{--thread-content-max-width:${t}!important;--composer-adjacent-max-width:${t}!important}`}var Ou=b({name:"WiderChat",description:"Widen the thread and the composer.",authors:["Bloom contributors"],tags:["ui"],icon:"width",enabledByDefault:!0,startAt:"Init",settings:Pu,styles:Rh});var Hh=[ol,Ms,Gl,Xl,ec,nc,dc,wc,kc,Rc,Jc,$c,Xc,nu,mu,Au,Su,Mu,Iu,Bu,Ou],ba=Hh;var Dh=new T("Bloom"),Ru="2.0.126";var ya=0,pr,Qo="__bloomOnShortcut";function fr(t){if(t.isComposing||!t.shiftKey||!(t.metaKey||t.ctrlKey)||t.key!=="b"&&t.key!=="B")return;t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation();let e=Ns();Zt();for(let o of document.querySelectorAll("[data-bloom='settings']"))o.remove();e||He()}function Nh(){let t=gt;t[Qo]&&document.removeEventListener("keydown",t[Qo],!0),t[Qo]=fr,document.addEventListener("keydown",fr,!0)}function Uh(){ya++,document.removeEventListener("keydown",fr,!0);let t=gt;t[Qo]===fr&&delete t[Qo],pr?.(),pr=void 0,ts(),ro(),Xo()}async function va(){let t=++ya,e=()=>t===ya;ro(),Xo();for(let o of ba)o.updatedAt=bs[o.name];Ka(ba),Da(),Ga(),Zo("base",os),gs(),Nh(),dn("Init"),Pr().then(()=>{e()&&(ka(),dn("DOMContentLoaded"))}),await Or(),e()&&(dn("HostReady"),pr?.(),pr=Ks(),_a(),Dh.info(`Bloom++ ${Ru} app host ready`))}var Fh=new T("Boot");window===window.top&&(Ia(gt.Bloom),Ba(Aa),va().catch(t=>Fh.error("Startup failed",t)));})();
