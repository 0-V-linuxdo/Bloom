/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/ready";
import * as web from "../web-host/ready";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export const whenDomReady = bridgeValue(() => impl().whenDomReady, web.whenDomReady);
export const whenBody = bridgeValue(() => impl().whenBody, web.whenBody);
export const whenHostReady = bridgeValue(() => impl().whenHostReady, web.whenHostReady);
export const isHydrated = bridgeValue(() => impl().isHydrated, web.isHydrated);
export const isHostReady = bridgeValue(() => impl().isHostReady, web.isHostReady);
