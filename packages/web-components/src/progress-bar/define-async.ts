import { RenderableFASTElement } from '@microsoft/fast-html';
import { ProgressBar } from './progress-bar.js';
import { tagName } from './progress-bar.options.js';

RenderableFASTElement(ProgressBar).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
