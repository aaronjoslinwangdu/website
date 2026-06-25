type TokenType =
  | "text"
  | "bang"
  | "colon"
  | "newline"
  | "heading_1"
  | "heading_2"
  | "heading_3"
  | "ordered_list_item"
  | "unordered_list_item"
  | "frontmatter"
  | "underscore"
  | "star"
  | "code"
  | "code_block"
  | "left_paren"
  | "right_paren"
  | "left_bracket"
  | "right_bracket"
  | "eof";

class Token {
  constructor(
    public readonly type: TokenType,
    public readonly lexeme: string,
    public readonly line: number,
  ) {}

  public toString() {
    return this.type;
  }
}

export { Token, type TokenType };
