# Upstream MCP Reference

Setup reference for the upstream PrimeVue MCP server. It provides PrimeVue documentation, rather than PylonVue documentation.

## Introduction

[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) is an open standard that enables AI models to connect with external tools and data sources . The upstream PrimeVue MCP server provides AI assistants with access to PrimeVue documentation: The @primevue/mcp package is maintained by PrimeTek. It uses its own bundled PrimeVue documentation and does not read this showcase or your installed PylonVue package. Its examples may describe a different PrimeVue version, use primevue/... imports, and omit PylonVue additions such as DatePicker.defaultTime . Check examples against the PylonVue documentation before using them. For PylonVue-specific information, give your assistant the [LLM documentation files](/llms) from this site. Component documentation including props , events , slots , and methods Theming and styling with Pass Through and design tokens Code examples and usage patterns Accessibility information Installation and configuration guides

## Upstream Setup

## Claude Code

Add the PrimeVue MCP server using the CLI. After adding, start a new session and use /mcp to verify the connection.

```vue
# Add to user config (available in all projects)
claude mcp add primevue -s user -- npx -y @primevue/mcp

# Or add to current project only
claude mcp add primevue -- npx -y @primevue/mcp
```

## VS Code

Create .vscode/mcp.json in your project or ~/Library/Application Support/Code/User/mcp.json for global configuration.

```vue
{
    "servers": {
        "primevue": {
            "command": "npx",
            "args": ["-y", "@primevue/mcp"]
        }
    }
}
```

## OpenAI Codex

Add the PrimeVue MCP server using the CLI or edit ~/.codex/config.toml directly.

```vue
# Using the CLI
codex mcp add primevue -- npx -y @primevue/mcp

# Or edit ~/.codex/config.toml
[mcp_servers.primevue]
command = "npx"
args = ["-y", "@primevue/mcp"]
```

## Cursor

Create .cursor/mcp.json in your project or ~/.cursor/mcp.json for global configuration.

```vue
{
    "mcpServers": {
        "primevue": {
            "command": "npx",
            "args": ["-y", "@primevue/mcp"]
        }
    }
}
```

## Windsurf

Edit ~/.codeium/windsurf/mcp_config.json to add the PrimeVue MCP server.

```vue
{
    "mcpServers": {
        "primevue": {
            "command": "npx",
            "args": ["-y", "@primevue/mcp"]
        }
    }
}
```

## Zed

Add to your Zed settings at ~/.config/zed/settings.json (Linux) or ~/Library/Application Support/Zed/settings.json (macOS).

```vue
{
    "context_servers": {
        "primevue": {
            "command": {
                "path": "npx",
                "args": ["-y", "@primevue/mcp"]
            }
        }
    }
}
```

## Upstream Tools

The available tools depend on the installed version of @primevue/mcp . See the [upstream package documentation](https://www.npmjs.com/package/@primevue/mcp) for the current tool list and requirements. These tools return upstream PrimeVue documentation. They do not include PylonVue-specific changes or the documentation hosted on this site.

## Example Prompts

Once the upstream server is installed, try asking your AI assistant the questions below. Check the answers against PylonVue’s documentation, since the server uses its bundled PrimeVue documentation.

```vue
"What are all the props available for the DataTable component?"
"Show me how to implement row selection in DataTable"
"How do I customize Button styles using Pass Through?"
"What design tokens are available for the Card component?"
"Find me a component for selecting multiple items from a list"
"Compare AutoComplete and Select components"
```
