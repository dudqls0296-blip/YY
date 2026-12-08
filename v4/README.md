# ASHEN THRONE — 졸업작품 최종 발표 홈페이지 (v4)

기존 V3 발표 사이트(`../index.html`)는 그대로 두고, 교수님 발표 양식에 맞춘 버전을 이 폴더에 새로 만들었습니다.

## 실행
- `YY/발표_시작_최종.bat` 또는 `v4/index.html` (Chrome / Edge, 인터넷 없이도 동작 — 한글 웹폰트만 없으면 맑은 고딕으로 표시)
- `../media`, `../fonts` 를 같이 쓰므로 YY 폴더 안에서 실행해야 합니다.

## 조작 (V3와 동일한 방식)
**볼륨:** 상단 바 슬라이더 · `-` / `+` 키 · `0` 음소거 · 영상 자체 컨트롤로 바꿔도 전체 볼륨에 반영 · BGM 버튼은 배경음악 켜기/끄기
**영상:** 모든 메인 영상에 재생 · 탐색 · 볼륨 컨트롤, `K` 재생/일시정지
아무 키 → 타이틀 메뉴 · → / PageDown / Space 다음 · ← / PageUp 이전 · **N 발표 대본(한 줄)** · M 챕터 목록 · F 전체 화면 · S 사운드 · Esc 타이틀
디자인은 V3(`../v3.css`)를 그대로 쓰고, 부팅 로딩 → PRESS ANY BUTTON → 챕터 카드 → 로딩(중간평가 → 현재) 흐름도 V3와 같습니다.
대본은 `v4.js` 맨 위 `NOTES` 에서 바로 고칠 수 있습니다.

## 구성 (양식 순서 그대로)
타이틀 · 발표 순서 · 01 주제(+트레일러 · 플레이어 · 보스) · 02 선정 이유 · 03 유사 작업 조사 · 04 디렉션 · 05 디테일 · 06 프로토타입 · 로딩 · 07 발전 내용(전체 · A 보스 · A 12패턴 · B 2페이즈 · C 그로기·처형 · D 화톳불 저장 · D 엔딩 · E UI · F 사운드) · 08 나만의 철칙 · 마무리 (23장면) — 전체 트레일러는 01 주제에서 한 번만 나옵니다

## 제출물
- `submit/ASHEN_THRONE_작업소개_김영빈.pdf` — 이 홈페이지를 그대로 PDF로 뽑은 것 (16쪽, 각 장면 캡처, 1920×1080). 단독 업로드용.
- `submit/제출용_유니티_압축.bat` — YB_S 를 Library · Temp · Logs · Recordings · .git 등을 빼고 바탕화면에 zip 으로 압축.
- 기획서(NotebookLM 보고서), 로그 파일(log###.md)은 직접 준비.

## 수치 출처
YB_S 소스 (PlayerController / StaminaSystem / BossController 등)와 README, git 기록(10/22 "예심 완성" 커밋) 기준.

## 영상 출처
- `media/trailer.mp4` — 바탕화면 ASHEN_THRONE_Trailer_1440p.mp4 (1600px로 줄임, 소리 포함)
- `media/v_p2_trailer.mp4` — 트레일러 54~70초 (2페이즈 각성), `media/v_bonfire_trailer.mp4` — 트레일러 70.5~82.5초 (화톳불), 둘 다 소리 포함
- `media/v_exec_clean.mp4` — Recordings/ashen_20261201_072827 의 1.9~5.5초 (그로기 → 찌르기 → 뽑기만, 0.7배 슬로우)
- `media/patterns/p01~p12.mp4` — ../media/boss_full.mp4 에서 화면 상단 패턴 배너 기준으로 자름 (10월 빌드 · 이전 보스 외형).
  새 보스로 다시 찍으면 F3/F4 + Home 녹화본을 같은 이름(p01.mp4 …)으로 덮어쓰면 그대로 바뀝니다.
- 트레일러 · 2페이즈 컷신 장면은 소리가 켜진 채 재생됩니다.
- `media/v_ui_ingame.mp4` — Recordings/ashen_20261201_005101 의 67~80초 + 95~111초 (실제 HUD 적용 화면)
- `media/ui_board.jpg` — Assets/Resources/UI/HUD 아트 시트를 한 장으로 모은 것
- `media/v_sound_ingame.mp4` — Recordings/ashen_20261201_071607 의 12~52초 + 같은 이름 wav (실제 게임 녹음)
- 2026-12-09 직접 녹화 (Unity 플레이 + Home 녹화):
  - `media/v_exec_new.mp4` — Recordings/ashen_20261209_024126 (F5 그로기 → J 처형 — 무릎 한 번만 꿇고 곧장 일어섬)
  - `media/v_bonfire_rest.mp4` — Recordings/ashen_20261209_021443 (보스 처치 후 잿불에서 E → ASHES REKINDLED → 회복·저장)
  - `media/v_ending.mp4` — Recordings/ashen_20261209_051017 (문틈으로 성 안에 들어가 사라짐 → 카메라가 문틈으로 다가가는 에필로그 컷신 → 여정의 끝)
