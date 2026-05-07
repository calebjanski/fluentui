import { RenderableFASTElement } from '@microsoft/fast-html';
import { Link } from './link.js';
import { tagName } from './link.options.js';

RenderableFASTElement(Link).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
