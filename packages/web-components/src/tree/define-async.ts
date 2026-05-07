import { RenderableFASTElement } from '@microsoft/fast-html';
import { Tree } from './tree.js';
import { tagName } from './tree.options.js';

RenderableFASTElement(Tree).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
