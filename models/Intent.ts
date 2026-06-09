import mongoose, { Schema, model, models } from "mongoose";

const IntentSchema = new Schema({
  topic: String,
  patterns: [String],
  responses: [String],
  examples: [String],
});

// السطر التالي مهم جداً للربط مع مجموعة "intents" في MongoDB
const Intent = models.Intent || model("Intent", IntentSchema, "intents");

export default Intent;