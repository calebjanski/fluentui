import { RenderableFASTElement } from '@microsoft/fast-html';
import { RatingDisplay } from './rating-display.js';
import { tagName } from './rating-display.options.js';

RenderableFASTElement(RatingDisplay).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
