import { RenderableFASTElement } from '@microsoft/fast-html';
import { Switch } from './switch.js';
import { tagName } from './switch.options.js';

RenderableFASTElement(Switch).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
