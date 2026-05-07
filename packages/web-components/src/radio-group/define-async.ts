import { RenderableFASTElement } from '@microsoft/fast-html';
import { RadioGroup } from './radio-group.js';
import { tagName } from './radio-group.options.js';

RenderableFASTElement(RadioGroup).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
