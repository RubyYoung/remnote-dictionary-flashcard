// src/widgets/index.tsx
import {
  WidgetLocation,
  declareIndexPlugin,
  type ReactRNPlugin,
} from '@remnote/plugin-sdk';
import '../style.css';
import '../index.css';

async function onActivate(plugin: ReactRNPlugin) {
  // 注册一个出现在「选中文字菜单」中的 widget
  await plugin.app.registerWidget(
    'selected_text_dictionary', // 对应文件名（不含 .tsx）
    WidgetLocation.SelectedTextMenu, // 位置：选中文字菜单
    {
      dimensions: {
        height: 'auto',
        width: '100%',
      },
      widgetTabIcon: 'https://cdn-icons-png.flaticon.com/512/2069/2069571.png', // 字典图标
      widgetTabTitle: 'Dictionary', // tab 标题
    }
  );
}

async function onDeactivate(_: ReactRNPlugin) {}

declareIndexPlugin(onActivate, onDeactivate);
