import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MessagequeueDocument = HydratedDocument<Messagequeue>;

@Schema({ timestamps: true, versionKey: false })
export class Messagequeue {
  @Prop({ required: true })
  subject: string;

  @Prop()
  message: string;

  @Prop()
  senderName: string;

  @Prop()
  senderEmail: string;

  @Prop()
  recipientEmail: string;

  @Prop()
  isProcessed: string;

  @Prop()
  response: string;
}

export const MessagequeueSchema = SchemaFactory.createForClass(Messagequeue);
