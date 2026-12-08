import mongoose, { Schema, type Document } from 'mongoose'

export type EnquiryStatus = 'New' | 'Contacted' | 'In Progress' | 'Closed'

export interface ILeadEnquiry extends Document {
  name: string
  email: string
  phone?: string
  website?: string
  city: string
  serviceType: string
  message: string
  source: 'chatbot' | 'contact-form'
  status: EnquiryStatus
  createdAt: Date
  updatedAt: Date
}

const LeadEnquirySchema = new Schema<ILeadEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '', trim: true },
    website: { type: String, default: '', trim: true },
    city: { type: String, required: true, trim: true },
    serviceType: { type: String, default: 'General Inquiry', trim: true },
    message: { type: String, default: '' },
    source: { type: String, enum: ['chatbot', 'contact-form'], default: 'contact-form' },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Progress', 'Closed'],
      default: 'New',
    },
  },
  { timestamps: true }
)

export const LeadEnquiry =
  mongoose.models.LeadEnquiry ||
  mongoose.model<ILeadEnquiry>('LeadEnquiry', LeadEnquirySchema)
