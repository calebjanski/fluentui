import { RenderableFASTElement } from '@microsoft/fast-html';
import { Radio } from './radio.js';
import { tagName } from './radio.options.js';

RenderableFASTElement(Radio).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
