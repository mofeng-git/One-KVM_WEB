import { defineConfig } from 'vitepress'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

const zhNav = [
  {
    text: '开始',
    items: [
      { text: '首页', link: '/' },
      { text: 'Docker 安装', link: '/getting-started/docker-install' },
      { text: 'DEB 软件包安装', link: '/getting-started/deb-install' },
      { text: '飞牛 NAS 安装', link: '/getting-started/fnnas-install' },
      { text: '常见问题', link: '/getting-started/faq' }
    ]
  },
  {
    text: '用户界面',
    items: [
      { text: '引导页', link: '/ui/onboarding' },
      { text: 'KVM 控制台', link: '/ui/console' },
      { text: '设置页面', link: '/ui/settings' }
    ]
  },
  {
    text: '功能使用',
    items: [
      { text: '网页终端', link: '/feature_usage/web_terminal' },
      { text: 'RustDesk 远程控制', link: '/feature_usage/rustdesk_remote' },
      { text: 'RTSP 视频流', link: '/feature_usage/rtsp_stream' },
      { text: 'VNC 远程', link: '/feature_usage/vnc_remote' },
      { text: 'GOSTC 内网穿透', link: '/feature_usage/gostc_tunnel' },
      { text: 'FRP 内网穿透', link: '/feature_usage/frp_tunnel' },
      { text: 'EasyTier 异地组网', link: '/feature_usage/easytier_mesh' },
      { text: 'MCP 服务', link: '/feature_usage/mcp' },
      { text: 'USB 动态配置', link: '/feature_usage/usb_dynamic' }
    ]
  },
  {
    text: '硬件整合包',
    items: [
      { text: '玩客云', link: '/integration/onecloud' },
      { text: '玩客云 Pro / 章鱼星球', link: '/integration/onecloud-pro' },
      { text: 'OEC/OECT', link: '/integration/oec-turbo' },
      { text: '斐讯 N1', link: '/integration/n1' },
      { text: '虚拟机', link: '/integration/virtualmachine' },
      { text: '其他镜像', link: '/integration/others' }
    ]
  },
  {
    text: '其他',
    items: [
      { text: '开发指南', link: '/other/development' },
      { text: '更新日志', link: '/other/changelog' },
    ]
  }
]

const zhSidebar = [
  {
    text: '开始',
    collapsed: false,
    items: [
      { text: '介绍', link: '/' },
      { text: 'Docker 安装', link: '/getting-started/docker-install' },
      { text: 'DEB 软件包安装', link: '/getting-started/deb-install' },
      { text: '飞牛 NAS 安装', link: '/getting-started/fnnas-install' },
      { text: '常见问题', link: '/getting-started/faq' }
    ]
  },
  {
    text: '用户界面',
    collapsed: false,
    items: [
      { text: '引导页', link: '/ui/onboarding' },
      { text: 'KVM 控制台', link: '/ui/console' },
      { text: '设置页面', link: '/ui/settings' }
    ]
  },
  {
    text: '功能使用',
    collapsed: false,
    items: [
      {
        text: '第三方接入',
        collapsed: false,
        items: [
          { text: '网页终端', link: '/feature_usage/web_terminal' },
          { text: 'RustDesk 远程控制', link: '/feature_usage/rustdesk_remote' },
          { text: 'RTSP 视频流', link: '/feature_usage/rtsp_stream' },
          { text: 'VNC 远程', link: '/feature_usage/vnc_remote' }
        ]
      },
      {
        text: '远程访问',
        collapsed: false,
        items: [
          { text: 'GOSTC 内网穿透', link: '/feature_usage/gostc_tunnel' },
          { text: 'FRP 内网穿透', link: '/feature_usage/frp_tunnel' },
          { text: 'EasyTier 异地组网', link: '/feature_usage/easytier_mesh' }
        ]
      },
      {
        text: '其他',
        collapsed: false,
        items: [
          { text: 'MCP 服务', link: '/feature_usage/mcp' },
          { text: 'USB 动态配置', link: '/feature_usage/usb_dynamic' }
        ]
      }
    ]
  },
  {
    text: '已适配硬件整合包',
    collapsed: false,
    items: [
      { text: '玩客云', link: '/integration/onecloud' },
      { text: '玩客云 Pro / 章鱼星球', link: '/integration/onecloud-pro' },
      { text: 'OEC/OECT', link: '/integration/oec-turbo' },
      { text: '斐讯 N1', link: '/integration/n1' },
      { text: '虚拟机', link: '/integration/virtualmachine' },
      { text: '其他镜像', link: '/integration/others' }
    ]
  },
  {
    text: '其他',
    collapsed: false,
    items: [
      { text: '开发指南', link: '/other/development' },
      { text: '更新日志', link: '/other/changelog' },
    ]
  }
]

