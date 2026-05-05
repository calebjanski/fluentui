import { RenderableFASTElement } from '@microsoft/fast-html';
import { Image } from './image.js';
import { tagName } from './image.options.js';

RenderableFASTElement(Image).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
