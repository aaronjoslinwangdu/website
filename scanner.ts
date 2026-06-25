import { Token, type TokenType } from "./token.ts";

class Scanner {
  private tokens: Token[] = [];
  private start = 0;
  private current = 0;
  private line = 1;

  constructor(
    private readonly source: string,
    private readonly reportError: (line: number) => void,
  ) {}

  private addToken(type: TokenType) {
    this.tokens.push(
      new Token(
        type,
        this.source.substring(this.start, this.current),
        this.line,
      ),
    );
  }

  private advance() {
    return this.source[this.current++];
  }

  private isAtEnd() {
    return this.current >= this.source.length;
  }

  private match(s: string) {
    if (this.start + s.length >= this.source.length - 1) return false;
    const check = this.source.substring(
      this.start + 1,
      this.start + s.length + 1,
    );
    if (s === check) {
      for (let i = 0; i < s.length; i++) {
        this.advance();
      }
      return true;
    }
    return false;
  }

  private until(condition: () => boolean) {
    while (!condition()) {
      this.advance(); 
    }
  }

  private peek() {
    if (this.isAtEnd()) return "\0";
    return this.source[this.current + 1];
  }

  private heading() {
    if (this.match("##")) {
      // TODO(ajw): here
      this.addToken("heading_3");
    } else if (this.match("#")) {
      // TODO(ajw): here
      this.addToken("heading_2");
    } else {
      // TODO(ajw): here
      this.addToken("heading_1");
    }
  }

  private minus() {
    if (this.match("--")) {
      // TODO(ajw): here
      this.addToken("frontmatter");
    } else {
      // TODO(ajw): here
      this.addToken("unordered_list_item");
    }
  }

  private code() {
    if (this.match("``")) {
      // TODO(ajw): here
      this.addToken("code_block");
    } else {
      // TODO(ajw): here
      this.addToken("code");
    }
  }

  private text() {
    while (!this.isAtEnd() && this.peek() !== " ") {
      this.advance();
    }
    this.advance();
    this.addToken("text");
  }

  private scanToken() {
    const c = this.advance();
    switch (c) {
      case "!":
        this.addToken("bang");
        break;
      case "_":
        this.addToken("underscore");
        break;
      case "*":
        this.addToken("star");
        break;
      case "[":
        // TODO(ajw): here
        this.addToken("left_bracket");
        break;
      case "]":
        this.addToken("right_bracket");
        break;
      case "(":
        // TODO(ajw): here
        this.addToken("left_paren");
        break;
      case ")":
        this.addToken("right_paren");
        break;
      case "-":
        this.minus();
        break;
      case "#":
        this.heading();
        break;
      case "`":
        this.code();
        break;
      case "\t":
      case "\r":
      case " ":
        break;
      case "\n":
        this.addToken("newline");
        this.line++;
        break;
      default:
        this.text();
        break;
    }
  }
  public scanTokens() {
    while (!this.isAtEnd()) {
      this.start = this.current;
      this.scanToken();
    }
    this.tokens.push(new Token("eof", "", this.line));
    return this.tokens;
  }
}

export { Scanner };
