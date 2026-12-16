# Loon 分流规则

本仓库提供五份独立的 Loon 远程规则。规则只匹配流量；节点和策略组由你在 Loon 中选择。

| 服务 | 订阅地址 |
| --- | --- |
| GPT / OpenAI | https://raw.githubusercontent.com/sqychblt/loon-rules/main/OpenAI.list |
| Gemini | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Gemini.list |
| X | https://raw.githubusercontent.com/sqychblt/loon-rules/main/X.list |
| YouTube | https://raw.githubusercontent.com/sqychblt/loon-rules/main/YouTube.list |
| Instagram | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Instagram.list |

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
```

这些链接是规则订阅，不是节点订阅。规则保持较窄，以免把其他共用 Google、Meta 等域名的应用一同分流。若某项服务未命中，可查看 Loon 连接日志，再补充具体域名。

规则参考：[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Loon)。
