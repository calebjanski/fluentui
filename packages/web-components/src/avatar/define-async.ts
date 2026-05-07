import { RenderableFASTElement } from '@microsoft/fast-html';
import { Avatar } from './avatar.js';
import { tagName } from './avatar.options.js';

RenderableFASTElement(Avatar).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
