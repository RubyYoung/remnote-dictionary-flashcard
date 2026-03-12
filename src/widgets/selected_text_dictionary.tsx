// src/widgets/selected_text_dictionary.tsx
import {
  usePlugin,
  renderWidget,
  useTracker,
  SelectionType,
} from '@remnote/plugin-sdk';
import { useFocusedRem } from '../hooks/useFocusedRem';
import { lookupWord } from '../lib/dictionary';

function SelectedTextDictionary() {
  const plugin = usePlugin();
  const focusedRem = useFocusedRem();

  const selText = useTracker(async (reactivePlugin) => {
    try {
      const sel = await reactivePlugin.editor.getSelection();
      if (sel?.type === SelectionType.Text) {
        return await reactivePlugin.richText.toString(sel.richText);
      } else {
        return '';
      }
    } catch (error) {
      console.error('获取选中文本失败:', error);
      return '';
    }
  });

  const handleGenerate = async () => {
    try {
      console.log('开始生成闪卡...');
      console.log('选中的文本:', selText);
      console.log('聚焦的 Rem:', focusedRem);

      const word = selText?.trim();
      if (!word) {
        await plugin.app.toast('请先选中一个英文单词');
        return;
      }

      if (!focusedRem) {
        await plugin.app.toast('请把光标放在一个 Rem 上（比如单词那一行）');
        return;
      }

      console.log('正在查词典:', word);
      const result = await lookupWord(word);
      if (!result) {
        await plugin.app.toast('查不到该单词');
        return;
      }
      console.log('词典结果:', result);

      // 使用 setText 和 setBackText 创建卡片
      // 注意：数组的每个元素会成为背面的独立一行
      console.log('步骤1: 设置卡片正面（单词 + 音标）...');
      const currentText = await plugin.richText.toString(focusedRem.text || []);
      const frontText = `${currentText} ${result.phonetic}`;
      console.log('正面内容:', frontText);

      await focusedRem.setText([frontText]);
      console.log('步骤1完成');

      // 设置卡片背面（多行：单词中文释义、英文释义、中文翻译、英文例句）
      console.log('步骤2: 设置卡片背面（多行）...');
      // 使用数组格式，每个元素成为背面的独立一行
      const backContent = [
        `1️⃣${result.wordTranslation} `,
        `2️⃣${result.definition} `,
        `3️⃣${result.translation} `,
        `4️⃣${result.example}`
      ];
      console.log('背面内容（数组）:', backContent);

      await focusedRem.setBackText(backContent);
      console.log('步骤2完成');
      console.log('卡片创建完成');
    } catch (error) {
      console.error('生成闪卡失败:', error);
      await plugin.app.toast('生成闪卡失败: ' + (error as Error).message);
    }
  };

  return (
    <div style={{ padding: '8px' }}>
      <div style={{ marginBottom: '8px' }}>
        当前选中：<b>{selText || '(无)'}</b>
      </div>
      <button
        style={{
          padding: '8px 16px',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          border: '2px solid #1d4ed8',
          borderRadius: '6px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          fontSize: '14px'
        }}
        onClick={handleGenerate}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
      >
        生成闪卡
      </button>
    </div>
  );
}

renderWidget(SelectedTextDictionary);
