# Loon 分流规则

`loon-rules` 是面向 Loon 用户公开维护的分流规则订阅库。项目最初用于整理个人配置，现开放给其他 Loon 用户按需订阅。

远程规则只负责匹配流量；节点和策略组由你在 Loon 中选择。Apple 规则已按用途拆开，避免为 Siri AI 切换节点时连带分流其他服务。

| 服务 | 订阅地址 |
| --- | --- |
| GPT / OpenAI | https://raw.githubusercontent.com/sqychblt/loon-rules/main/OpenAI.list |
| Muse | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Muse.list |
| Gemini | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Gemini.list |
| Google 常用服务 | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Google.list |
| X | https://raw.githubusercontent.com/sqychblt/loon-rules/main/X.list |
| YouTube | https://raw.githubusercontent.com/sqychblt/loon-rules/main/YouTube.list |
| Instagram | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Instagram.list |
| 维基百科 | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Wikipedia.list |
| Telegram | https://raw.githubusercontent.com/sqychblt/loon-rules/main/Telegram.list |
| Siri / Apple Intelligence | https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list |
| Apple 其他域名（可选） | https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleOther.list |

Google.list 是覆盖搜索、Gmail、Drive、Photos 等常用服务的简明列表，包含 `google.com` 与 `googleapis.com`，因此会与 Gemini 等规则重叠。若给 Google、Gemini、YouTube 分配不同节点，应让 Gemini 和 YouTube 规则先于 Google 规则匹配，并用 Loon 连接日志核对实际出口。Google 账户登录等共用域名仍可能使用 Google 规则所选节点。

## Telegram

Telegram.list 包含常用域名及 IPv4/IPv6 地址段，因为 Telegram 客户端可能直接连接服务器 IP。添加到 Loon 远程规则后，选择所需节点或策略组；若已有 Telegram 本地或其他远程规则，注意避免重复及优先级冲突。IP 地址段可能随服务调整，请通过连接日志检查未命中的连接。

## X 图片和视频

X.list 中的 `DOMAIN-SUFFIX,twimg.com` 已覆盖 `pbs.twimg.com`（图片）和 `video.twimg.com`（视频）；另补充了 `pscp.tv`、`periscope.tv`、`twvid.com` 等相关域名。若帖子文字正常但图片或视频不显示，先在 Loon 连接日志搜索 `pbs.twimg.com` 与 `video.twimg.com`：若命中 DIRECT 或 REJECT，检查规则优先级和其他插件；若已命中 X 节点，则检查该节点连接、DNS 和应用内媒体设置。规则不能保证所有媒体问题都由域名分流解决。

## Apple 服务

AppleServices.list 用于 Siri、搜索和 Apple Intelligence 相关请求。AppleOther.list 用于 App Store 静态资源、地图服务和 Apple Relay 相关域名，可按需单独订阅。

`cp4.cloudflare.com`、`apple-relay.cloudflare.com` 和 `apple-relay.fastly-edge.com` 是 Apple 官方列出的 Private Cloud Compute 主机。`DOMAIN-SUFFIX,smoot.apple.com` 可匹配该域名及其子域名。

## 在 Loon 中使用

进入「远程规则」添加所需链接，并分别选择现有节点或策略组。例如在 `[Remote Rule]` 下：

```ini
https://raw.githubusercontent.com/sqychblt/loon-rules/main/AppleServices.list, policy=AppleAI, tag=AppleSiriAI, enabled=true
```

`AppleAI` 只是示例，须换成配置中实际存在的节点或策略组。AppleOther.list 可按需单独添加，不必与 Siri AI 使用同一策略。添加后停用与订阅重复的本地规则，并检查规则顺序和连接日志。

这些是分流规则，不是节点订阅。分流不能改变 Apple 账户地区、设备购买地区、系统版本或功能资格，也不能保证 Siri AI 在中国可用。不要对 Apple 请求启用 HTTPS 解密。

参考：[Apple 网络服务要求](https://support.apple.com/en-us/101555)；[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Loon)。

## 小度开屏插件（测试版）

订阅：https://raw.githubusercontent.com/sqychblt/loon-rules/main/XiaoduAd.plugin

在 Loon「插件」中添加，启用 MitM、信任 CA 并开启 MitM over HTTP/2。仅处理小度开屏配置接口，清空开屏列表并设置跳过，不封锁设备控制网关。基于小度 6.1.1 样本，已通过样本回放检查，手机实际效果待验证。已有缓存可能仍显示广告；从后台退出后重开测试。异常时停用本插件。不需要持续开启抓包。

## 中华万年历摇一摇广告补丁（测试版）

订阅：https://raw.githubusercontent.com/sqychblt/loon-rules/main/CalendarAdPatch.plugin

与原去广告插件搭配，拦截 wlad-ssp.weliads.com/ssp/ad/list 下发接口，返回空JSON对象。HTTPS需MitM及受信任证书。该广告接口可能也被其他App使用。基于包含摇一摇创意的样本定位，已检查URL匹配范围；手机首次启动效果待验证，缓存或其他广告来源可能仍需补充。抓包无需常开。

## 问题反馈与更新记录

遇到域名遗漏、匹配异常或订阅无法更新，可在 [GitHub Issues](https://github.com/sqychblt/loon-rules/issues) 反馈。请附规则集名称、问题域名、复现步骤和脱敏后的 Loon 连接日志。规则变更可查看 [GitHub 提交记录](https://github.com/sqychblt/loon-rules/commits/main/)。

## 许可证与来源

仓库维护者拥有授权权利的原创内容采用 [MIT 许可证](LICENSE)。复制、修改或再分发这些内容时，请保留版权和许可声明。

第三方规则、脚本、图标，以及来源尚未确认的内容，不在本仓库的 MIT 授权范围内。Apple 服务规则参考 [Apple 网络服务要求](https://support.apple.com/en-us/101555)；分流规则参考 [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Loon)；小度插件通过链接引用 [deezertidal/private 的图标](https://github.com/deezertidal/private/blob/main/icons/Baidu.png)。如需重新分发第三方内容，请先核对对应素材的来源和许可。
