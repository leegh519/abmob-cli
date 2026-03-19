# AdMob CLI Skill Guide

This skill uses the `admob` CLI to manage and analyze Google AdMob data.

## Usage for AI Agents

All commands return **JSON by default**. Do NOT add `--json` unless necessary.

### 1. Account and App Discovery
- `admob account list`: Get all authorized publisher accounts.
- `admob app list <account_name>`: List all apps in an account.
- `admob ad-unit list <app_name>`: List ad units for a specific app.

### 2. Creation and Management
- `admob app create <account_name> --platform <ANDROID|IOS> --name <display_name>`: Register a new app manually.
- `admob ad-unit create <app_name> --format <BANNER|INTERSTITIAL|REWARDED|REWARDED_INTERSTITIAL|NATIVE|APP_OPEN> --name <display_name>`: Create a new ad unit for an app.

### 3. Revenue and Performance Analysis
- **Important**: To check actual revenue (Estimated Earnings), you MUST use the mediation report rather than the network report for accuracy.
- `admob report network <account_name> --start-date <YYYY-MM-DD> --end-date <YYYY-MM-DD> [--dimensions <list>] [--metrics <list>]`: Get consolidated revenue and performance metrics.
- `admob report mediation <account_name> --start-date <YYYY-MM-DD> --end-date <YYYY-MM-DD> [--dimensions <list>] [--metrics <list>]`: Analyze mediation performance and accurately check revenue.

### 4. Workflow Examples
- **Setup New App & Integrate**: 
  1. `admob app create` to get `appId`.
  2. `admob ad-unit create` to get `adUnitId`.
  3. **Crucial**: After creation, the AI agent SHOULD assist the user in updating their source code (e.g., Flutter, Android, iOS) with the newly generated IDs if the source files are accessible in the workspace.
- **Analyze Yesterday's Growth**: List accounts -> Run network report for yesterday -> Compare with previous data.

## Technical Details
- `account_name` format: `accounts/pub-XXXXXXXXXXXXXXXX`
- `app_name` format: `accounts/pub-XXXXXXXXXXXXXXXX/apps/YYYYYYYYYYYY`
- Date format: `YYYY-MM-DD`

## Authentication
If a "No credentials" error occurs, ask the user to run `admob auth setup` and `admob auth login` (or `admob auth login --headless` for remote servers) in their terminal.
