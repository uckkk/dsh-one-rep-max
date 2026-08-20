import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "1RM估算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "one_rep_max",
    description: "1RM估算：按参数精确计算，返回详细结果。",
    parameters: {"weight_kg":{"type":"number","required":true,"description":"动作重量（公斤）"},"reps":{"type":"number","required":true,"description":"该重量完成次数（建议≤12）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const w = Number(a.weight_kg), reps = Number(a.reps);
  const rm = w * (1 + reps / 30);
  const zones = { "力量(1-5RM)": r2(rm * 0.85), "增肌(6-12RM)": r2(rm * 0.7), "耐力(15RM+)": r2(rm * 0.6) };
  return { output: { weight_kg: w, reps, estimated_1rm: r2(rm), training_zones_kg: zones, note: "Epley公式：1RM=重量×(1+次数/30)。训练建议：力量85%×1RM、增肌70%、耐力60%。" } };
})(args),
  }));
}

export { apply, inject, name };
