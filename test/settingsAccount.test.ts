/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { markSettingsAccount } from "../sites/chatgpt/web-host/identity";

const accountPage = `
<nav aria-label="Settings">
  <h1>Settings</h1>
  <button type="button" aria-label="Account" data-settings-panel-slug="account" aria-current="page">Account</button>
</nav>
<div>
  <h1>Account</h1>
  <div class="rounded-full"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div>
  <section id="account-name"><span>Name</span><span>Ada Lovelace</span></section>
  <section id="account-username"><span>Username</span><span>ada</span></section>
  <section id="account-email"><span>Email</span><span>ada@example.com</span></section>
  <section id="account-plan"><span>Plan</span><span>Plus</span></section>
  <section id="age"><span>Age</span><span>30–34</span></section>
  <section id="account-delete"><span>Delete account</span><button type="button">Delete</button></section>
</div>
`;

const dialogPage = `
<div role="dialog" aria-label="Settings">
  <nav aria-label="Settings"><h1>Settings</h1></nav>
  <div>
    <h1>Account</h1>
    <section id="account-name"><span>姓名</span><span>测试用户</span></section>
    <section id="account-email"><span>邮箱</span><span>user@example.com</span></section>
  </div>
</div>
`;

describe("markSettingsAccount", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        for (const el of document.querySelectorAll("[data-bloom-settings-avatar], [data-bloom-settings-name], [data-bloom-settings-username], [data-bloom-settings-email], [data-bloom-settings-plan], [data-bloom-settings-age]")) {
            el.removeAttribute("data-bloom-settings-avatar");
            el.removeAttribute("data-bloom-settings-name");
            el.removeAttribute("data-bloom-settings-username");
            el.removeAttribute("data-bloom-settings-email");
            el.removeAttribute("data-bloom-settings-plan");
            el.removeAttribute("data-bloom-settings-age");
        }
    });

    test("marks avatar, name, username, email, plan and age on the Account page", () => {
        document.body.innerHTML = accountPage;
        markSettingsAccount();
        expect(document.querySelector("[data-bloom-settings-avatar]")?.querySelector("img")).toBeTruthy();
        expect(document.querySelector("[data-bloom-settings-name]")?.textContent).toBe("Ada Lovelace");
        expect(document.querySelector("[data-bloom-settings-username]")?.textContent).toBe("ada");
        expect(document.querySelector("[data-bloom-settings-email]")?.textContent).toBe("ada@example.com");
        expect(document.querySelector("[data-bloom-settings-plan]")?.textContent).toBe("Plus");
        expect(document.querySelector("[data-bloom-settings-age]")?.textContent).toBe("30–34");
        expect(document.querySelector("#account-delete")?.hasAttribute("data-bloom-settings-name")).toBe(false);
        expect(document.querySelector("#account-delete button")?.hasAttribute("data-bloom-settings-name")).toBe(false);
    });

    test("marks Chinese Account fields inside a Settings dialog", () => {
        document.body.innerHTML = dialogPage;
        markSettingsAccount();
        expect(document.querySelector("[data-bloom-settings-name]")?.textContent).toBe("测试用户");
        expect(document.querySelector("[data-bloom-settings-email]")?.textContent).toBe("user@example.com");
    });

    test("clears marks when Settings is closed", () => {
        document.body.innerHTML = accountPage;
        markSettingsAccount();
        expect(document.querySelector("[data-bloom-settings-email]")).toBeTruthy();
        document.body.innerHTML = "<main><h1>A chat</h1></main>";
        markSettingsAccount();
        expect(document.querySelector("[data-bloom-settings-email]")).toBeNull();
        expect(document.querySelector("[data-bloom-settings-name]")).toBeNull();
    });

    test("does not treat a Recents row named Account as the Settings page", () => {
        document.body.innerHTML = "<nav aria-label=\"Home\"><button aria-label=\"Account\">Account</button></nav><main><h1>Account</h1><span>ada@example.com</span></main>";
        markSettingsAccount();
        expect(document.querySelector("[data-bloom-settings-email]")).toBeNull();
        expect(document.querySelector("[data-bloom-settings-name]")).toBeNull();
    });
});
