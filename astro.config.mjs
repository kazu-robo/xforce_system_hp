// @ts-check
import { defineConfig } from 'astro/config';

// 公開URLの設定。独自ドメインに切り替える場合は site を変更し、base を '/' にする。
export default defineConfig({
  site: 'https://kazu-robo.github.io',
  base: '/xforce_system_hp',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
