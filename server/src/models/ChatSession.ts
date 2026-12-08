import mongoose, { Schema, type Document } from 'mongoose'

export interface IChatMessage {
  role: 'user' | 'assistant'
  text: string
  timestamp: Date
}

export interface IChatSummary {
  clientNeed: string
  finalResult: string
  recommendedService: string
  leadIntent: 'High' | 'Medium' | 'Low'
  language: string
  city?: string
}

export interface IChatSession extends Document {
  sessionId: string
  messages: IChatMessage[]
  summary: IChatSummary
  status: 'active' | 'completed'
  createdAt: Date
  updatedAt: Date
}

const ChatMessageSchema = new Schema<IChatMessage>(
  {
    role: { type: String, enum: ['user', 'assistant'], required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
)

const ChatSummarySchema = new Schema<IChatSummary>(
  {
    clientNeed: { type: String, default: '' },
    finalResult: { type: String, default: '' },
    recommendedService: { type: String, default: 'General Consultation' },
    leadIntent: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
    language: { type: String, default: 'English' },
    city: { type: String, default: '' },
  },
  { _id: false }
)

const ChatSessionSchema = new Schema<IChatSession>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    messages: { type: [ChatMessageSchema], default: [] },
    summary: { type: ChatSummarySchema, default: () => ({}) },
    status: { type: String, enum: ['active', 'completed'], default: 'completed' },
  },
  { timestamps: true }
)

export const ChatSession =
  mongoose.models.ChatSession ||
  mongoose.model<IChatSession>('ChatSession', ChatSessionSchema)
