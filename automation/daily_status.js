// n8n Code node: turns the Uptime Kuma heartbeat list into one line.
const names = {1: 'Brain Proxmox', 2: 'Apps Proxmox', 3: 'Portainer Brain', 4: 'Portainer Apps', 5: 'AdGuard', 6: 'Jellyfin', 7: 'Immich', 8: 'Coolify'};
const list = $input.first().json.heartbeatList;
const down = Object.entries(list)
  .filter(([id, beats]) => !beats.length || beats[beats.length - 1].status !== 1)
  .map(([id]) => names[id] || 'Monitor ' + id);
const total = Object.keys(list).length;
const message = down.length ? 'Down: ' + down.join(', ') : 'All ' + total + ' apps are up.';
return [{ json: { message } }];
