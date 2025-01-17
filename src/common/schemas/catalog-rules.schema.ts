import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatalogruleDocument = HydratedDocument<Catalogrule>;

@Schema({ collection: 'catalogrule' })
export class Catalogrule {
  @Prop()
  id: number;

  @Prop()
  ruleName: string;

  @Prop()
  distributorCode: string;

  @Prop()
  retailerCode: string;

  @Prop()
  businessType: string;

  @Prop()
  categoryIds: number;

  @Prop()
  skus: string;

  @Prop()
  erpRuleId: string;

  @Prop()
  description: string;

  @Prop()
  promoImage: string;

  @Prop()
  promoImageLarge: string;

  @Prop()
  promotionGroup: string;

  @Prop()
  fromDate: Date;

  @Prop()
  toDate: Date;

  @Prop()
  ruleAction: string;

  @Prop()
  ruleActionAmount: string;

  @Prop()
  priority: number;

  @Prop()
  status: number;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const CatalogruleSchema = SchemaFactory.createForClass(Catalogrule);
