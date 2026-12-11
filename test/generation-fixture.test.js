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
  let recommended = "Playful";
  let sent;
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (_url, options) => {
    calls++;
    sent = JSON.parse(options.body);
    const parsed = { recommended, alternates: alternatives, reply: "placeholder" };
    const content = [{type:"output_text",text:JSON.stringify(parsed)}];
    return Response.json({ id:"fixture",object:"response",output:[{type:"message",content}] });
  });
  const res = {setHeader(){},status(code){ this.code=code;return this; },json(payload){this.payload=payload;}};
  const cases = [
    {style:"Smooth", key:"safe", conversation:"THEM: Please confirm the hearing time.", preference:"No emoji.", mode:"custom"},
    {style:"Playful", key:"authentic", conversation, preference:"One emoji if the callback earns it."},
    {style:"Bold", key:"turned_up", conversation:"THEM: I appreciate your support 🤍", preference:"Keep it understated.", mode:"retry"},
    {style:"Laid-back", key:"laid_back", conversation:"THEM: The pickup moved to noon.", preference:"Plain text."}
  ];
  for (const [i, example] of cases.entries()) {
    recommended = example.style;
    const revision = example.mode && {mode:example.mode,current_reply:"Previous reply 🤝",instruction:example.preference};
    await handler({method:"POST",headers:{},body:{persona:"Grounded Sae",conversation:example.conversation,
      user_context:example.preference,revision}},res);
    assert.equal(res.code,200);
    assert.equal(calls,i+1);
    assert.equal(res.payload.reply,alternatives[example.key]);
    assert.deepEqual(res.payload.alternates,alternatives);
    assert.equal(sent.store,false);
    assert.deepEqual(sent.text.format.schema.properties.recommended.enum,cases.map(item=>item.style));
    assert.match(sent.instructions,/acknowledgment alone gives no evidence/);
    assert.match(sent.instructions,/Smooth, Playful, Bold and Laid-back, including Remix, tweaks and instant retry, treat emoji as optional/);
    assert.match(sent.instructions,/Default to plain text for serious, professional, grief, legal, logistical or ambiguous/);
    const input=JSON.parse(sent.input[0].content[0].text.split("\n").slice(1).join("\n"));
    assert.equal(input.conversation,example.conversation);
    assert.equal(input.user_context,example.preference);
    if(revision){
      assert.equal(input.revision.mode,example.mode);
      assert.equal(input.revision.current_reply,revision.current_reply);
    }
  }
});
