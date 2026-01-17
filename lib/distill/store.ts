import { FrontMatter } from './model';

class DistillState {
  frontMatter: FrontMatter;

  constructor() {
    this.frontMatter = new FrontMatter();
  }
}

export const State = new DistillState();
