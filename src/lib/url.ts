// base（/xforce_system_hp）を考慮したURLを作る。独自ドメインに移行しても呼び出し側の修正は不要。
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;

/** トップページのセクションへのリンク（例: '#price' → '/xforce_system_hp/#price'） */
export const anchor = (hash: string) => `${base}/${hash}`;
