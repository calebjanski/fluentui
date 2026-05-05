import { RenderableFASTElement } from '@microsoft/fast-html';
import { DrawerBody } from './drawer-body.js';
import { tagName } from './drawer-body.options.js';

RenderableFASTElement(DrawerBody).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
