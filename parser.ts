import { Block, List, ListItem, Quote } from "./block.ts";

class Parser {
  private readonly document = new Quote();
  private readonly stack = [this.document];
  private current = 0;

  private static ORDERED_LIST = new RegExp(/([0-9]){1,100}(\.|\)) /);
  private static UNORDERED_LIST = new RegExp(/(-|\*|\+) /);

  constructor(private readonly lines: string[]) {}

  private isAtEnd() {
    return this.current >= this.lines.length - 1;
  }

  private advance() {
    if (this.isAtEnd()) return null;
    return this.lines[this.current++];
  }

  private leaf(): Block {
    const line = this.lines[this.current];
    // TODO: continue
    return new Quote();
  }

  private listItem(list: List) {
    const line = this.advance();
    if (line === null) {
      return;
    } else if (line.match(Parser.UNORDERED_LIST)) {
      list.children.push(new ListItem(this.leaf()));
    } else if (line.match(Parser.ORDERED_LIST)) {
      list.children.push(new ListItem(this.leaf()));
    } else {
      return;
    }
  }

  private container() {
    const line = this.advance();
    if (line === null) {
      return;
    } else if (line.startsWith(">")) {
      return new Quote();
    } else if (line.match(Parser.ORDERED_LIST)) {
      const list = new List("ordered");
      this.listItem(list);
      return list;
    } else if (line.match(Parser.UNORDERED_LIST)) {
      const list = new List("unordered");
      this.listItem(list);
      return list;
    } else {
      return this.leaf();
    }
  }

  public parse() {
    while (!this.isAtEnd()) {
      this.container();
    }
  }
}
