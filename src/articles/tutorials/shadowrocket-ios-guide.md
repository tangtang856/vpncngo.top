---
title: "iOS 端 Shadowrocket (小火箭) 基础配置与分流设置指南"
seoTitle: "iOS Shadowrocket 小火箭使用教程：订阅导入与分流规则 | VPNcnGo"
description: "面向 iPhone 与 iPad 用户的 Shadowrocket 基础配置教程，说明如何导入机场订阅、开启定时更新与配置常见分流模式。"
section: "tutorials"
category: "移动端教程"
tags: ["Shadowrocket", "iOS教程", "分流规则"]
pubDate: 2026-12-08
updatedDate: 2026-12-14
cover:
  src: "images/shadowrocket-ios-workflow.svg"
  alt: "iOS Shadowrocket 小火箭订阅导入、配置分流与自动更新流程示意图"
  width: 1200
  height: 630
  caption: "iOS 端 Shadowrocket 三步完成基础配置"
keyTakeaways:
  - "在「全局路由」中选择「配置 (Config)」即可按规则自动分流。"
  - "建议开启「打开时自动更新订阅」，保持节点列表同步。"
---

在 iPhone 和 iPad 上，**Shadowrocket** 原生支持 Shadowsocks、Trojan、VLESS 与 Hysteria2 等多种协议。

## 1. 导入订阅链接

1. 复制服务商提供的通用订阅链接。
2. 打开 Shadowrocket，点击右上角 `+` 号，类型选择 **Subscribe**，粘贴 URL 并保存。

## 2. 设置全局路由为分流模式

在主界面「全局路由」选择 **配置 (Config)**，即可按规则自动区分国内外流量。

## 3. 连通性测试与自动更新

点击「连通性测试」选择低延迟节点后开启顶部开关；建议在设置中开启「打开时更新」。想了解更多协议细节，可阅读 [代理协议怎么选]({{ 'knowledge/proxy-protocols-explained/index.html' | rel(page.url) }})。
