import { Document, model, Model, Schema } from "mongoose";

export default interface IModerationAuditModel extends Document {
  articleSlug: string;
  moderator: Schema.Types.ObjectId;
  action: string;
  reason: string;
  timestamp: Date;
}

const ModerationAuditSchema = new Schema({
  articleSlug: {
    type    : Schema.Types.String,
    required: true
  },
  moderator : {
    type    : Schema.Types.ObjectId,
    ref     : 'User',
    required: true
  },
  action    : {
    type    : Schema.Types.String,
    required: true
  },
  reason    : {
    type   : Schema.Types.String,
    default: ''
  },
  timestamp : {
    type   : Schema.Types.Date,
    default: Date.now
  }
});

export const ModerationAudit: Model<IModerationAuditModel> = model<IModerationAuditModel>('ModerationAudit', ModerationAuditSchema);
