/**
 * agh-voicestudio-connect
 *
 * Minimal community plugin entry for the VoiceStudio MCP bridge.
 *
 * This module registers no tools of its own. The VoiceStudio desktop app
 * already serves a Model Context Protocol endpoint on loopback, and that
 * server is declared in ./mcp.json; the host reads the declaration and
 * connects for us. Adding tool wrappers here would duplicate that surface.
 */

/** Plugin identifier; matches the package name in package.json. */
export const name = 'agh-voicestudio-connect'

/**
 * Plugin entry point.
 *
 * Intentionally empty: the connection to the VoiceStudio MCP server comes from
 * the declaration in ./mcp.json, not from code in this module.
 *
 * @returns {Promise<void>}
 */
export async function apply() {}

export default { name, apply }
