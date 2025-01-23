import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BannerDocument = HydratedDocument<Banner>;

export enum BannerType {
  Image = 'image',
  Video = 'video',
}
export enum BannerLocation {
  Category = 'category',
  Home = 'home',
}

@Schema({ collection: 'banner', versionKey: false })
export class Banner {
  @Prop({ required: true })
  distributorCode: string;

  @Prop({ required: true })
  sellerId: number;

  @Prop({ required: true })
  bannerType: BannerType;

  @Prop()
  videoUrl: string;

  @Prop()
  videoTitle: string;

  @Prop()
  bannerImage: string;

  @Prop()
  bannerImageUrl: string;

  @Prop()
  ctaTitle: string;

  @Prop()
  ctaUrl: string;

  @Prop({ required: true })
  bannerName: string;

  @Prop({ required: true })
  bannerCategory: number;

  @Prop({ required: true })
  bannerLocation: BannerLocation;

  @Prop()
  bannerText: string;

  @Prop()
  isActive: boolean;

  @Prop()
  bannerMobileImage: string;
}

export const BannerSchema = SchemaFactory.createForClass(Banner);
