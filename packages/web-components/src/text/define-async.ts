import { RenderableFASTElement } from '@microsoft/fast-html';
import { Text } from './text.js';
import { tagName } from './text.options.js';

RenderableFASTElement(Text).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
