/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { registerPlugins } from "#api/PluginManager";
import { PLUGIN_UPDATED_AT } from "#utils/pluginMtime";
import definePlugin, { OptionType, type Plugin, type SettingDef, type SettingsDefinition, StartAt } from "#utils/types";

import { bindApi, type UsppLike, usppNameOf } from "./u";

export { bindApi, bloomNameOf, getU, type UsppLike, usppNameOf } from "./u";

export function hookDefinePlugin() {
    (definePlugin as { adapt?: typeof adaptBloomPlugin; }).adapt = adaptBloomPlugin;
}

function convertSetting(U: UsppLike, def: SettingDef): Record<string, unknown> | null {
    const base: Record<string, unknown> = { description: def.description };
    switch (def.type) {
        case OptionType.BOOLEAN:
            return { ...base, type: U.OptionType.BOOLEAN, default: def.default };
        case OptionType.STRING:
            return { ...base, type: U.OptionType.STRING, default: def.default, placeholder: def.placeholder };
        case OptionType.NUMBER:
            return { ...base, type: U.OptionType.NUMBER, default: def.default, min: def.min, max: def.max };
        case OptionType.SLIDER:
            return { ...base, type: U.OptionType.SLIDER, default: def.default, min: def.min, max: def.max, step: def.step, units: def.unit };
        case OptionType.SELECT:
            return {
                ...base,
                type: U.OptionType.SELECT,
                options: def.options.map(option => ({ ...option, default: option.value === def.default })),
            };
        case OptionType.CUSTOM:
            return { ...base, type: U.OptionType.CUSTOM, default: def.default };
        case OptionType.COMPONENT:
            return { ...base, type: U.OptionType.CUSTOM };
        default:
            return null;
    }
}

function convertSettings(U: UsppLike, plugin: Plugin) {
    const schema = plugin.settings?.def as SettingsDefinition | undefined;
    if (!schema || typeof U.definePluginSettings !== "function" || !U.OptionType) return plugin.settings;
    const def: Record<string, unknown> = {};
    for (const [key, setting] of Object.entries(schema)) {
        const converted = convertSetting(U, setting);
        if (converted) def[key] = converted;
    }
    const settings = U.definePluginSettings(def);
    settings.pluginName = usppNameOf(plugin.name);
    return settings;
}

function applyPluginStyle(U: UsppLike, plugin: Plugin, styleId: string) {
    const css = typeof plugin.styles === "function" ? plugin.styles() : plugin.styles;
    if (css) U.registerStyle?.(styleId, css);
    else U.unregisterStyle?.(styleId);
}

export function adaptBloomPlugin(U: UsppLike, plugin: Plugin) {
    bindApi(U);
    hookDefinePlugin();
    if (PLUGIN_UPDATED_AT[plugin.name]) plugin.updatedAt = PLUGIN_UPDATED_AT[plugin.name];
    registerPlugins([plugin]);
    if (typeof U.definePlugin !== "function") return plugin;
    const name = usppNameOf(plugin.name);
    const styleId = plugin.styles ? `plugin-${plugin.name}` : undefined;
    if (styleId) applyPluginStyle(U, plugin, styleId);
    const startAt = plugin.startAt === StartAt.Init
        ? U.StartAt.Init
        : (plugin.startAt === StartAt.DOMContentLoaded
            ? U.StartAt.DOMContentLoaded
            : U.StartAt.SiteReady);
    return U.definePlugin({
        name,
        description: plugin.description,
        authors: plugin.authors,
        tags: plugin.tags,
        enabledByDefault: plugin.enabledByDefault,
        required: plugin.required,
        hidden: plugin.hidden,
        startAt,
        settings: convertSettings(U, plugin),
        updatedAt: plugin.updatedAt,
        managedStyle: styleId,
        bloomName: plugin.name,
        onSettingsChange: () => {
            if (styleId) applyPluginStyle(U, plugin, styleId);
            plugin.onSettingsChange?.("");
        },
        start() {
            if (styleId) applyPluginStyle(U, plugin, styleId);
            plugin.start?.();
        },
        stop() {
            plugin.stop?.();
        },
    });
}
