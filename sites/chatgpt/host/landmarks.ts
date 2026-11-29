/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/landmarks";
import * as web from "../web-host/landmarks";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export const watchLandmarks = bridgeValue(() => impl().watchLandmarks, web.watchLandmarks);
