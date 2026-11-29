/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/generation";
import * as web from "../web-host/generation";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { FallOutcome, GenerationState } from "../web-host/generation";

export const startGeneration = bridgeValue(() => impl().startGeneration, web.startGeneration);
export const generation = bridgeValue(() => impl().generation, web.generation);
export const generationState = bridgeValue(() => impl().generationState, web.generationState);
