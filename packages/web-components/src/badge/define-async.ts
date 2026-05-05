import { RenderableFASTElement } from '@microsoft/fast-html';
import { Badge } from './badge.js';

RenderableFASTElement(Badge).defineAsync({
  name: 'fluent-badge',
  templateOptions: 'defer-and-hydrate',
});
