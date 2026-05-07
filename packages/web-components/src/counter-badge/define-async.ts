import { RenderableFASTElement } from '@microsoft/fast-html';
import { CounterBadge } from './counter-badge.js';
import { tagName } from './counter-badge.options.js';

RenderableFASTElement(CounterBadge).defineAsync({
  name: tagName,
  templateOptions: 'defer-and-hydrate',
});
