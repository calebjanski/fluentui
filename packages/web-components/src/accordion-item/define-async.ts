import { RenderableFASTElement } from '@microsoft/fast-html';
import { AccordionItem } from './accordion-item.js';
import { tagName } from './accordion-item.options.js';

RenderableFASTElement(AccordionItem).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
