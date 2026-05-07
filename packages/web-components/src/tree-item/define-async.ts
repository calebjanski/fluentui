import { RenderableFASTElement } from '@microsoft/fast-html';
import { TreeItem } from './tree-item.js';
import { tagName } from './tree-item.options.js';

RenderableFASTElement(TreeItem).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
