import { RenderableFASTElement } from '@microsoft/fast-html';
import { Spinner } from './spinner.js';
import { tagName } from './spinner.options.js';

RenderableFASTElement(Spinner).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
