# launchd 定时（夜间窗口）

## 为什么放晚上

- Claude 额度 16:00 CST 重置，晚间跑能吃到「当天新额度」。
- 白天机器常被占用；夜间有网且空闲。

## 三个任务

| label | 时间 | 作用 |
| :--- | :--- | :--- |
| `com.example.cert-earn` | 16:05 / 20:05 | 抢当日 3 枚徽章 |
| `com.example.cert-night` | 19:00 / 22:00 | 证书生成检查 + 已签发 PDF 下载 |
| `com.example.cert-watch` | 21:00 | 邮件类凭证监控 |

## 安装

```bash
launchctl bootout  gui/$(id -u)/com.example.cert-earn 2>/dev/null
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.example.cert-earn.plist
launchctl print gui/$(id -u)/com.example.cert-earn | grep -E 'state|runs|last exit'
```

plist 关键片段：

```xml
<key>StartCalendarInterval</key>
<array>
  <dict><key>Hour</key><integer>16</integer><key>Minute</key><integer>5</integer></dict>
  <dict><key>Hour</key><integer>20</integer><key>Minute</key><integer>5</integer></dict>
</array>
<key>StandardOutPath</key><string>/Users/you/.local/state/cert_night/earn.out</string>
```

## 判据

`state = not running` 是**正常**（空闲），只看：

```text
runs = N            # 触发次数
last exit code = 0  # 0 = 正常
```

## 已知坑

1. **锁屏会挂起 ego**：`computer.window` 会报 `the screen is locked and the session's display is asleep`，所有页面操作卡在「连接浏览器」。跑批前先确认机器已唤醒。
2. **`/tmp` 会被清空**：脚本与题库必须放 `~/.local/state/...` 或本仓库 `work/`，否则第二天找不到 map。
3. **一次性 magic link 会过期**（24h）：CS50 证书登录链接只用于一次性读取，不能作为长期凭据。
