import { RenderableFASTElement } from '@microsoft/fast-html';
import { Avatar } from './avatar.js';

RenderableFASTElement(Avatar).defineAsync({
  name: 'fluent-avatar',
  templateOptions: 'defer-and-hydrate',
});
