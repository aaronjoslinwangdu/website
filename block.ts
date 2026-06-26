// blocks
//
// - leaf blocks
//
// -- thematic breaks (---, ***, ___)
// -- atx headings (#, ##, ###, ####, #####, ######)
// -- setext break (===)
// -- indented code block (4+ blank lines)
// -- fenced code block (```lang, ~~~lang)
// -- html block
// -- link reference ([foo]: /url "title" [foo])
// -- paragraph (anything that can't be parsed as above)
//
// - container blocks
//
// -- block quotes (>)
// -- list items (1., 1), -, +, *)

class Leaf {
  constructor(
    public readonly type: "thematic" | "heading" | "code_block" | "paragraph",
    public readonly text: string,
    public readonly isOpen: boolean,
  ) {}
}

class Quote {
  public readonly children: Block[] = [];
  public isOpen = true;
  constructor() {}
}

class ListItem {
  constructor(public readonly block: Block) {}
}

class List {
  public readonly children: ListItem[] = [];
  public isOpen = true;
  constructor(public readonly type: "ordered" | "unordered") {}
}

type Container = Quote | List;
type Block = Container | Leaf;

export { Leaf, List, ListItem, Quote, type Container, type Block };