const enNav = [
  {
    text: 'Start',
    items: [
      { text: 'Home', link: '/en/' },
      { text: 'Docker Install', link: '/en/getting-started/docker-install' },
      { text: 'DEB Package Install', link: '/en/getting-started/deb-install' },
      { text: 'FnNAS Install', link: '/en/getting-started/fnnas-install' },
      { text: 'FAQ', link: '/en/getting-started/faq' }
    ]
  },
  {
    text: 'UI',
    items: [
      { text: 'Onboarding', link: '/en/ui/onboarding' },
      { text: 'KVM Console', link: '/en/ui/console' },
      { text: 'Settings', link: '/en/ui/settings' }
    ]
  },
  {
    text: 'Feature Usage',
    items: [
      { text: 'Web Terminal', link: '/en/feature_usage/web_terminal' },
      { text: 'RustDesk Remote Control', link: '/en/feature_usage/rustdesk_remote' },
      { text: 'RTSP Streaming', link: '/en/feature_usage/rtsp_stream' },
      { text: 'VNC Remote', link: '/en/feature_usage/vnc_remote' },
      { text: 'GOSTC NAT Traversal', link: '/en/feature_usage/gostc_tunnel' },
      { text: 'FRP NAT Traversal', link: '/en/feature_usage/frp_tunnel' },
      { text: 'EasyTier Mesh', link: '/en/feature_usage/easytier_mesh' },
      { text: 'MCP Service', link: '/en/feature_usage/mcp' },
      { text: 'Dynamic USB Configuration', link: '/en/feature_usage/usb_dynamic' }
    ]
  },
  {
    text: 'Hardware Images',
    items: [
      { text: 'OneCloud', link: '/en/integration/onecloud' },
      { text: 'OneCloud Pro / Octopus Planet', link: '/en/integration/onecloud-pro' },
      { text: 'OEC/OECT', link: '/en/integration/oec-turbo' },
      { text: 'Phicomm N1', link: '/en/integration/n1' },
      { text: 'Virtual Machine', link: '/en/integration/virtualmachine' },
      { text: 'Other Images', link: '/en/integration/others' }
    ]
  },
  {
    text: 'Other',
    items: [
      { text: 'Development Guide', link: '/en/other/development' },
      { text: 'Changelog', link: '/en/other/changelog' }
    ]
  }
]

