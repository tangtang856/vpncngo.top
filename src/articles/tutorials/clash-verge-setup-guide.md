---
title: "Clash Verge (Rev) 新手配置教程：订阅导入、规则分流与 TUN 模式"
seoTitle: "Clash Verge 配置教程：订阅导入与规则分流完整步骤 | VPNcnGo"
description: "适用于 Windows 与 macOS 的 Clash Verge 客户端完整上手教程，涵盖订阅导入、节点测速、规则分流以及 TUN 虚拟网卡开启方法。"
section: "tutorials"
category: "桌面端教程"
tags: ["Clash Verge", "Windows教程", "macOS教程", "分流规则"]
pubDate: 2026-12-07
updatedDate: 2026-12-15
featured: true
cover:
  src: "images/client-setup-workflow.svg"
  alt: "客户端配置标准流程：导入订阅、延迟测速与开启规则分流"
  width: 1200
  height: 630
  caption: "三步完成桌面端客户端基础配置"
keyTakeaways:
  - "务必从官方 GitHub 发布页获取 Clash Verge，避免从第三方下载站安装。"
  - "日常使用推荐保持「规则 (Rule)」模式，国内直连、海外自动走代理。"
---

本文以桌面端常用的 **Clash Verge**（基于 Mihomo 内核）为例，演示标准配置流程。

## 第一步：安装并检查系统时间

从项目官方发布页下载对应系统的安装包，安装前确保电脑系统时间已开启「自动同步」。

## 第二步：导入订阅链接

1. 登录机场服务商面板，复制「Clash 订阅链接」。
2. 打开 Clash Verge，进入左侧菜单的「订阅 (Profiles)」页面。
3. 粘贴链接并点击「导入 (Import)」，点击该订阅卡片激活。

## 第三步：测速并开启规则分流

切换到「代理 (Proxies)」页面，保持 **规则 (Rule)** 模式，测速后选择低延迟节点，最后在「设置」中开启「系统代理」或按需开启「TUN 模式」。遇到晚高峰变慢可参考 [晚高峰卡顿排查清单]({{ 'blog/evening-peak-slowdown-troubleshooting/index.html' | rel(page.url) }})。
