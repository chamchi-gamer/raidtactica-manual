# Raid Tactica | The Field Manual

레이드 택티카 공식 세계관·공략 도감용 정적 웹사이트 소스입니다.
A bilingual, static field manual for Raid Tactica, designed for GitHub Pages.

## GitHub Pages 게시 방법

1. 기존 저장소의 소스와 설정을 백업하거나 새 브랜치를 만듭니다.
2. ZIP을 풀고, 기존 Pages 게시 디렉터리(저장소 루트 또는 `docs/`)에 파일을 복사합니다. 게시 디렉터리 바로 아래에 `index.html`이 있어야 합니다.
3. 이전 사이트 파일만 교체합니다. 같은 저장소에 있는 다른 프로젝트 파일은 삭제하지 마세요. 사용하지 않는 이전 로고·아이콘·아트는 제거할 수 있습니다.
4. GitHub에 커밋하고 푸시합니다.
5. 저장소의 Settings → Pages 설정에서 올바른 브랜치 및 게시 디렉터리를 선택했는지 확인하세요.

빌드, 외부 패키지, API 키가 필요하지 않습니다. 모든 경로는 상대 경로이며, `.nojekyll` 파일을 포함합니다.

## 로컬 확인 / Local preview

ZIP을 푼 디렉터리에서:

```sh
python -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다.

Node.js를 이용한 데이터·경로·렌더링 스모크 테스트:

```sh
node scripts/check-site.cjs
```

## v0.11 — Raid Tactica update (2026-12-31)

- 새 영문·한글 로고와 타이틀 화면 컨셉, 브라우저 제목, 안내 문구 적용.
- 클래스 명칭 Ranger로 통일. 한국어는 기존 번역인 사냥꾼 유지.
- Aurelion, Crownlands, Arden, 대재앙, Council of Nine과 최신 세계관 연혁 반영.
- 원정 및 레이드 전용 메뉴, D01–D04와 R01의 개별 페이지, 던전 입장 컨셉아트, 캠페인 진행 흐름 추가.
- 본편 계획 12개 던전과 3개 레이드, 4개 던전마다 레이드 해금, 던전 최대 5인 및 레이드 최대 10인 구조.
- D01 녹색 등급 장비만 보상, D04 제한적 상위 희귀도 획득 기회 등 공개 가능한 범위의 보상 안내.
- 기존 한영 선택, 클래스·종족·팩션 도감, 인물 기록, 갤러리와 고전 판타지 매뉴얼 디자인 유지.
- `#class-hunter`와 기존 언어 저장값은 이전 방문자의 호환을 위해 유지하되, 표시 클래스 이름은 Ranger로 통일.
- R01의 이름 **The Hollow Regent / 공허한 섭정**은 최신 컨셉 화면에서 확인한 작업 명칭입니다. 최종 보스 구성·내부 반전은 공개하지 않았고, 아직 공개되지 않은 D05–D12, R02–R03의 세부 내용도 만들지 않았습니다.
- 게임 수치·콘텐츠는 제작 중 변경될 수 있습니다. 내부 기획 원문은 포함하지 않습니다.

## 주요 파일 / Source map

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and metadata |
| `style.css` | Responsive field-manual design |
| `app.js` | Navigation, rendering, language switching, lightbox |
| `content.js` | World chronicle, races and art data |
| `public.js`, `codex.js` | Class, lineage and talent compendium |
| `factions.js` | Faction records |
| `campaign.js` | Dungeon and raid chapter data |
| `assets/` | Local illustrations, logos and icons |
| `scripts/check-site.cjs` | Bilingual data and DOM-shim rendering smoke test |

## Direct links

`#world`, `#factions`, `#races`, `#classes`, `#expeditions`, `#figures`, `#art`, `#class-ranger`, `#expedition-d01`–`#expedition-d04`, `#expedition-r01`.

English is the default; select 한국어 in the header. The selected language is saved in the browser when storage is available.
