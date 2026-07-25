export type WorkspaceSettings = { dark?: boolean; compact?: boolean; fontSize?: string; notifications?: boolean };

export function publishSettings(settings: WorkspaceSettings) {
  if (settings.dark !== undefined) localStorage.setItem('buildone-theme', settings.dark ? 'dark' : 'light');
  if (settings.compact !== undefined) localStorage.setItem('compact', String(settings.compact));
  if (settings.fontSize !== undefined) localStorage.setItem('font-size', settings.fontSize);
  if (settings.notifications !== undefined) localStorage.setItem('notifications', String(settings.notifications));
  window.dispatchEvent(new window.Event('buildone-settings-change'));
}
