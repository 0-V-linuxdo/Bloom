/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { hideRule } from "#utils/css";
import definePlugin, { StartAt } from "#utils/types";

/**
 * Keep [data-home-below-composer] itself intact in the DOM: ChatGPT's
 * StreamedComposer layout hides the composer when that landmark is missing.
 */
const SUGGESTIONS = [
    "[data-home-suggestion-group]",
    "[data-home-ambient-suggestions]",
    "[data-merged-enterprise-suggestions]",
    '[class*="group/home-suggestions"]',
    '[class*="group/home-suggestion-list-item"]',
    "[data-home-below-composer] :is([data-home-suggestion-id], [data-suggestion-index], [data-suggestion])",
    '[data-home-below-composer] div:has(> [class*="group/home-suggestion-list-item"])',
    "[data-home-below-composer] div:has(> :is([data-home-suggestion-group], [class*=\"group/home-suggestions\"]):only-child)",
    "[data-home-below-composer] div:has(> div:only-child > :is([data-home-suggestion-group], [class*=\"group/home-suggestions\"]):only-child)",
    '[data-testid="composer-suggestion-pills"]',
    '[data-testid="starter-prompts"]',
    '[data-testid="prompt-suggestions"]',
];

export default definePlugin({
    name: "NoHomeSuggestions",
    description: "Hide the prompt suggestions below the home composer.",
    authors: ["Bloom contributors"],
    tags: ["ui", "chat"],
    icon: "spark",
    enabledByDefault: true,
    startAt: StartAt.Init,
    styles: () => hideRule(SUGGESTIONS),
});
