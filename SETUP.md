# VoiceStudio MCP 接入说明

本插件把 VoiceStudio 桌面应用自带的 MCP 服务登记给 Agnes Harness。语音合成、音色克隆、
音色设计、语音转写这些能力都由 VoiceStudio 后端提供，本插件只负责连接：不另起进程、
不复刻服务、不代理请求。

## 前置条件

- 已安装并启动 **VoiceStudio 桌面应用**。
- 应用启动后，后端会在本机挂上 MCP 服务，默认地址：

  ```text
  http://127.0.0.1:3900/mcp/
  ```

- 不需要 API key，也不需要额外下载任何东西。

## MCP 地址填在哪里

地址写在包内的 `mcp.json` 里：

```json
{
  "mcpServers": {
    "voicestudio": {
      "transport": "streamable-http",
      "url": "http://127.0.0.1:3900/mcp/"
    }
  }
}
```

要换地址或端口，就改 `mcpServers.voicestudio.url` 这一个字段，其余字段不用动。

结尾的斜杠 `/` 必须保留：VoiceStudio 把服务挂在 `/mcp/` 上，请求 `/mcp` 会落到另一个
路径上，连接直接失败。

## 端口不是 3900 怎么办

默认端口是 3900。如果本机这个端口被占用或你改过后端端口，先在 VoiceStudio 里确认它实际
监听的端口，然后把 `mcp.json` 中的

```text
http://127.0.0.1:3900/mcp/
```

换成对应的端口，例如：

```text
http://127.0.0.1:3901/mcp/
```

改完保存 `mcp.json` 并重新加载插件即可。

## API key

不需要。VoiceStudio 的 MCP 服务只监听本机回环地址，「能在 127.0.0.1 上访问」就是它的凭据，
因此**没有申请入口，也没有要填的密钥**。请不要把来源不明的密钥写进 `mcp.json`，
本插件也不需要任何 header。

## 许可

模型许可是在 VoiceStudio 内部完成的：打开它的 Model Catalogue 接受相应模型条款即可。
本插件不代为接受任何许可，也不会替你同意条款；默认引擎在许可未被接受前会直接拒绝合成。

## 服务没启动时

如果调用工具时报连接失败，请先启动 VoiceStudio 桌面应用，并确认
`127.0.0.1:3900/mcp/` 可以访问；服务起来后重新调用一次即可。
本插件不会替你拉起 VoiceStudio，也不会在未启动时伪造结果。
