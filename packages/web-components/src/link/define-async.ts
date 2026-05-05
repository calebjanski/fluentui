import { RenderableFASTElement } from '@microsoft/fast-html';
import { Link } from './link.js';

RenderableFASTElement(Link).defineAsync({
  name: 'fluent-link',
  templateOptions: 'defer-and-hydrate',
});
