import { RenderableFASTElement } from '@microsoft/fast-html';
import { MenuButton } from './menu-button.js';
import { tagName } from './menu-button.options.js';

RenderableFASTElement(MenuButton).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
