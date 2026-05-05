import { RenderableFASTElement } from '@microsoft/fast-html';
import { Accordion } from './accordion.js';
import { tagName } from './accordion.options.js';

RenderableFASTElement(Accordion).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
