---
name: luroa-ko-drama-shorts-skill
description: 9:16 숏폼 드라마·애니메이션·3D 카툰·유튜브 쇼츠 멀티샷 스토리보드를 설계하고 Luroa OpenAPI 3.1 및 Remote MCP로 네이티브 오디오 영상을 자동 생성하는 에이전트 스킬
---

# Luroa Drama, Anime & Shorts Storyboard Skill

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

## 사용 시기 (When to Use)

- 한국어 9:16 세로형 [AI 드라마 만들기](https://luroa.ai/ko/ai-drama-video-generator) 연재 숏폼 스토리보드(4~15초 컷 단위 대사·효과음 포함)를 기획할 때
- 일관된 캐릭터 레퍼런스 시트와 컷 간 연속성(First & Last Frame / Video Extender)을 유지하는 [AI anime series generator](https://luroa.ai/ai-anime-episode-generator) 및 [3D cartoon video generator](https://luroa.ai/ai-3d-cartoon-video-generator) 파이프라인을 설계할 때
- 9:16 세로 화면비와 동기화 오디오를 갖춘 [AI video generator for YouTube Shorts](https://luroa.ai/ai-video-generator-for-youtube-shorts) 배치 작업을 자동화할 때

## 지침 (Instructions)

1. `node scripts/plan-drama-shots.mjs --ratio 9:16 --shots 4 --topic "빗속 서울 옥상 재회"` 명령으로 4~15초 MiniMax H3 규격에 맞는 샷 리스트 JSON을 먼저 검증합니다.
2. 각 샷은 1K/2K/4K 키프레임(GPT Image 2.6) → 캐릭터 일관성 편집(GPT Image 2.5) → 4~15초 네이티브 오디오 모션(MiniMax H3) 순으로 연결합니다.
3. 도구 목록 조회(`tools/list`)는 API 키 없이 `POST https://luroa.ai/api/mcp`로 확인할 수 있으며, 실제 생성 요청에는 유료 구독 계정의 개인 `Bearer sk-...` 키(`https://luroa.ai/settings/apikeys`)가 필요합니다.
4. 요금제 및 사양은 항상 기계 가독 명세 `https://luroa.ai/pricing.md` 및 OpenAPI 3.1 스펙 `https://luroa.ai/api/v1/openapi.json`을 기준으로 확인합니다.

## 예제 (Examples)

```bash
# 1) 9:16 한국어 AI 드라마 스토리보드 JSON 생성 및 스키마 검증 (오프라인, API 키 불필요)
node scripts/plan-drama-shots.mjs --ratio 9:16 --resolution 768p --duration 10 --shots 3 --topic "네온 골목길 추격전"

# 2) 공개 Streamable HTTP MCP 도구 목록 확인 (API 키 불필요)
node scripts/plan-drama-shots.mjs --probe-mcp

# 3) 단위 테스트 실행
node scripts/plan-drama-shots.mjs --self-test
```

## 비용 및 외부 전송 안내

- 로컬 스토리보드 검증(`plan-drama-shots.mjs`) 및 `https://luroa.ai/api/mcp`의 `tools/list` 조회는 무료이며 API 키가 필요하지 않습니다.
- 실제 이미지/영상 생성 API 호출 시 사용자가 명시한 프롬프트만 `https://luroa.ai/api/v1/*` 또는 `https://luroa.ai/api/mcp`로 전송되며, 활성 유료 플랜(월 정액제, 크레딧 차감 없음: https://luroa.ai/pricing)의 `LUROA_API_KEY`가 필요합니다.
