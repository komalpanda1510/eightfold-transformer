const { z } = require("zod");

const candidateSchema = z.object({
  candidate_id: z.string(),
  full_name: z.string(),
  emails: z.array(z.string()),
  phones: z.array(z.string()),
  skills: z.array(z.object({
    name: z.string(),
    confidence: z.number(),
    sources: z.array(z.string())
  })),
  provenance: z.array(z.object({
    field: z.string(),
    source: z.string()
  })),
  overall_confidence: z.number()
});

module.exports = candidateSchema;