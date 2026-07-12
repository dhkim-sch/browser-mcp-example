# Playwright MCP 스크린샷 갤러리

Playwright MCP로 웹사이트 화면을 캡처하고, 저장한 이미지를 카드 형태로 보여주는 정적 갤러리입니다. 별도의 빌드 도구나 외부 라이브러리 없이 HTML, CSS, JavaScript만 사용합니다.

![스크린샷 갤러리 대표 이미지](./public/site-shots/openai-codex-docs-1365x768.png)

## 주요 기능

- Playwright MCP를 이용한 1365×768 데스크톱 화면 캡처
- 사이트명, URL, 캡처 날짜와 설명을 포함한 갤러리 카드
- 이미지 16:9 비율 유지
- 모바일 1열, 태블릿 2열, 데스크톱 3열 반응형 레이아웃
- 키보드 포커스와 이미지 대체 텍스트 지원
- 새 창으로 안전하게 원본 사이트 열기

## 현재 등록된 페이지

| 페이지 | URL | 이미지 |
| --- | --- | --- |
| OpenAI Codex 문서 | `https://developers.openai.com/codex` | `openai-codex-docs-1365x768.png` |
| Codex CLI | `https://learn.chatgpt.com/docs/codex/cli` | `openai-codex-cli-1365x768.png` |
| Codex IDE 확장 | `https://learn.chatgpt.com/docs/codex/ide` | `openai-codex-ide-1365x768.png` |

> `https://developers.openai.com/codex`는 캡처 시점에 `https://learn.chatgpt.com/docs`로 이동되었습니다.

## 프로젝트 구조

```text
browser-mcp-example/
├── index.html
├── styles.css
├── gallery.js
├── public/
│   └── site-shots/
│       ├── openai-codex-docs-1365x768.png
│       ├── openai-codex-cli-1365x768.png
│       └── openai-codex-ide-1365x768.png
├── prompts/
└── runtime-error-lab/
```

## 실행 방법

프로젝트 루트에서 다음 명령을 실행합니다.

```bash
python3 -m http.server 8001 --bind 127.0.0.1
```

브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:8001/
```

이 프로젝트에는 별도의 패키지 설치나 빌드 과정이 필요하지 않습니다.

## 새 캡처 추가 방법

1. Playwright MCP의 viewport를 1365×768로 설정합니다.
2. 대상 페이지를 열고 주요 콘텐츠가 표시될 때까지 기다립니다.
3. 화면을 가리는 팝업은 닫을 수 있는 경우에만 닫습니다.
4. 현재 viewport를 PNG로 캡처해 `public/site-shots/`에 저장합니다.
5. `gallery.js`의 `galleryItems` 배열에 사이트 정보를 추가합니다.

항목 형식은 다음과 같습니다.

```javascript
{
  name: "사이트 이름",
  url: "https://example.com",
  image: "./public/site-shots/example-1365x768.png",
  capturedAt: "YYYY-MM-DD",
  note: "사이트에 대한 한 줄 설명",
}
```

## 검증 방법

JavaScript 문법을 확인합니다.

```bash
node --check gallery.js
```

Chrome DevTools MCP에서는 다음 항목을 확인합니다.

- 모든 이미지 요청이 HTTP 200인지
- 갤러리 카드 수와 상단 캡처 수가 같은지
- 데스크톱에서 3열, 모바일에서 1열로 표시되는지
- 이미지가 16:9 비율을 유지하는지
- 가로 스크롤이 발생하지 않는지
- 콘솔 오류와 런타임 오류가 없는지

현재 갤러리는 1365×768 데스크톱과 390×844 모바일 viewport에서 검증되었습니다.

## 관련 실습

- `prompts/`: 브라우저 및 스크린샷 갤러리 실습 프롬프트
- `runtime-error-lab/`: Chrome DevTools MCP를 이용한 런타임 오류 디버깅 실습
