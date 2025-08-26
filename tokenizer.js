import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const enc = new Tiktoken(o200k_base);

const query = "Hello World";
const tokens = enc.encode(query);
console.log(tokens);

const decodedTokens = [ 13225, 5922 ];
console.log(enc.decode(decodedTokens));
