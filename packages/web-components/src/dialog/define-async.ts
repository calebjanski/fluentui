import { RenderableFASTElement } from '@microsoft/fast-html';
import { Dialog } from './dialog.js';
import { tagName } from './dialog.options.js';

RenderableFASTElement(Dialog).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
