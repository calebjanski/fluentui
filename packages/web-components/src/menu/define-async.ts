import { RenderableFASTElement } from '@microsoft/fast-html';
import { Menu } from './menu.js';
import { tagName } from './menu.options.js';

RenderableFASTElement(Menu).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
