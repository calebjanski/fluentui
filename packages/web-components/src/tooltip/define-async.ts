import { RenderableFASTElement } from '@microsoft/fast-html';
import { Tooltip } from './tooltip.js';
import { tagName } from './tooltip.options.js';

RenderableFASTElement(Tooltip).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
