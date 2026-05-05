import { RenderableFASTElement } from '@microsoft/fast-html';
import { Tablist } from './tablist.js';
import { tagName } from './tablist.options.js';

RenderableFASTElement(Tablist).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
