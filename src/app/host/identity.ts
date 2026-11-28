/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { hostMutations, watchBody } from "@utils/dom";
import { normalizeText } from "@utils/misc";

import { whenBody } from "./ready";
import { Sel } from "./selectors";
import { accountMenu, markIdentity, profileChips, textLeaves } from "./sidebar";

const EMAIL = /\S+@\S+\.\S+/;
const SETTINGS_TITLE = /^(?:settings|设置|設定)$/i;
const ACCOUNT_TITLE = /^(?:account|profile|账户|帳戶|账号|帳號|个人资料|個人資料)$/i;
const LABELS = {
    name: /^(?:name|姓名|名称|顯示名稱|显示名称)$/i,
    username: /^(?:username|user name|用户名|用戶名|使用者名稱)$/i,
    email: /^(?:email|e-mail|邮箱|電子郵件|电子邮箱)$/i,
    plan: /^(?:plan|套餐|方案|订阅|訂閱)$/i,
    age: /^(?:age|birth year|date of birth|年龄|年齡|出生年份|出生日期|age verification|年龄验证|年齡驗證)$/i,
} as const;
const FIELD_IDS = {
    name: [Sel.settingsAccountName],
    username: [Sel.settingsAccountUsername],
    email: [Sel.settingsAccountEmail],
    plan: [Sel.settingsAccountPlan],
    age: [Sel.settingsAccountAge, "#age"],
} as const;
const MARKS = {
    avatar: "data-bloom-settings-avatar",
    name: "data-bloom-settings-name",
    username: "data-bloom-settings-username",
    email: "data-bloom-settings-email",
    plan: "data-bloom-settings-plan",
    age: "data-bloom-settings-age",
} as const;

let users = 0;
let unwatch: (() => void) | undefined;

function setMark(root: Element, name: string, el: Element | null | undefined) {
    for (const stale of root.querySelectorAll(`[${name}]`)) if (stale !== el) stale.removeAttribute(name);
    if (el && !el.hasAttribute(name)) el.setAttribute(name, "");
}

function settingsShell() {
    const nav = document.querySelector<HTMLElement>(Sel.settingsNav);
    if (nav && !nav.closest("[data-bloom]")) {
        return nav.closest("aside")?.parentElement ?? nav.parentElement;
    }
    return [...document.querySelectorAll<HTMLElement>("[role=dialog], [role=alertdialog], dialog")].find(el => {
        if (el.closest("[data-bloom]")) return false;
        const label = el.getAttribute("aria-label") || "";
        const labelled = el.getAttribute("aria-labelledby");
        const title = labelled ? normalizeText(document.getElementById(labelled)?.textContent ?? "") : "";
        const heading = [...el.querySelectorAll("h1, h2, [role=heading]")].map(node => normalizeText(node.textContent ?? "")).find(text => SETTINGS_TITLE.test(text) || ACCOUNT_TITLE.test(text));
        return SETTINGS_TITLE.test(normalizeText(label)) || SETTINGS_TITLE.test(title) || !!heading;
    }) ?? null;
}

function byIds(ids: readonly string[]) {
    for (const selector of ids) {
        const el = document.querySelector(selector);
        if (el instanceof HTMLElement && !el.closest("[data-bloom]")) return el;
    }
    return null;
}

function accountPanel(shell: HTMLElement) {
    const heading = [...shell.querySelectorAll<HTMLElement>("h1, h2, [role=heading]")].find(el =>
        ACCOUNT_TITLE.test(normalizeText(el.textContent ?? "")) && !el.closest(Sel.settingsNav));
    if (heading) return heading.closest("form, [role=tabpanel], main") as HTMLElement ?? heading.parentElement ?? shell;
    const found = [...FIELD_IDS.name, ...FIELD_IDS.username, ...FIELD_IDS.email, ...FIELD_IDS.plan, ...FIELD_IDS.age]
        .map(id => byIds([id]))
        .filter((el): el is HTMLElement => !!el && shell.contains(el));
    if (!found.length) return null;
    let parent: HTMLElement | null = found[0];
    while (parent && parent !== shell && !found.every(el => parent!.contains(el))) parent = parent.parentElement;
    return parent ?? shell;
}

function identityValue(root: HTMLElement, kind: keyof typeof LABELS) {
    const input = root.querySelector<HTMLElement>("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, [contenteditable=true]");
    if (input && !input.closest("[data-bloom]")) return input;
    const leaves = textLeaves(root).filter(leaf => !leaf.closest(".sr-only"));
    if (kind === "email") {
        const email = leaves.find(leaf => EMAIL.test(leaf.textContent ?? ""));
        if (email) return email;
    }
    const value = leaves.find(leaf => !LABELS[kind].test(normalizeText(leaf.textContent ?? "")));
    return value ?? leaves.at(-1) ?? root;
}

function labeledValue(panel: HTMLElement, kind: keyof typeof LABELS) {
    const label = textLeaves(panel).find(leaf => LABELS[kind].test(normalizeText(leaf.textContent ?? "")));
    if (!label) return null;
    const row = label.closest("section, li, tr, [class*='row']") as HTMLElement | null ?? label.parentElement;
    return row ? identityValue(row, kind) : null;
}

function accountAvatar(panel: HTMLElement) {
    const image = panel.querySelector("img:not([data-bloom] img)");
    if (!(image instanceof HTMLElement)) {
        const initials = [...panel.querySelectorAll<HTMLElement>("[class*=rounded-full]")].find(el =>
            !el.closest("[data-bloom]") && normalizeText(el.textContent ?? "").length > 0 && normalizeText(el.textContent ?? "").length <= 3);
        return initials ?? null;
    }
    const round = image.closest("[class*=rounded-full]");
    return round instanceof HTMLElement && panel.contains(round) ? round : image;
}

export function markSettingsAccount() {
    const root = document.documentElement;
    const shell = settingsShell();
    const panel = shell ? accountPanel(shell) : null;
    if (!panel) {
        for (const name of Object.values(MARKS)) setMark(root, name, null);
        return;
    }
    const value = (kind: keyof typeof LABELS, ids: readonly string[]) => {
        const el = byIds(ids);
        if (el && (panel.contains(el) || el.contains(panel) || shell?.contains(el))) return identityValue(el, kind);
        return labeledValue(panel, kind);
    };
    setMark(root, MARKS.avatar, accountAvatar(panel));
    setMark(root, MARKS.name, value("name", FIELD_IDS.name));
    setMark(root, MARKS.username, value("username", FIELD_IDS.username));
    setMark(root, MARKS.email, value("email", FIELD_IDS.email));
    setMark(root, MARKS.plan, value("plan", FIELD_IDS.plan));
    setMark(root, MARKS.age, value("age", FIELD_IDS.age));
}

function mark(mutations: MutationRecord[]) {
    if (!hostMutations(mutations)) return;
    for (const chip of profileChips()) markIdentity(chip, "profile");
    const menu = accountMenu();
    if (menu) markIdentity(menu, "menu");
    markSettingsAccount();
}

export function useIdentityMarks() {
    users++;
    let active = true;
    void whenBody().then(() => {
        if (active && users && !unwatch) unwatch = watchBody(mark);
    });
    return () => {
        if (!active) return;
        active = false;
        if (--users) return;
        unwatch?.();
        unwatch = undefined;
    };
}
