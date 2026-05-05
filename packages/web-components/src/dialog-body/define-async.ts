import { RenderableFASTElement } from '@microsoft/fast-html';
import { DialogBody } from './dialog-body.js';
import { tagName } from './dialog-body.options.js';

RenderableFASTElement(DialogBody).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
