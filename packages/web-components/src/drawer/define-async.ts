import { RenderableFASTElement } from '@microsoft/fast-html';
import { Drawer } from './drawer.js';
import { tagName } from './drawer.options.js';

RenderableFASTElement(Drawer).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
