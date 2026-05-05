import { RenderableFASTElement } from '@microsoft/fast-html';
import { Field } from './field.js';
import { tagName } from './field.options.js';

RenderableFASTElement(Field).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
  shadowOptions: {
    delegatesFocus: true,
  },
});
