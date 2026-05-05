import { RenderableFASTElement } from '@microsoft/fast-html';
import { AccordionItem } from './accordion-item.js';

RenderableFASTElement(AccordionItem).defineAsync({
  name: 'fluent-accordion-item',
  templateOptions: 'defer-and-hydrate',
});
