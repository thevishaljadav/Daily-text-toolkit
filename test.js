const assert=require("node:assert/strict");const {tools,metrics}=require("./logic.js");
assert.equal(metrics("").words,0);assert.equal(metrics("Hello world!").words,2);
assert.equal(metrics("A\nB").lines,2);assert.equal(metrics("😀").chars,1);
assert.equal(tools.dedupe("a\nb\na"),"a\nb");assert.equal(tools.trim(" a \r\n b "),"a\nb");
assert.equal(tools.sort("z\na"),"a\nz");assert.equal(tools.spaces(" a   b \n c  d "),"a b\nc d");
assert.equal(tools.json('{"a":1}'),'{\n  "a": 1\n}');
assert.equal(tools.minify('{ "a": 1 }'),'{"a":1}');
assert.throws(()=>tools.json("{bad}"));assert.equal(tools.upper("hello"),"HELLO");
console.log("12 logic assertions passed");