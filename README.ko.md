# AdMob CLI (한국어 가이드)

Google AdMob API를 CLI에서 편리하게 사용하기 위한 도구입니다. Gemini CLI의 Skills로 등록하여 AI가 AdMob 데이터를 직접 조회하게 할 수 있습니다.

## 주요 기능
- **기본 JSON 출력**: 별도 플래그 없이도 모든 명령어가 JSON 데이터를 반환하므로 AI 및 자동화 분석에 적합합니다.
- **테이블 보기**: 사람이 읽기 편하도록 `--table` 플래그를 사용하여 테이블 형식으로 출력할 수 있습니다.
- **통합 관리**: 계정, 앱, 광고 단위, 미디에이션, 수익 리포트 조회를 지원합니다.

## 설치

```bash
npm install -g admob-cli
```

## 인증 설정 (필수)

AdMob API를 사용하려면 Google Cloud Console에서 OAuth2 클라이언트를 생성해야 합니다.

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. **AdMob API** 활성화
3. **OAuth 동의 화면** 구성 (External 선택)
4. **사용자 인증 정보** > **OAuth 2.0 클라이언트 ID 만들기** (유형: Desktop Application)

### 1단계: Credentials 등록
```bash
admob auth setup
```
- 실행 후 터미널 안내에 따라 **Client ID**와 **Client Secret**을 입력하세요 (보안을 위해 Secret은 화면에 `*`로 표시됩니다).

### 2단계: 로그인 (OAuth2)
```bash
admob auth login
```
- 브라우저를 열 수 없는 환경(SSH 서버 등)에서는 `--headless` 플래그를 사용하여 수동으로 인증 코드를 입력할 수 있습니다:
```bash
admob auth login --headless
```

### 계정 목록 조회
```bash
admob account list
# 테이블 형식으로 보려면:
admob account list --table
```

### 앱 목록 및 생성
```bash
# 목록 조회
admob app list accounts/pub-XXXXXXXXXXXXXXXX

# 신규 앱 등록 (수동)
admob app create accounts/pub-XXXXXXXXXXXXXXXX --platform ANDROID --name "나의 멋진 앱"
```

### 광고 단위 목록 및 생성
```bash
# 목록 조회
admob ad-unit list accounts/pub-XXXXXXXXXXXXXXXX/apps/YYYYYYYYYYYY

# 전면 광고 단위 생성
admob ad-unit create accounts/pub-XXXXXXXXXXXXXXXX/apps/YYYYYYYYYYYY --format INTERSTITIAL --name "전면 광고 1"
# 지원 형식: BANNER, INTERSTITIAL, REWARDED, REWARDED_INTERSTITIAL, NATIVE, APP_OPEN
```

### 미디에이션 그룹 조회
```bash
admob mediation list accounts/pub-XXXXXXXXXXXXXXXX
```

### 네트워크 리포트
```bash
admob report network accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-03-01 --end-date 2024-03-15

# 디멘션과 메트릭 직접 지정
admob report network accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-03-01 --end-date 2024-03-15 --dimensions DATE,APP --metrics ESTIMATED_EARNINGS
```

### 미디에이션 리포트 (실제 수익 확인 권장)
```bash
admob report mediation accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-03-01 --end-date 2024-03-15

# 디멘션과 메트릭 직접 지정
admob report mediation accounts/pub-XXXXXXXXXXXXXXXX --start-date 2024-03-01 --end-date 2024-03-15 --dimensions MONTH,AD_SOURCE --metrics ESTIMATED_EARNINGS
```

## Gemini CLI Skill 등록

이 프로젝트는 `.gemini/skills/admob-cli/SKILL.md` 파일을 포함하고 있어 Gemini CLI에서 즉시 스킬로 활용 가능합니다.
