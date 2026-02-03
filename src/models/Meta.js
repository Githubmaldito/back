import mongoose from "mongoose";

const metaSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
    },
    tipo: {
        type: String,
        required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Meta = mongoose.model("Meta", metaSchema);
export default Meta