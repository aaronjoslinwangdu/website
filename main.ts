import { Scanner } from "./scanner.ts";

function reportError(line: number) {
  console.error(`[Line ${line}] Parse error`);
}

const source = await Deno.readTextFile("blog/test.md");
const scanner = new Scanner(source, reportError);
const tokens = scanner.scanTokens();

console.log(tokens);
