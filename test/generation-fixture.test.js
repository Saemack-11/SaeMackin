import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/generate.js";

test("the generation route requests four grounded choices and serves the model's selected one", async (t) => {
  const originalKey = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "local-fixture";
  t.after(() => {
    if (originalKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = originalKey;
  });
  const conversation = "ME: I ain’t never been given a reason to visit Missouri, but you might be messing up that streak 😂\nTHEM: I know that’s right";
  const alternatives = {
    safe: "What’s one Missouri spot you’d vouch for?",
    authentic: "Missouri owes you a referral fee 😂",
    turned_up: "I’ll give you this, you got me curious.",
    laid_back: "Fair enough, Missouri stays on the list."
  };
  let sent;
  t.mock.method(globalThis, "fetch", async (_url, options) => {
    sent = JSON.parse(options.body);
    const parsed = { recommended: "Playful", alternates: alternatives, reply: "placeholder" };
    const content = [{type:"output_text",text:JSON.stringify(parsed)}];
    return Response.json({ id:"fixture",object:"response",output:[{type:"message",content}] });
  });
  const res = {setHeader(){},status(code){ this.code=code;return this; },json(payload){this.payload=payload;}};
  await handler({method:"POST",headers:{},body:{persona:"Grounded Sae",conversation}},res);
  assert.equal(res.code,200);
  assert.equal(res.payload.reply,alternatives.authentic);
  assert.equal(sent.store,false);
  assert.deepEqual(sent.text.format.schema.properties.recommended.enum,["Smooth","Playful","Bold","Laid-back"]);
  assert.match(sent.instructions,/acknowledgment alone gives no evidence/);
  assert.ok(sent.input[0].content[0].text.includes("messing up that streak"));
});
