# AdMob CLI

[한국어 가이드 (Korean Guide)](./README.ko.md)

A command-line tool to interact with the Google AdMob API. It can be integrated as a Skill for Gemini CLI, allowing AI to query AdMob data directly.

## Features
- **Default JSON Output**: All commands return JSON by default for easy parsing by AI and other tools.
- **Table View**: Use the `--table` flag for human-readable table output.
- **Comprehensive API Integration**: Accounts, Apps, Ad Units, Mediation, and Revenue Reports.

## Installation

```bash
npm install -g admob-cli
```

## Authentication Setup

To use the AdMob API, you must create an OAuth2 client in the Google Cloud Console.

1. Create a project in the [Google Cloud Console](https://console.cloud.google.com/).
2. Enable the **AdMob API**.
3. Configure the **OAuth Consent Screen** (Select "External").
4. Go to **Credentials** > **Create Credentials** > **OAuth 2.0 Client ID** (Type: Desktop Application).

### Step 1: Register Credentials
```bash
admob auth setup
```
- The CLI will prompt you to enter your **Client ID** and **Client Secret** interactively.

### Step 2: Login via OAuth2
```bash
admob auth login
```
- For headless/server environments (e.g., SSH), use the `--headless` flag to manually enter the authorization code:
```bash
admob auth login --headless
```

### List Accounts
```bash
admob account list
# For table view:
admob account list --table
```

### List Apps
```bash
admob app list accounts/pub-XXXXXXXXXXXXXXXX
```

### List Ad Units
```bash
admob ad-unit list accounts/pub-XXXXXXXXXXXXXXXX/apps/YYYYYYYYYYYY
```

### List Mediation Groups
```bash
admob mediation list accounts/pub-XXXXXXXXXXXXXXXX
```

### Revenue Reports
```bash
### Network Report
```bash
admob report network accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-01-01 --end-date 2024-01-31

# With custom dimensions and metrics
admob report network accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-01-01 --end-date 2024-01-31 --dimensions DATE,APP --metrics ESTIMATED_EARNINGS
```

### Mediation Report (Recommended for Revenue Tracking)
```bash
admob report mediation accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-01-01 --end-date 2024-01-31

# With custom dimensions and metrics
admob report mediation accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-01-01 --end-date 2024-01-31 --dimensions MONTH,AD_SOURCE --metrics ESTIMATED_EARNINGS
```

## Gemini CLI Skill Registration

The project includes a `SKILL.md` file in `.gemini/skills/admob-cli/` to enable AI agents to use this tool seamlessly.
