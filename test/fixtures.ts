/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const NEW_SHELL = `
<div id="app">
  <nav>
    <div data-app-action-sidebar-scroll>
      <a href="/c/11111111-1111-4111-8111-111111111111">First chat</a>
      <a href="/g/g-p-abc123-travel/c/22222222-2222-4222-8222-222222222222">Trip plan</a>
      <a href="/g/g-p-abc123-travel/project">Travel</a>
    </div>
  </nav>
  <div class="footer">
    <button aria-haspopup="menu" aria-label="Help">?</button>
    <button aria-haspopup="menu" class="chip">
      <span class="rounded-full" style="border-radius:50%"><span>GG</span></span>
      <span class="min-w-0"><span class="truncate">Grace Green</span><span class="text-xs">Plus</span></span>
    </button>
  </div>
  <div data-app-navigation-rail inert>
    <div class="row"><a href="/">New</a></div>
    <div class="row"><button aria-haspopup="menu"><img alt="Profile" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></button></div>
  </div>
  <main>
    <div data-app-action-timeline-scroll style="overflow-y:auto;display:flex;flex-direction:column-reverse">
      <div data-chatgpt-conversation-selection-target>
        <div data-turn-key="t1"><div data-chatgpt-search-message-ids="u1"><div class="whitespace-pre-wrap">How tall is Everest?</div></div></div>
        <div data-turn-key="t2"><div data-chatgpt-search-message-ids="a0 a1"><div class="markdown"><p>Web search</p><p>About 8,849 metres.</p></div></div><div class="turn-action-controls"></div></div>
      </div>
    </div>
    <form><textarea name="prompt"></textarea><button data-testid="send-button">Send</button></form>
  </main>
</div>`;

export const OLD_SHELL = `
<div id="stage-slideover-sidebar">
  <nav><a href="/c/33333333-3333-4333-8333-333333333333">Old chat</a></nav>
  <div><button data-testid="accounts-profile-button"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="><div class="min-w-0"><div class="truncate">Old Name</div><div class="text-xs">Free</div></div></button></div>
</div>
<main>
  <div id="thread">
    <article data-testid="conversation-turn-1" data-turn="user"><div data-message-author-role="user" data-message-id="m1"><div class="whitespace-pre-wrap">Hello</div></div></article>
    <article data-testid="conversation-turn-2" data-turn="assistant"><div data-message-author-role="assistant" data-message-id="m2"><div class="markdown">Hi there</div></div></article>
  </div>
  <form data-type="unified-composer"><div id="prompt-textarea" contenteditable="true" class="ProseMirror"><p>draft <span contenteditable="false">chip</span></p></div><button data-testid="stop-button" aria-label="Stop streaming">Stop</button></form>
</main>`;

export const LIVE_SHELL = `
<div id="app">
  <nav>
    <div data-app-action-sidebar-scroll><a href="/c/11111111-1111-4111-8111-111111111111">First chat</a></div>
    <div class="footer">
      <div class="relative">
        <button aria-label="Open profile menu" aria-haspopup="menu" aria-expanded="true" aria-controls="profile-menu" class="absolute inset-0"></button>
        <div class="pointer-events-none">
          <img class="rounded-full size-6" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
          <span class="truncate text-default"><span class="truncate">1876948535</span></span>
          <span class="text-xs text-secondary">Pro</span>
        </div>
      </div>
    </div>
  </nav>
  <div data-app-navigation-rail>
    <div class="row"><a href="/">New</a></div>
    <div class="row"><button aria-haspopup="menu" aria-busy="true"><span class="rounded-full bg-text-tertiary/80"></span><span class="sr-only">Loading profile</span></button></div>
  </div>
  <div role="menu" id="profile-menu"><div role="menuitem"><span>1876948535</span></div><div role="menuitem">Settings</div><div role="menuitem">Log out</div></div>
  <main>
    <h1 aria-hidden="true" class="heading-xl invisible">Ready when you are.</h1>
    <div class="heading-xl"><div class="relative inline-block"><h1 class="inline">What’s on your mind today?</h1></div></div>
    <div data-app-action-timeline-scroll>
      <div data-chatgpt-conversation-selection-target>
        <div data-turn-key="t1">
          <div data-chatgpt-search-unit-key="t1:user" data-chatgpt-search-message-ids="u1"><div class="whitespace-pre-wrap">First question</div></div>
          <div data-chatgpt-search-unit-key="t1:assistant"><div data-chatgpt-search-message-ids="a1"><div>Worked for 15s</div><div class="markdown">First answer</div></div></div>
        </div>
        <div data-turn-key="t2">
          <div data-chatgpt-search-unit-key="t2:user" data-chatgpt-search-message-ids="u2"><div class="whitespace-pre-wrap">Second question</div></div>
          <div data-chatgpt-search-unit-key="t2:assistant" data-chatgpt-search-message-ids="a2"><span role="status" aria-busy="true"><span class="sr-only">ChatGPT is responding</span></span></div>
        </div>
      </div>
    </div>
    <form class="relative flex flex-col gap-2"><div contenteditable="true" class="ProseMirror" aria-label="Ask ChatGPT"><p>next</p></div><button aria-label="Dictate"></button><button aria-label="Send"></button></form>
  </main>
</div>`;

