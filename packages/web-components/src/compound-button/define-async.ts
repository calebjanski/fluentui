import { RenderableFASTElement } from '@microsoft/fast-html';
import { CompoundButton } from './compound-button.js';
import { tagName } from './compound-button.options.js';

RenderableFASTElement(CompoundButton).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
