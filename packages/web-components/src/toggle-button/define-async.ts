import { RenderableFASTElement } from '@microsoft/fast-html';
import { ToggleButton } from './toggle-button.js';
import { tagName } from './toggle-button.options.js';

RenderableFASTElement(ToggleButton).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
