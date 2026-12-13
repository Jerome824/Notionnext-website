/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      :root {
        --lakers-purple: #461d6e;
        --lakers-purple-deep: #2a1042;
        --lakers-gold: #fdb927;
        --lakers-gold-deep: #b45309;
        --purple-50: #f7f3fc;
        --purple-100: #ede5f8;
        --purple-200: #dbc9f2;
        --purple-300: #c49bf2;
        --purple-400: #a26be2;
        --purple-500: #7e41c7;
        --purple-600: #632d9b;
        --purple-700: #461d6e;
        --purple-800: #351454;
        --purple-900: #2a1042;
        --purple-950: #180729;
        --sc-canvas: #faf7f2;
        --sc-surface: #ffffff;
        --sc-surface-alt: #f3efe6;
        --sc-footer-bg: #f5f2eb;
        --sc-line: #e6e1d5;
        --sc-ink: #1b1917;
        --sc-ink-soft: #635f56;
        --sc-ink-muted: #726c62;
        --sc-dark-canvas: #0e0d12;
        --sc-dark-surface: #16141c;
        --sc-dark-line: #2a2633;
        --sc-dark-ink: #e7e5e4;
        --sc-dark-ink-soft: #a8a29e;
        --sc-dark-gold: #eab949;
        --sc-dark-purple: #c49bf2;
      }

      /* 底色 */
      body {
        background-color: var(--sc-canvas);
        color: var(--sc-ink);
      }
      .dark body {
        background-color: var(--sc-dark-canvas);
        color: var(--sc-dark-ink);
      }

      #theme-matery ::selection {
        background-color: var(--purple-100);
        color: var(--purple-900);
      }

      .dark #theme-matery ::selection {
        background-color: var(--purple-700);
        color: var(--sc-dark-gold);
      }

      #theme-matery :focus-visible {
        outline: 2px solid var(--purple-700);
        outline-offset: 2px;
      }

      .dark #theme-matery :focus-visible {
        outline-color: var(--sc-dark-gold);
      }

      /* 横向平滑滚动轨道：隐藏原生滚动条，由下方自定义紫金滚动条同步控制 */
      .matery-h-track {
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      .matery-h-track::-webkit-scrollbar {
        display: none;
      }

      #theme-matery h1,
      #theme-matery h2,
      #theme-matery h3,
      #theme-matery .editorial-display {
        font-family: 'Newsreader', 'Noto Serif SC', Georgia, serif;
        font-optical-sizing: auto;
        text-wrap: balance;
      }

      #theme-matery h1 {
        letter-spacing: -0.025em;
        line-height: 1.15;
      }

      #theme-matery h2,
      #theme-matery h3 {
        letter-spacing: -0.015em;
        line-height: 1.25;
      }

      #theme-matery p,
      #theme-matery li,
      #notion-article .notion-text {
        text-wrap: pretty;
      }

      #notion-article p,
      #notion-article .notion-text {
        max-width: 65ch;
        font-size: 1.05rem;
        line-height: 1.62;
      }

      #notion-article blockquote {
        hanging-punctuation: first allow-end;
      }

      #theme-matery .tabular-nums,
      #theme-matery time,
      #theme-matery table {
        font-variant-numeric: tabular-nums;
      }

      #theme-matery .menu-link {
        position: relative;
        transition: color 0.2s ease;
      }

      #theme-matery .menu-link::after {
        content: '';
        position: absolute;
        left: 0.5rem;
        right: 1rem;
        bottom: 0;
        height: 2px;
        background: #fdb927;
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.22s ease;
      }

      #theme-matery .menu-link:hover::after {
        transform: scaleX(1);
      }

      /* 设置了从上到下的渐变黑色，保证火山湖大图文字清晰 */
      #theme-matery .header-cover::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          to bottom,
          rgba(16, 12, 24, 0.52) 0%,
          rgba(16, 12, 24, 0.22) 25%,
          rgba(16, 12, 24, 0.25) 65%,
          rgba(16, 12, 24, 0.62) 100%
        );
      }

      /* 自定义滚动条 */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background-color: #461d6e;
        border-radius: 999px;
      }

      * {
        scrollbar-width: thin;
        scrollbar-color: #461d6e transparent;
      }

      @media (prefers-reduced-motion: reduce) {
        #theme-matery *,
        #theme-matery *::before,
        #theme-matery *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }

      ${themeConsoleStyle('matery', CONFIG)}
  `}</style>
  )
}

export { Style }
