import { RenderableFASTElement } from '@microsoft/fast-html';
import { MenuList } from './menu-list.js';
import { tagName } from './menu-list.options.js';

RenderableFASTElement(MenuList).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
