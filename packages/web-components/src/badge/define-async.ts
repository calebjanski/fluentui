import { RenderableFASTElement } from '@microsoft/fast-html';
import { Badge } from './badge.js';
import { tagName } from './badge.options.js';

RenderableFASTElement(Badge).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
