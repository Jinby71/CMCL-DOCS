import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'CraftMC Launcher',
  description: 'CraftMC Launcher 使用文档：功能说明、模组加载器与常见问题。',
  lang: 'zh-CN',
  lastUpdated: true,

  head: [
    ['meta', { property: 'og:title', content: 'CraftMC Launcher 文档' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'CraftMC Launcher 使用文档：功能说明、模组加载器与常见问题。',
      },
    ],
  ],

  themeConfig: {
    search: false,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Jinby71/CraftMC-Launcher' },
    ],

    nav: [
      { text: '简介', link: '/intro' },
      { text: '快速开始', link: '/getting-started' },
      { text: '功能总览', link: '/features' },
      { text: '常见问题', link: '/faq' },
      {
        text: '开发者',
        items: [
          { text: '环境配置', link: '/dev/environment' },
          { text: '项目结构', link: '/dev/structure' },
        ],
      },
    ],

    sidebar: [
      { text: '项目简介', link: '/intro' },
      {
        text: '使用文档',
        items: [
          { text: '快速开始', link: '/getting-started' },
          { text: '模组加载器', link: '/loaders' },
          { text: '功能总览', link: '/features' },
          { text: '常见问题', link: '/faq' },
        ],
      },
      {
        text: '开发者',
        items: [
          { text: '环境配置', link: '/dev/environment' },
          { text: '项目结构', link: '/dev/structure' },
        ],
      },
      {
        text: '关于',
        items: [
          { text: '关于与联系', link: '/about' },
          { text: '许可证', link: '/license' },
        ],
      },
    ],

    footer: {
      message: '本站文档遵循 MIT 协议开源，CraftMC Launcher 遵循 GPLv3',
      copyright: '© 2026 CraftMC Launcher 项目文档',
    },

    docFooter: { prev: '上一页', next: '下一页' },
    outline: { label: '页面导航', level: [2, 3] },
    lastUpdated: { text: '最后更新于' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})
