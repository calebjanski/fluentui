import { RenderableFASTElement } from '@microsoft/fast-html';
import { Tab } from './tab.js';
import { tagName } from './tab.options.js';

RenderableFASTElement(Tab).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
