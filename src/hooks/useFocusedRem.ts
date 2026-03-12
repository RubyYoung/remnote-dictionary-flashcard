// src/hooks/useFocusedRem.ts
import { useTracker } from '@remnote/plugin-sdk';
import type { Rem } from '@remnote/plugin-sdk';

export function useFocusedRem(): Rem | null {
  return useTracker(async (reactivePlugin) => {
    // 获取当前选中的 Rem ID
    const selection = await reactivePlugin.editor.getSelection();
    if (!selection?.remId) return null;

    // 通过 remId 查找 Rem 对象
    return await reactivePlugin.rem.findOne(selection.remId);
  });
}
