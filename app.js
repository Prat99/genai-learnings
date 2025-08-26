import assert from "node:assert";
import { get_encoding, encoding_for_model } from "tiktoken";

const encoding = get_encoding("gpt-4o");
console.log(encoding);

const model = encoding_for_model("gpt-4o");
console.log(model);

const tokenCount = encoding.encode("Hello World").length;
console.log(tokenCount);
