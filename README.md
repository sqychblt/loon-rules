# Loon 分流规则

远程规则只负责匹配流量；节点和策略组由你在 Loon 中选择。Apple 规则已按用途拆开，避免为 Siri AI 切换节点时连带分流其他服务。

| 服务 | 订阅地址 |
| --- | --- |
| GPT / OpenAI | https://raw.githubusercontent.com/sqychblt/loon-rules/main/OpenAI.list |
| Gemini | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Gemini.list |
| Google 常用服务 | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Google.list |
| X | https://raw.githubusercontent.com/sqychblt/loon-rules/main/X.list |
| YouTube | https://raw.githubusercontent.com/sqychblt/loon-rules/main/YouTube.list |
| Instagram | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Instagram.list |
| Siri / Apple Intelligence | https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list |
| Apple 其他域名（可选） | https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleOther.list |

Google.list 是覆盖搜索、Gmail、Drive、Photos 等常用服务的简明列表，包含 `google.com` 与 `googleapis.com`，因此会与 Gemini 等规则重叠。若给 Google、Gemini、YouTube 分配不同节点，应让 Gemini 和 YouTube 规则先于 Google 规则匹配，并用 Loon 连接日志核对实际出口。Google 账户登录等共用域名仍可能使用 Google 规则所选节点。

## 苹果规则核对

用户截图中清晰可见的 9 条 Apple 相关域名，已按用途拆分：AppleServices.list 收录 Apple 官方列为 Siri、搜索、Apple Intelligence 请求的 6 条；AppleOther.list 收录 3 条其他域名，包括 App Store 静态资源、地图服务和 Apple Relay 相关主机。截图最上方的 Claude 3 条规则及下方的 DIRECT IP 规则均未收入。

`cp4.cloudflare.com`、`apple-relay.cloudflare.com` 和 `apple-relay.fastly-edge.com` 虽不是 apple.com 域名，但 Apple 官方列为 Private Cloud Compute 主机。`smoot.apple.com` 已按 Apple 官方的 `*.smoot.apple.com` 范围改为 `DOMAIN-SUFFIX,smoot.apple.com`，可匹配根域名及其子域名。

## 在 Loon 中使用

进入「远程规则」添加所需链接，并分别选择现有节点或策略组。例如在 `[Remote Rule]` 下：

```ini
https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list, policy=AppleAI, tag=AppleSiriAI, enabled=true
```

`AppleAI` 只是示例，须换成配置中实际存在的节点或策略组。AppleOther.list 可按需单独添加，不必与 Siri AI 使用同一策略。添加后停用与订阅重复的本地规则，并检查规则顺序和连接日志。

这些是分流规则，不是节点订阅。分流不能改变 Apple 账户地区、设备购买地区、系统版本或功能资格，也不能保证 Siri AI 在中国可用。不要对 Apple 请求启用 HTTPS 解密。

参考：[Apple 网络服务要求](https://support.apple.com/en-us/101555)；[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Loon)。
