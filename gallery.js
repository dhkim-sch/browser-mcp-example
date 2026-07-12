const galleryItems = [
  {
    name: "OpenAI Codex 문서",
    url: "https://developers.openai.com/codex",
    image: "./public/site-shots/openai-codex-docs-1365x768.png",
    capturedAt: "2026-07-12",
    note: "Codex 문서 URL에서 이동된 ChatGPT Learn 문서 홈 화면입니다.",
  },
  {
    name: "Codex CLI",
    url: "https://learn.chatgpt.com/docs/codex/cli",
    image: "./public/site-shots/openai-codex-cli-1365x768.png",
    capturedAt: "2026-07-12",
    note: "터미널에서 Codex를 설치하고 사용하는 방법을 소개하는 문서입니다.",
  },
  {
    name: "Codex IDE 확장",
    url: "https://learn.chatgpt.com/docs/codex/ide",
    image: "./public/site-shots/openai-codex-ide-1365x768.png",
    capturedAt: "2026-07-12",
    note: "에디터의 코드 문맥을 활용하는 Codex IDE 확장 소개 문서입니다.",
  },
];

const galleryGrid = document.querySelector("[data-gallery-grid]");
const galleryCount = document.querySelector("[data-gallery-count]");

function formatCaptureDate(date) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function createGalleryCard(item) {
  const host = new URL(item.url).hostname;

  return `
    <article class="gallery-card">
      <a
        class="gallery-card__media-link"
        href="${item.url}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${item.name} 원본 사이트 열기"
      >
        <img
          class="gallery-card__image"
          src="${item.image}"
          alt="${item.name}의 ${item.capturedAt} 데스크톱 화면 캡처"
          width="1365"
          height="768"
        />
      </a>
      <div class="gallery-card__body">
        <div class="gallery-card__meta">
          <span class="gallery-card__host">${host}</span>
          <time class="gallery-card__date" datetime="${item.capturedAt}">
            ${formatCaptureDate(item.capturedAt)}
          </time>
        </div>
        <h3 class="gallery-card__title">
          <a
            class="gallery-card__title-link"
            href="${item.url}"
            target="_blank"
            rel="noopener noreferrer"
          >${item.name}</a>
        </h3>
        <p class="gallery-card__note">${item.note}</p>
        <a
          class="gallery-card__url"
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
        >${item.url}</a>
      </div>
    </article>
  `;
}

galleryGrid.innerHTML = galleryItems.map(createGalleryCard).join("");
galleryCount.textContent = galleryItems.length;
