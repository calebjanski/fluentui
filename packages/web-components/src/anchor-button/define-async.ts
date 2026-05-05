import { RenderableFASTElement } from '@microsoft/fast-html';
import { AnchorButton } from './anchor-button.js';

RenderableFASTElement(AnchorButton).defineAsync({
  name: 'fluent-anchor-button',
  templateOptions: 'defer-and-hydrate',
});
