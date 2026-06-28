// subset of commonmark blocks that i plan to use
// from: https://spec.commonmark.org/0.31.2/#blocks-and-inlines

interface Leaf {
  isClosed: boolean;
  readonly text: string;
}

interface Container {
  isClosed: boolean;
  readonly children: Array<Block>;
}

type Block = Container | Leaf;

class Thematic implements Leaf {
  constructor(
    public readonly text: string,
    readonly isClosed: boolean,
  ) {}
}

class Heading implements Leaf {
  constructor(
    public readonly text: string,
    readonly isClosed: boolean,
  ) {}
}

class CodeBlock implements Leaf {
  constructor(
    public readonly text: string,
    readonly isClosed: boolean,
  ) {}
}

class Paragraph implements Leaf {
  constructor(
    public readonly text: string,
    readonly isClosed: boolean,
  ) {}
}

class BlockQuote implements Container {
  public readonly children: Block[] = [];
  public isClosed = false;
}

class List implements Container {
  public readonly children: Block[] = [];
  public isClosed = false;

  constructor(
    public readonly text: string,
    public readonly type: "ordered" | "unordered",
  ) {}
}
