import mongoose, { Schema, type Document } from 'mongoose'

export interface IRankSnapshot extends Document {
  keyword: string
  rankedUrl: string
  pagePath: string
  pageTitle: string
  position: number | null
  snippet: string
  source: 'google-api' | 'manual'
  checkedAt: Date
}

const RankSnapshotSchema = new Schema<IRankSnapshot>(
  {
    keyword: { type: String, required: true, index: true },
    rankedUrl: { type: String, default: '' },
    pagePath: { type: String, default: '' },
    pageTitle: { type: String, default: '' },
    position: { type: Number, default: null },
    snippet: { type: String, default: '' },
    source: { type: String, enum: ['google-api', 'manual'], default: 'google-api' },
    checkedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

export const RankSnapshot =
  mongoose.models.RankSnapshot ||
  mongoose.model<IRankSnapshot>('RankSnapshot', RankSnapshotSchema)