const enSidebar = [
  {
    text: 'Start',
    collapsed: false,
    items: [
      { text: 'Introduction', link: '/en/' },
      { text: 'Docker Install', link: '/en/getting-started/docker-install' },
      { text: 'DEB Package Install', link: '/en/getting-started/deb-install' },
      { text: 'FnNAS Install', link: '/en/getting-started/fnnas-install' },
      { text: 'FAQ', link: '/en/getting-started/faq' }
    ]
  },
  {
    text: 'UI',
    collapsed: false,
    items: [
      { text: 'Onboarding', link: '/en/ui/onboarding' },
      { text: 'KVM Console', link: '/en/ui/console' },
      { text: 'Settings', link: '/en/ui/settings' }
    ]
  },
  {
    text: 'Feature Usage',
    collapsed: false,
    items: [
      {
        text: 'Third-Party Integration',
        collapsed: false,
        items: [
          { text: 'Web Terminal', link: '/en/feature_usage/web_terminal' },
          { text: 'RustDesk Remote Control', link: '/en/feature_usage/rustdesk_remote' },
          { text: 'RTSP Streaming', link: '/en/feature_usage/rtsp_stream' },
          { text: 'VNC Remote', link: '/en/feature_usage/vnc_remote' }
        ]
      },
      {
        text: 'Remote Access',
        collapsed: false,
        items: [
          { text: 'GOSTC NAT Traversal', link: '/en/feature_usage/gostc_tunnel' },
          { text: 'FRP NAT Traversal', link: '/en/feature_usage/frp_tunnel' },
          { text: 'EasyTier Mesh', link: '/en/feature_usage/easytier_mesh' }
        ]
      },
      {
        text: 'Other',
        collapsed: false,
        items: [
          { text: 'MCP Service', link: '/en/feature_usage/mcp' },
          { text: 'Dynamic USB Configuration', link: '/en/feature_usage/usb_dynamic' }
        ]
      }
    ]
  },
  {
    text: 'Supported Hardware Images',
    collapsed: false,
    items: [
      { text: 'OneCloud', link: '/en/integration/onecloud' },
      { text: 'OneCloud Pro / Octopus Planet', link: '/en/integration/onecloud-pro' },
      { text: 'OEC/OECT', link: '/en/integration/oec-turbo' },
      { text: 'Phicomm N1', link: '/en/integration/n1' },
      { text: 'Virtual Machine', link: '/en/integration/virtualmachine' },
      { text: 'Other Images', link: '/en/integration/others' }
    ]
  },
  {
    text: 'Other',
    collapsed: false,
    items: [
      { text: 'Development Guide', link: '/en/other/development' },
      { text: 'Changelog', link: '/en/other/changelog' }
    ]
  }
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'One-KVM 文档',
  description: 'One-KVM Rust 文档：Rust 编写的轻量级 IP-KVM 解决方案',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://docs.one-kvm.cn'
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/img/favicon.png' }],
    ['script', { src: '/javascripts/public-config-modal.js', defer: '' }],
    ['script', { src: '/baidu-tongji.js', defer: '' }]
  ],
  markdown: {
    lineNumbers: true,
    config(md) {
      md.use(tabsMarkdownPlugin)
    }
  },
  themeConfig: {
    search: {
      provider: 'local'
    }
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        logo: '/img/favicon.png',
        siteTitle: 'One-KVM',
        nav: zhNav,
        sidebar: zhSidebar,
        socialLinks: [
          { icon: 'github', link: 'https://github.com/mofeng-git/One-KVM' }
        ],
        search: {
          provider: 'local',
          options: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '没有找到相关结果',
                resetButtonTitle: '清除查询',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        },
        outline: {
          level: [2, 3],
          label: '本页目录'
        },
        lastUpdated: {
          text: '最后更新于',
          formatOptions: {
            dateStyle: 'short',
            timeStyle: 'short'
          }
        },
        docFooter: {
          prev: '上一篇',
          next: '下一篇'
        },
        footer: {
          copyright: 'Copyright © 2023-2026 SilentWind · 赣ICP备2025068931号-1'
        },
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '外观',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        externalLinkIcon: true
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'One-KVM Docs',
      description: 'One-KVM Rust documentation: a lightweight IP-KVM solution written in Rust',
      themeConfig: {
        logo: '/img/favicon.png',
        siteTitle: 'One-KVM',
        nav: enNav,
        sidebar: enSidebar,
        socialLinks: [
          { icon: 'github', link: 'https://github.com/mofeng-git/One-KVM' }
        ],
        search: {
          provider: 'local'
        },
        outline: {
          level: [2, 3],
          label: 'On this page'
        },
        lastUpdated: {
          text: 'Last updated',
          formatOptions: {
            dateStyle: 'short',
            timeStyle: 'short'
          }
        },
        footer: {
          copyright: 'Copyright © 2023-2026 SilentWind · 赣ICP备2025068931号-1'
        },
        langMenuLabel: 'Change language',
        darkModeSwitchLabel: 'Appearance',
        sidebarMenuLabel: 'Menu',
        returnToTopLabel: 'Return to top',
        externalLinkIcon: true
      }
    }
  }
})
