const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const manifest = require('../package.json');
const original = JSON.parse(fs.readFileSync(path.join(root, 'ssxd.json'), 'utf8').replace(/,\s*}/g, '}'));

function luminance(color) {
  assert.match(color, /^#[0-9a-f]{6}$/i);
  const channels = color.slice(1).match(/../g).map(channel => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

for (const [mode, uiTheme] of [['dark', 'vs-dark'], ['light', 'vs']]) {
  test(`${mode} theme is registered and preserves syntax scopes with readable colors`, () => {
    const entry = manifest.contributes.themes.find(theme => theme.path === `./ssxd-${mode}.json`);
    assert.ok(entry);
    assert.equal(entry.uiTheme, uiTheme);
    const theme = JSON.parse(fs.readFileSync(path.join(root, entry.path), 'utf8'));
    assert.equal(theme.type, mode);
    assert.deepEqual(theme.tokenColors.map(rule => rule.scope), original.tokenColors.map(rule => rule.scope));
    assert.deepEqual(theme.tokenColors.map(rule => rule.settings.fontStyle), original.tokenColors.map(rule => rule.settings.fontStyle));

    const background = theme.colors['editor.background'];
    for (const rule of theme.tokenColors) {
      if (rule.settings.foreground) {
        assert.ok(contrast(rule.settings.foreground, background) >= 4.5, `${rule.scope}: ${rule.settings.foreground}`);
      }
    }

    for (const [foreground, bg] of [
      ['editor.foreground', 'editor.background'],
      ['foreground', 'sideBar.background'],
      ['sideBarTitle.foreground', 'sideBar.background'],
      ['panelTitle.inactiveForeground', 'panel.background'],
      ['tab.inactiveForeground', 'tab.inactiveBackground'],
      ['statusBar.foreground', 'statusBar.background'],
      ['input.foreground', 'input.background'],
      ['input.placeholderForeground', 'input.background'],
      ['button.foreground', 'button.background'],
      ['list.activeSelectionForeground', 'list.activeSelectionBackground'],
      ['terminal.foreground', 'terminal.background']
    ]) {
      assert.ok(contrast(theme.colors[foreground], theme.colors[bg]) >= 4.5, `${foreground} on ${bg}`);
    }
    assert.ok(contrast(theme.colors.focusBorder, background) >= 3, 'focus border');
  });
}

test('original theme remains available', () => {
  assert.ok(manifest.contributes.themes.some(theme => theme.label === 'SSXD Theme' && theme.path === './ssxd.json' && theme.uiTheme === 'vs-dark'));
});
