// Return a compact verdict. Never forward a tool description or a raw server error.
function record(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function discovery(status) {
  const matches = Array.isArray(status?.data)
    ? status.data.filter(row => record(row) && row.name === 'saas') : [];
  const blocked = reason => ({ ready: false, reason, count: null });
  if (matches.length !== 1) return blocked('server');
  const server = matches[0];
  if (!record(server.serverCapabilities)) return blocked('handshake');
  if (server.toolsError != null) return blocked('discovery');
  if (!record(server.tools)) return blocked('format');
  const names = Object.keys(server.tools);
  if (!names.length) return blocked('empty');
  if (!names.every(name => name.trim() && record(server.tools[name]))) return blocked('format');
  return { ready: true, reason: 'ready', count: names.length };
}
