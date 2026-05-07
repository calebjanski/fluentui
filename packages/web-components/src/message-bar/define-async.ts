import { RenderableFASTElement } from '@microsoft/fast-html';
import { MessageBar } from './message-bar.js';
import { tagName } from './message-bar.options.js';

RenderableFASTElement(MessageBar).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
