import { RenderableFASTElement } from '@microsoft/fast-html';
import { Button } from './button.js';
import { tagName } from './button.options.js';

RenderableFASTElement(Button).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
