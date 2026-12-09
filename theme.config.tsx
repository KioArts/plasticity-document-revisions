import React from "react";
import { useRouter } from "next/router";
import { DocsThemeConfig, useConfig } from "nextra-theme-docs";

// Import your custom components here
import Hero from "./components/Hero.jsx";
import FeatureGrid from "./components/FeatureGrid.jsx";
import ResourceSection from "./components/ResourceSection.jsx";
import HeadBannerThumbnail from './components/HeadBannerThumbnail';
import CommandReference from "./components/CommandReference";

const config: DocsThemeConfig = {
  logo: (
    <>
      <div style={{ fontWeight: 800 }}>Plasticity</div>&nbsp;Manual
    </>
  ),

  // darkMode: true,

  nextThemes: {
    defaultTheme: "dark",
    forcedTheme: "dark",
  },

  themeSwitch: { component: null,}, // removes theme dropdown from header

  // REGISTER CUSTOM MDX COMPONENTS HERE
  components: {
    Hero,
    FeatureGrid,
    ResourceSection,
    HeadBannerThumbnail,
    CommandReference

  },

  footer: {
    text: (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div>
          <a href="/en">English</a>
          <span> | </span>
          <a href="/de">Deutsch</a>
          <span> | </span>
          <a href="/ja">日本語</a>
        </div>
        <div>
          © Copyright {new Date().getFullYear()}. All rights reserved.
        </div>
      </div>
    ),
  },

  sidebar: {
    toggleButton: true,
    defaultMenuCollapseLevel: 1,
    autoCollapse: true,
  },
  navigation: {
    prev: false,
    next: false,
  },
  docsRepositoryBase:
    "https://github.com/KioArts/plasticity-document-revisions",

  project: {
    link: "https://github.com/KioArts/plasticity-document-revisions",
  },

  editLink: {
    text: <></>,
  },

  feedback: {
    content: () => {
      const { locale } = useRouter();
      const text = {
        en: "Need help or found an issue?",
        de: "Brauchen Sie Hilfe oder haben Sie ein Problem gefunden?",
        ja: "ヘルプが必要ですか、それとも問題を見つけましたか？",
      };
      return <>{text[locale] || text.en}</>;
    },
    useLink: () => {
      const { locale, defaultLocale} = useRouter();
      return locale === defaultLocale ? "/support" : '/${locale}support';
    },
  },

  gitTimestamp: ({ timestamp }) => (
    <span>Last updated on {timestamp.toLocaleDateString()}</span>
  ),

  search: {
    placeholder: () => {
      const router = useRouter();
      const { locale } = router;
      const translations = {
        en: "Search documentation...",
        de: "Dokumentation durchsuchen...",
        ja: "ドキュメントを検索...",
      };

      return translations[locale] || translations.en;
    },
  },

  useNextSeoProps() {
    const { asPath } = useRouter();
    if (asPath !== "/" && asPath !== "/ja" && asPath !== "/en") {
      return {
        titleTemplate: "%s - Plasticity Manual",
      };
    }
  },

  head: () => {
    const { asPath, defaultLocale, locale } = useRouter();
    const { frontMatter } = useConfig();

    const url =
      "https://doc.plasticity.xyz" +
      (defaultLocale === locale ? asPath : `/${locale}${asPath}`);

    return (
      <>
        <meta property="og:site_name" content="Plasticity Manual" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@getPlasticity" />
        <meta
          name="google-site-verification"
          content="ykdvE9_snpoWuN4a2jZLtDiMPanzLK4Dwr4SriOYvXI"
        />
      </>
    );
  },
};

export default config;
