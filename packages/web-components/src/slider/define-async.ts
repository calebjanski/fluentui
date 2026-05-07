import { RenderableFASTElement } from '@microsoft/fast-html';
import { Slider } from './slider.js';
import { tagName } from './slider.options.js';

RenderableFASTElement(Slider).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
