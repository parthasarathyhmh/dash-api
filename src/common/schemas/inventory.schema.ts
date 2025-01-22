import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NormalInventoryDocument = HydratedDocument<NormalInventory>;
export type ExpressInventoryDocument = HydratedDocument<ExpressInventory>;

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

@Schema({ collection: 'expressinventory' })
export class ExpressInventory {
  @Prop()
  territory: string;

  @Prop()
  sku: string;

  @Prop()
  quantity: number;

  @Prop()
  unit: string;
}

export const NormalInventorySchema =
  SchemaFactory.createForClass(NormalInventory);
export const ExpressInventorySchema =
  SchemaFactory.createForClass(ExpressInventory);
