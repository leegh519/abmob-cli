#!/usr/bin/env node
import { Command } from "commander";
import { registerAuthCommands } from "./commands/auth.js";
import { registerAccountCommands } from "./commands/account.js";
import { registerAppCommands } from "./commands/app.js";
import { registerAdUnitCommands } from "./commands/ad-unit.js";
import { registerMediationCommands } from "./commands/mediation.js";
import { registerReportCommands } from "./commands/report.js";

const program = new Command();

program.name("admob").description("Google AdMob API CLI Tool").version("1.0.0");

// 명령어 등록
registerAuthCommands(program);
registerAccountCommands(program);
registerAppCommands(program);
registerAdUnitCommands(program);
registerMediationCommands(program);
registerReportCommands(program);

program.parse(process.argv);
