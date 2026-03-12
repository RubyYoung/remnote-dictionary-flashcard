# Remnote Dictionary Flashcard

一个Remnote插件，用于快速创建英语词汇闪卡。选中英文单词后，自动查询词典并生成包含音标、释义和例句的闪卡。

## 功能特点

- ✨ **一键生成闪卡**：选中单词后点击按钮即可生成
- 📖 **自动添加音标**：在单词后自动添加国际音标
- 📝 **包含单词翻译、释义、翻译和例句**：卡片背面包含单词中文释义、英文释义、中文翻译和英文例句
- 🌏 **中英对照**：自动翻译单词和英文释义为中文，方便理解
- 🎯 **无缝集成**：在Remnote选中文本菜单中直接使用

## 使用方法

1. **安装插件**
   - 在Remnote中打开插件市场
   - 搜索并安装 "remnote-dictionary-flashcard"

2. **生成闪卡**
   - 在Remnote中选中一个英文单词
   - 将光标放在该单词所在的Rem上（重要：确保光标在单词那一行）
   - 在右侧插件面板中点击"生成闪卡"按钮
   - 闪卡将自动生成：
     - **正面**：单词 + 音标（例如：`hello /həˈloʊ/`）
     - **背面**：
       - 1️⃣ 单词中文释义
       - 2️⃣ 英文释义
       - 3️⃣ 中文翻译
       - 4️⃣ 英文例句

3. **开始学习**
   - 使用Remnote的间隔重复系统复习这些闪卡
   - 正面显示单词和音标，背面显示释义和例句

## 示例

```
选中单词：hello

生成后的闪卡：
正面：hello /həˈloʊ/
背面：
  1️⃣ 你好
  2️⃣ used as a greeting or to begin a phone conversation
  3️⃣ 你好，用作问候或开始电话交谈
  4️⃣ hello there, Katie!
```

## 技术细节

- 使用 [dictionaryapi.dev](https://dictionaryapi.dev/) 免费词典API获取英文释义
- 使用 [MyMemory Translate API](https://mymemory.translated.net/) 免费翻译API获取中文翻译
- 基于Remnote Plugin SDK开发
- 支持React组件和响应式状态管理

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build
```

## 许可证

MIT

<!-- ignore-after -->
