/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/identity";
import * as web from "../web-host/identity";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export const markSettingsAccount = bridgeValue(() => impl().markSettingsAccount, web.markSettingsAccount);
export const useIdentityMarks = bridgeValue(() => impl().useIdentityMarks, web.useIdentityMarks);
