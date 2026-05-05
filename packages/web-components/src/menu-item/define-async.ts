import { RenderableFASTElement } from '@microsoft/fast-html';
import { MenuItem } from './menu-item.js';
import { tagName } from './menu-item.options.js';

RenderableFASTElement(MenuItem).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
