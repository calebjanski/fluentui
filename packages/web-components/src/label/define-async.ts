import { RenderableFASTElement } from '@microsoft/fast-html';
import { Label } from './label.js';
import { tagName } from './label.options.js';

RenderableFASTElement(Label).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