export const WORK_SHELL = `
<aside class="app-shell-left-panel">
  <div id="app-shell-sidebar">
    <nav aria-label="Chat history">
      <div data-app-action-sidebar-scroll>
        <button data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="local:11111111-1111-4111-8111-111111111111" data-app-action-sidebar-thread-title="Everest">Everest</button>
      </div>
    </nav>
    <div class="profile-footer">
      <button aria-label="Open profile menu" aria-haspopup="menu">Account</button>
    </div>
  </div>
</aside>`;

export const CODEX_BOTH = `
<aside class="app-shell-left-panel">
  <div id="app-shell-sidebar">
    <nav data-app-navigation-rail aria-label="App navigation">
      <button aria-label="Home">Home</button>
      <div class="relative shrink-0 w-9">
        <div class="flex min-w-0 flex-1 justify-center">
          <button aria-label="Open profile menu" aria-haspopup="menu">P</button>
        </div>
      </div>
    </nav>
    <nav aria-label="Chat history">
      <div data-app-action-sidebar-scroll>
        <button data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="local:11111111-1111-4111-8111-111111111111" data-app-action-sidebar-thread-title="Everest">Everest</button>
      </div>
    </nav>
  </div>
</aside>`;


export const OFFICIAL_RAIL_SHELL = `
<div id="root">
  <header data-app-shell-header-toolbar>
    <button type="button" aria-label="Forward" id="thread-forward">Forward</button>
    <div data-thread-title id="thread-title">Everest</div>
  </header>
  <div class="relative flex min-h-0 min-w-0 flex-1">
    <aside class="app-shell-left-panel">
      <div class="flex min-w-0 overflow-hidden absolute inset-y-0 start-0" id="inset-panel">
        <div id="sidebar-outer">
          <div id="app-shell-sidebar">
            <div class="flex min-h-0 min-w-0 flex-1" id="sidebar-inner">
              <nav data-app-navigation-rail aria-label="App navigation" id="icon-rail">
                <button type="button" aria-label="Home" id="rail-home">Home</button>
                <div class="relative shrink-0 w-9" id="account-slot">
                  <div class="flex items-center flex-col gap-2" id="account-col">
                    <div class="flex w-full">
                      <div class="flex min-w-0 flex-1 items-center gap-0 sidebar-item justify-center">
                        <div class="flex min-w-0 flex-1 justify-center" id="account-btn-wrap">
                          <button type="button" aria-label="Open profile menu" aria-haspopup="menu" id="profile-btn">P</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </nav>
              <nav aria-label="Chat history" id="chat-history">
                <div data-app-action-sidebar-scroll id="chat-scroll">
                  <button type="button" data-app-action-sidebar-thread-row id="chat-row">Everest</button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </aside>
    <main id="thread-main">
      <div data-app-action-timeline-scroll id="timeline">
        <div data-turn-key="t1" id="turn-1">Hello from the thread</div>
      </div>
      <form data-chatgpt-composer id="composer">
        <div data-composer-input><div contenteditable="true" class="ProseMirror" id="composer-input">draft</div></div>
      </form>
    </main>
  </div>
</div>`;

export const OFFICIAL_WORK_SHELL = `
<div id="root">
  <header data-app-shell-header-toolbar>
    <div data-thread-title id="thread-title">Everest</div>
  </header>
  <div class="relative flex min-h-0 min-w-0 flex-1">
    <aside class="app-shell-left-panel">
      <div id="app-shell-sidebar">
        <nav aria-label="Chat history" id="chat-history">
          <div data-app-action-sidebar-scroll id="chat-scroll">
            <button type="button" data-app-action-sidebar-thread-row id="chat-row">Everest</button>
          </div>
        </nav>
        <div class="profile-footer" id="account-slot">
          <button type="button" aria-label="Open profile menu" aria-haspopup="menu" id="profile-btn">Account</button>
        </div>
      </div>
    </aside>
    <main id="thread-main">
      <div data-app-action-timeline-scroll id="timeline"><div data-turn-key="t1">Hello</div></div>
      <form data-chatgpt-composer id="composer"><div data-composer-input><div contenteditable="true" class="ProseMirror">draft</div></div></form>
    </main>
  </div>
</div>`;


export function mount(html: string) {
    document.body.innerHTML = html;
}
