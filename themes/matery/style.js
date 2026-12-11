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
        --sc-dark-ink: #e7e5e4;
        --sc-dark-ink-soft: #a8a29e;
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
        background-color: #ebd6ca;
        color: #1b1917;
      }

      .dark #theme-matery ::selection {
        background-color: #461d6e;
        color: #fdb927;
      }

      #theme-matery :focus-visible {
        outline: 2px solid #461d6e;
        outline-offset: 2px;
      }

      .dark #theme-matery :focus-visible {
        outline-color: #fdb927;
      }

      #theme-matery h1,
      #theme-matery h2,
      #theme-matery .editorial-display {
        font-family: 'Newsreader', 'Noto Serif SC', Georgia, serif;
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
