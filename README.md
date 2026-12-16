# Loon 分流规则

本仓库提供六份独立的 Loon 远程规则。规则只匹配流量；节点和策略组由你在 Loon 中选择。

| 服务 | 订阅地址 |
| --- | --- |
| GPT / OpenAI | https://raw.githubusercontent.com/sqychblt/loon-rules/main/OpenAI.list |
| Gemini | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Gemini.list |
| X | https://raw.githubusercontent.com/sqychblt/loon-rules/main/X.list |
| YouTube | https://raw.githubusercontent.com/sqychblt/loon-rules/main/YouTube.list |
| Instagram | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Instagram.list |
| Apple 相关本地规则 | https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list |

## 在 Loon 中使用

进入配置的「远程规则」添加对应链接，并为每条规则选择你已有的策略组或节点。规则应排在可能覆盖这些服务的通用 Google、社交媒体或兜底规则之前。

如直接编辑配置，可在 `[Remote Rule]` 下添加以下内容，再把 `policy=` 后的占位名称换成你配置中实际存在的策略组名称：

```ini
[Remote Rule]
https://raw.githubusercontent.com/sqychblt/loon-rules/main/OpenAI.list, policy=GPT, tag=OpenAI, enabled=true
https://raw.githubusercontent.com/sqychblt/loon-rules/main/Gemini.list, policy=Gemini, tag=Gemini, enabled=true
https://raw.githubusercontent.com/sqychblt/loon-rules/main/X.list, policy=X, tag=X, enabled=true
https://raw.githubusercontent.com/sqychblt/loon-rules/main/YouTube.list, policy=YouTube, tag=YouTube, enabled=true
https://raw.githubusercontent.com/sqychblt/loon-rules/main/Instagram.list, policy=Instagram, tag=Instagram, enabled=true
https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list, policy=Apple, tag=AppleServices, enabled=true
```

AppleServices.list 按用户提供的 Loon 本地规则截图，收录 9 条 Apple 相关的 DOMAIN 规则。截图中 Claude 的 3 条规则和 28.0.0.1/8、198.18.0.1/16 两条 DIRECT IP 规则未收入。订阅后自行选择策略组，并停用重复的本地规则，避免两份规则命中不同节点。该列表混合 Siri、Apple Intelligence、App Store 静态资源、地图和 Apple Relay 流量，不能保证 Siri AI 在中国可用；分流也不能改变 Apple 账户地区、设备购买地区、系统版本或功能资格。不要对 Apple 请求启用 HTTPS 解密。

可选完善：Apple 官方把搜索域名写作 *.smoot.apple.com；若 Loon 日志显示命中其子域名，可将精确规则改为 DOMAIN-SUFFIX,smoot.apple.com。Apple 官方还列出其他服务域名；请根据日志逐项补充，不宜直接加入所有 Apple 域名或 17.0.0.0/8。

这些链接是规则订阅，不是节点订阅。规则保持较窄，以免把其他共用 Google、Meta 等域名的应用一同分流。若某项服务未命中，可查看 Loon 连接日志，再补充具体域名。

规则参考：[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Loon)。
