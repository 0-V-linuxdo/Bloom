/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/selectors";
import * as web from "../web-host/selectors";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export const Sel = bridgeValue(() => impl().Sel, web.Sel);
