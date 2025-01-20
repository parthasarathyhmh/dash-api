import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NormalInventoryDocument = HydratedDocument<NormalInventory>;

@Schema({ collection: 'normalinventory' })
export class NormalInventory {
  @Prop()
  sku: string;

  @Prop()
  dtCode: string;

  @Prop()
  quantity: number;

  @Prop()
  isUnlimited: boolean;
}

export const NormalInventorySchema =
  SchemaFactory.createForClass(NormalInventory);
