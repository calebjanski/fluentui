import { RenderableFASTElement } from '@microsoft/fast-html';
import { Checkbox } from './checkbox.js';
import { tagName } from './checkbox.options.js';

RenderableFASTElement(Checkbox).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
