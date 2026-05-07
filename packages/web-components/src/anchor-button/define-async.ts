import { RenderableFASTElement } from '@microsoft/fast-html';
import { AnchorButton } from './anchor-button.js';
import { tagName } from './anchor-button.options.js';

RenderableFASTElement(AnchorButton).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
