import { RenderableFASTElement } from '@microsoft/fast-html';
import { Divider } from './divider.js';
import { tagName } from './divider.options.js';

RenderableFASTElement(Divider).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
