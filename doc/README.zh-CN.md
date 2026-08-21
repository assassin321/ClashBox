<div align="center">
  <img src="../build/appicon.png" style="width:160px" alt="ClashBox"/>
  <h1>ClashBox</h1>
  <p>一个简易的 Mihomo 桌面客户端</p>
</div>

## 下载地址

[下载APP](https://github.com/assassin321/ClashBox/releases)

## 功能特点

- 支持本地 HTTP/HTTPS/SOCKS 代理
- 支持 Vmess, Vless, Shadowsocks, Trojan, Tuic, Hysteria, Hysteria2, Wireguard, Mieru 协议
- 支持分享链接、订阅链接、Base64 格式、Yaml 格式、Json 格式的数据解析
- 内置订阅转换，可将clash、v2ray、sing-box订阅转换为 mihomo 配置
- 对无规则订阅自动添加极简规则分组
- 开启 DNS 覆写可防止 DNS 泄露
- 支持统一所有订阅的规则和分组，支持自定义模版规则和分组
- 支持 TUN 模式 和 Smart 智能分组

## 支持的系统平台

- Windows 10/11 AMD64/ARM64
- macOS 11.0+ AMD64/ARM64
- Linux AMD64/ARM64

## 如何开启 TUN

- 设置 → 开启授权 → 重启软件 → 弹出授权框 → 完成授权
- 进入软件后即可开启 TUN 模式

## 深度链接配置导入

ClashBox 支持通过深度链接 URL 导入配置，让用户可以轻松地从外部来源添加订阅。

### URL 格式

深度链接使用自定义协议 `clashbox://`，格式如下：

```
clashbox://install-config?url=SUBSCRIPTION_URL
```

## 提示 CB 需要网络接入

- 点击 “允许” 即可

## 新版主要改进

1. 界面改版：支持背景切换、语言切换、拖拽导入
2. 顶部搜索当前配置节点，快速切换
3. 增加最小化到托盘功能
4. 统一规则模板：简约分组、多国别分组、全分组
5. 暂未迁移 v0.2 版本的爬取模块、导入导出模块

## Todo 未来计划

- 爬取模块
- 导入导出模块
- Bug 修复
