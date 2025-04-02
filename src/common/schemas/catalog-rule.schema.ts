import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatalogruleDocument = HydratedDocument<Catalogrule>;

@Schema({ collection: 'catalogrule', timestamps: true })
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
  fromDate: string;

  @Prop()
  toDate: string;

  @Prop()
  ruleAction: string;

  @Prop()
  ruleActionAmount: string;

  @Prop()
  priority: number;

  @Prop()
  status: number;

  @Prop()
  createdAt: string;

  @Prop({
    set: (value: Date) =>
      new Date(value).toISOString().replace('T', ' ').substring(0, 19),
  })
  updatedAt: string;

  @Prop()
  groupId: number;

  @Prop()
  promoName: string;

  @Prop()
  groupImageDesktop: string;

  @Prop()
  groupImageMobile: string;
}

export const CatalogruleSchema = SchemaFactory.createForClass(Catalogrule);
