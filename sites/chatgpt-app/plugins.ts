/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { Plugin } from "#utils/types";

import BetterNavigator from "../chatgpt/plugins/betterNavigator";
import BetterQuotes from "../chatgpt/plugins/betterQuotes";
import Cleaner from "../chatgpt/plugins/cleaner";
import ComposerOpacity from "../chatgpt/plugins/composerOpacity";
import Continue from "../chatgpt/plugins/continue";
import CustomSidebarIdentity from "../chatgpt/plugins/customSidebarIdentity";
import GreetingCustomizer from "../chatgpt/plugins/greetingCustomizer";
import InputHistory from "../chatgpt/plugins/inputHistory";
import MessageTimestamps from "../chatgpt/plugins/messageTimestamps";
import NoDictation from "../chatgpt/plugins/noDictation";
import NoHomeSuggestions from "../chatgpt/plugins/noHomeSuggestions";
import NoShareLink from "../chatgpt/plugins/noShareLink";
import NoSidebarIdentity from "../chatgpt/plugins/noSidebarIdentity";
import NoSidebarNewChat from "../chatgpt/plugins/noSidebarNewChat";
import RecentTopics from "../chatgpt/plugins/recentTopics";
import ResponseNotification from "../chatgpt/plugins/responseNotification";
import Settings from "../chatgpt/plugins/settings";
import SidebarIdentityOpacity from "../chatgpt/plugins/sidebarIdentityOpacity";
import SidebarOpacity from "../chatgpt/plugins/sidebarOpacity";
import StarChats from "../chatgpt/plugins/starChats";
import StreamerMode from "../chatgpt/plugins/streamerMode";
import Themes from "../chatgpt/plugins/themes";
import UserQuotes from "../chatgpt/plugins/userQuotes";
import WiderChat from "../chatgpt/plugins/widerChat";

const list: Plugin[] = [
    Settings,
    Themes,
    BetterNavigator,
    BetterQuotes,
    Cleaner,
    ComposerOpacity,
    Continue,
    CustomSidebarIdentity,
    GreetingCustomizer,
    InputHistory,
    MessageTimestamps,
    NoDictation,
    NoHomeSuggestions,
    NoShareLink,
    NoSidebarIdentity,
    NoSidebarNewChat,
    RecentTopics,
    ResponseNotification,
    SidebarOpacity,
    SidebarIdentityOpacity,
    StarChats,
    StreamerMode,
    UserQuotes,
    WiderChat,
];

export default list;
