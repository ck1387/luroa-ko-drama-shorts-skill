# luroa-ko-drama-shorts-skill

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

한국어 9:16 숏폼 드라마, 애니메이션 에피소드, 3D 카툰, 유튜브 쇼츠 멀티샷 스토리보드를 자동 설계하고 Luroa의 OpenAPI 3.1 REST 및 Streamable HTTP Remote MCP(`/api/mcp`)로 연결하는 AI 코딩 에이전트 스킬입니다. (Claude Code, Codex CLI, Gemini CLI, Cursor 지원)

## 주요 기능 (Core Workflows)

- **한국어 세로 숏폼 드라마 ([AI 드라마 만들기](https://luroa.ai/ko/ai-drama-video-generator))**: 9:16 화면비, 4~15초 MiniMax H3 네이티브 대사·효과음 컷 구성 및 씬 간 연속성(First & Last Frame / Video Extender) 검증
- **애니메이션 시리즈 ([AI anime series generator](https://luroa.ai/ai-anime-episode-generator))**: GPT Image 2.6(1K/2K/4K) 캐릭터 시트와 GPT Image 2.5 일관성 편집을 거친 다중 컷 에피소드 구성
- **3D 카툰 & 쇼츠 ([3D cartoon video generator](https://luroa.ai/ai-3d-cartoon-video-generator) · [AI video generator for YouTube Shorts](https://luroa.ai/ai-video-generator-for-youtube-shorts))**: 8개 화면비 검증 및 원클릭 Animate with Sound 워크플로우 페이로드 생성

## 빠른 시작 (Quick Start)

```bash
# 단위 테스트
node scripts/plan-drama-shots.mjs --self-test

# 9:16 한국어 AI 드라마 3컷 스토리보드 JSON 생성
node scripts/plan-drama-shots.mjs --ratio 9:16 --duration 10 --shots 3 --topic "빗속 서울 옥상 재회"
```

## 공식 명세 및 링크 (Official Specs)

- **한국어 드라마 워크플로우**: [AI 드라마 만들기](https://luroa.ai/ko/ai-drama-video-generator)
- **애니메이션 시리즈**: [AI anime series generator](https://luroa.ai/ai-anime-episode-generator)
- **3D 카툰 영상**: [3D cartoon video generator](https://luroa.ai/ai-3d-cartoon-video-generator)
- **유튜브 쇼츠**: [AI video generator for YouTube Shorts](https://luroa.ai/ai-video-generator-for-youtube-shorts)
- **Studio Home**: https://luroa.ai/
- **Remote MCP**: https://luroa.ai/api/mcp
- **OpenAPI 3.1**: https://luroa.ai/api/v1/openapi.json
- **Pricing (Markdown)**: https://luroa.ai/pricing.md
- **LLM Docs Index**: https://luroa.ai/llms.txt

## License

MIT — Luroa Studio (`support@luroa.ai`)
