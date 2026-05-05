import { RenderableFASTElement } from '@microsoft/fast-html';
import { Listbox } from './listbox.js';
import { tagName } from './listbox.options.js';

RenderableFASTElement(Listbox).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
