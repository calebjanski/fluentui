import { RenderableFASTElement } from '@microsoft/fast-html';
import { TextInput } from './text-input.js';
import { tagName } from './text-input.options.js';

RenderableFASTElement(TextInput).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
