# 공용 ★ 선생님 수업 노트 (`shared-teacher-notes.json`)

`에펙 기능 · Ps/Pr 비교 사전`의 `수업 메모` 탭에서 **★ 선생님 수업** 칩을 골랐을 때 모두에게 똑같이 보이는 공용 메모 파일이다.
가입·서버 없이 GitHub Pages가 정적으로 내려 주는 JSON 한 개이며, 앱은 열릴 때와 `수업 메모`에 들어갈 때
`./shared-teacher-notes.json`을 `cache: 'no-store'`로 읽는다. 파일이 없거나 네트워크가 안 되면 조용히 빈 목록으로 두고
각자 기기의 로컬 메모만 정상 동작한다.

- 파일 위치: `repo-work/notion-clock/ae-guide/shared-teacher-notes.json`
- 사진 폴더(상대 경로를 쓸 때): `repo-work/notion-clock/ae-guide/shared-photos/`
- 공개 URL: `https://tmfql7418-lang.github.io/notion-clock/ae-guide/shared-teacher-notes.json`

## 형식

```json
{
  "updatedAt": "2026-12-22",
  "notes": [
    {
      "id": "2026-12-22-keyframe-basics",
      "date": "2026-12-22",
      "title": "키프레임 기초",
      "body": "여러 줄 메모. 줄바꿈은 \\n 으로 넣는다.",
      "isTeacher": true,
      "shared": true,
      "images": [
        { "id": "img-01", "name": "타임라인.png", "url": "./shared-photos/2026-12-22-timeline.png", "w": 1280, "h": 720 }
      ]
    }
  ]
}
```

- `id`(필수, 고유), `date`(필수, `YYYY-MM-DD`), `title`, `body`, `isTeacher: true`, `shared: true`
- `images[].url`: `./shared-photos/xxx.jpg` 같은 **상대 경로**(이 JSON 위치 기준) 또는 `https://...` **절대 URL** 모두 가능
- `images[].w`, `images[].h`는 선택(넣으면 미리 자리를 잡아 화면이 덜 튄다)
- `links`는 선택: 수업 메모를 펼쳤을 때 본문 아래에 사전 바로가기 한 줄로 보인다. `[{ "id": "<NODE id>", "label": "표시명" }]` 형식이고, `id`가 앱 `DATA`의 항목과 맞을 때만 보인다.
- 앱에서 공용 노트는 읽기 전용으로 표시된다: `공유` 배지가 붙고, 길게 누르기·우클릭 메뉴(수정·삭제)와 별표 해제가 없다.
  `내 자료` 칩에는 나타나지 않으며, 같은 `id`의 로컬 메모가 있으면 로컬 메모가 우선한다.
- 수정·반영 후 커밋·푸시하면 GitHub Pages 배포가 끝난 뒤 방문자 화면에 바로 최신 내용이 보인다.
