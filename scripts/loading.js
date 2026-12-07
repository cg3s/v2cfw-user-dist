(() => {
  // The initial document can show this while the app and its catalogs load.
  const loadingLabels = {
    'zh-CN': '加载中…',
    'zh-TW': '載入中…',
    'en-US': 'Loading…',
    'ja-JP': '読み込み中…',
    'pt-BR': 'Carregando…',
    'id-ID': 'Memuat…',
    'fa-IR': 'در حال بارگذاری…',
    'bn-BD': 'লোড হচ্ছে…',
  };
  const themePreferences = ['auto', 'light', 'dark'];

  const mount = () => {
    const root = document.getElementById('root');
    if (!root) return false;
    if (root.firstElementChild || root.textContent.trim()) return true;

    let savedLocale;
    let savedTheme;
    try {
      savedLocale = localStorage.getItem('umi_locale');
      const currentTheme = localStorage.getItem('v2cfw.theme');
      // Match the application's fallback to preferences saved by older releases.
      savedTheme = themePreferences.includes(currentTheme)
        ? currentTheme
        : localStorage.getItem('xboard.theme');
    } catch {
      // Use browser and site defaults when storage is unavailable.
    }
    const requestedLocale = savedLocale || navigator.language;
    const locale = Object.hasOwn(loadingLabels, requestedLocale)
      ? requestedLocale
      : 'zh-CN';
    const siteTheme = window.settings?.theme;
    const sitePreference =
      siteTheme?.auto === false ? siteTheme.sidebar : 'auto';
    const preference = themePreferences.includes(savedTheme)
      ? savedTheme
      : sitePreference;
    const dark =
      preference === 'dark' ||
      (preference === 'auto' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';

    root.innerHTML = `
      <div id="v2cfw-bootstrap-loading">
        <style>
          html[data-theme='light'],
          html[data-theme='light'] body {
            background: #f6f8fc;
          }

          html[data-theme='dark'],
          html[data-theme='dark'] body {
            background: #090b10;
          }

          #v2cfw-bootstrap-loading {
            --layout: #f6f8fc;
            --text: rgba(15, 23, 42, 0.88);
            --track: rgba(15, 23, 42, 0.12);
            --indicator: #3b5bff;
            position: fixed;
            inset: 0;
            display: grid;
            place-items: center;
            padding: 20px;
            background: var(--layout);
            color: var(--text);
            font: 14px/1.5 system-ui, sans-serif;
          }

          #v2cfw-bootstrap-loading[data-theme='dark'] {
            --layout: #090b10;
            --text: rgba(241, 245, 249, 0.88);
            --track: rgba(255, 255, 255, 0.18);
            --indicator: #4f6ef7;
          }

          #v2cfw-bootstrap-loading [role='status'] {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          #v2cfw-bootstrap-loading .bootstrap-spinner {
            box-sizing: border-box;
            flex: none;
            width: 18px;
            height: 18px;
            border: 2px solid var(--track);
            border-top-color: var(--indicator);
            border-radius: 50%;
            animation: v2cfw-bootstrap-spin 750ms linear infinite;
          }

          @keyframes v2cfw-bootstrap-spin {
            to { transform: rotate(360deg); }
          }

          @media (prefers-reduced-motion: reduce) {
            #v2cfw-bootstrap-loading .bootstrap-spinner {
              animation: none;
            }
          }
        </style>
        <div role="status">
          <span class="bootstrap-spinner" aria-hidden="true"></span>
          <span class="bootstrap-label"></span>
        </div>
      </div>
    `;
    const placeholder = root.querySelector('#v2cfw-bootstrap-loading');
    placeholder.dataset.theme = dark ? 'dark' : 'light';
    placeholder.lang = locale;
    placeholder.dir = locale === 'fa-IR' ? 'rtl' : 'ltr';
    placeholder.querySelector('.bootstrap-label').textContent =
      loadingLabels[locale];
    return true;
  };

  if (mount() || document.readyState !== 'loading') return;
  const observer = new MutationObserver(() => {
    if (mount()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => observer.disconnect(), {
    once: true,
  });
})();
