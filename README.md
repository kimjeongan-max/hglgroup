# HGL Group 홈페이지

서버 없이 돌아가는 정적(static) 웹사이트입니다. HTML/CSS/JS 파일만 있으면 되기 때문에
GitHub Pages 같은 무료 호스팅에 올릴 수 있습니다.

## 폴더 구조

```
index.html          홈
research.html       연구 분야
people.html         교수님 · 멤버 · 졸업생
publications.html   논문 목록 (연도별, 검색 가능)
contact.html        연락처
css/style.css       디자인 (색상은 맨 위 :root 에서 변경)
js/data.js          ★ 내용은 전부 여기서 수정 (멤버, 논문, 연구 분야, 연락처)
js/main.js          화면 그리는 코드 (보통 건드릴 필요 없음)
gallery.html        갤러리 (앨범별, 클릭하면 크게 보기)
images/             사진 (download-images.ps1 로 채움)
download-images.ps1 기존 사이트 사진 일괄 다운로드 스크립트 (Windows)
```

## 1. 사진 받아오기 (기존 호스팅 해지 전에 꼭!)

이 폴더에서 PowerShell을 열고 실행:

```
powershell -ExecutionPolicy Bypass -File .\download-images.ps1
```

또는 `download-images.bat`을 더블클릭해도 됩니다.

교수님 사진, 멤버 사진, 논문 TOC 그림, 연구 분야 그림, 갤러리 사진이 `images/` 아래로 저장됩니다.
사진이 없으면 이니셜(예: JAK)이나 저널 약어(예: JACS)가 대신 표시되니 깨지지는 않습니다.

## 2. 내 컴퓨터에서 미리보기

`index.html`을 더블클릭하면 브라우저에서 바로 열립니다.

## 3. 내용 수정하기

모두 `js/data.js` 한 파일에서 합니다. 메모장이나 VS Code로 열면 됩니다.

- **새 논문**: `PUBS` 배열 맨 위에 기존 항목 하나를 복사해서 붙이고 내용만 바꿉니다.
  홈 화면의 Recent publications는 위에서 3개가 자동으로 나옵니다.
- **새 멤버**: `MEMBERS`에 한 줄 추가, 사진은 `images/staff/`에 넣고 경로 입력.
- **졸업**: `MEMBERS`에서 지우고 `ALUMNI`에 추가.
- **갤러리**: 사진을 `images/gallery/`에 넣고 `GALLERY` 맨 위에 앨범 한 줄 추가 (첫 사진이 표지).

## 4. 무료로 배포하기 (GitHub Pages)

1. github.com 가입 → New repository (예: `hglgroup`) → Public
2. 이 폴더 안의 파일들을 그대로 업로드 (Add file → Upload files)
3. Settings → Pages → Branch: `main` / `(root)` → Save
4. 1–2분 뒤 `https://<아이디>.github.io/hglgroup/` 에서 열립니다.

### 기존 도메인(hglgroup.or.kr) 그대로 쓰기

1. Settings → Pages → Custom domain 에 `hglgroup.or.kr` 입력
2. 도메인 관리 업체(DNS 설정)에서
   - `A` 레코드 4개: 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
   - `www` 는 `CNAME` → `<아이디>.github.io`
3. DNS가 반영되면 Settings → Pages 에서 **Enforce HTTPS** 체크

도메인 등록비(연 단위, 보통 수만 원 이하)는 계속 들지만, 호스팅·유지보수 비용은 없어집니다.
도메인이 현재 제작업체 명의로 등록되어 있다면, 먼저 연구실 명의로 이전받아야 DNS를 바꿀 수 있습니다.

Netlify나 Cloudflare Pages에 폴더를 끌어다 놓는 방식으로 배포해도 됩니다.
