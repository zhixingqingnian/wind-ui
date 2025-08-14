import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: "zh-cn",
  title: "Wind UI",
  description: "基于vue3，面向开发者的组件库",
  head: [["link", { rel: "icon", href: "/logo.svg" }]],
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: " 首页", link: "/" },
      { text: "指南", link: "/guide/design", activeMatch: "/guide/" },
      { text: "组件", link: "/components/overview", activeMatch: "/components/" },
    ],
    sidebar: {
      "/components/": [
        {
          text: "Overview 组件总览",
          items: [{ text: "Overview 组件总览", link: "/components/overview" }],
        },
        {
          text: "Basic 基础组件",
          items: [{ text: "Button 按钮", link: "/components/button" }],
        },
      ],
      "/guide/": [
        {
          text: "基础",
          items: [{ text: "设计", link: "/guide/design" }],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/vuejs/vitepress" }],
  },
});
