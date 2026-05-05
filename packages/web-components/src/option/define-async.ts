import { RenderableFASTElement } from '@microsoft/fast-html';
import { DropdownOption } from './option.js';
import { tagName } from './option.options.js';

RenderableFASTElement(DropdownOption).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
