import { RenderableFASTElement } from '@microsoft/fast-html';
import { Accordion } from './accordion.js';

RenderableFASTElement(Accordion).defineAsync({
  name: 'fluent-accordion',
  templateOptions: 'defer-and-hydrate',
});
