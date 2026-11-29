/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/composer";
import * as web from "../web-host/composer";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { ComposerInput } from "../web-host/composer";

export const readDraft = bridgeValue(() => impl().readDraft, web.readDraft);
export const writeDraft = bridgeValue(() => impl().writeDraft, web.writeDraft);
export const caretLine = bridgeValue(() => impl().caretLine, web.caretLine);
export const submitComposer = bridgeValue(() => impl().submitComposer, web.submitComposer);
export const composerInput = bridgeValue(() => impl().composerInput, web.composerInput);
export const isComposerInput = bridgeValue(() => impl().isComposerInput, web.isComposerInput);
export const composerForm = bridgeValue(() => impl().composerForm, web.composerForm);
export const stopButton = bridgeValue(() => impl().stopButton, web.stopButton);
export const sendButton = bridgeValue(() => impl().sendButton, web.sendButton);
export const isStopVisible = bridgeValue(() => impl().isStopVisible, web.isStopVisible);
