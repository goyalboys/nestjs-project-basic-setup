import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Log extends Document {
  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  details: string;

  @Prop()
  userId: string;
}

export const LogSchema = SchemaFactory.createForClass(Log);
