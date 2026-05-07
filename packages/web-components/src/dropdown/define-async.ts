import { RenderableFASTElement } from '@microsoft/fast-html';
import { Dropdown } from './dropdown.js';
import { tagName } from './dropdown.options.js';

RenderableFASTElement(Dropdown).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
