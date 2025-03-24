import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument, SchemaTypes } from 'mongoose';
import { Project } from 'src/project/schema/project.schema';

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
  @ApiProperty()
  @Prop({ required: true })
  distributorCode: string;

  @ApiProperty()
  @Prop({ required: true })
  sellerId: number;

  @ApiProperty()
  @Prop({ required: true })
  bannerType: BannerType;

  @ApiProperty()
  @Prop()
  videoUrl: string;

  @ApiProperty()
  @Prop()
  videoTitle: string;

  @ApiProperty()
  @Prop()
  bannerImage: string;

  @ApiProperty()
  @Prop()
  bannerImageUrl: string;

  @ApiProperty()
  @Prop()
  ctaTitle: string;

  @ApiProperty()
  @Prop()
  ctaUrl: string;

  @ApiProperty()
  @Prop({ required: true })
  bannerName: string;

  @ApiProperty()
  @Prop({ required: true })
  bannerCategory: number;

  @ApiProperty()
  @Prop({ required: true })
  bannerLocation: BannerLocation;

  @ApiProperty()
  @Prop()
  bannerText: string;

  @ApiProperty()
  @Prop()
  isActive: number;

  @ApiProperty()
  @Prop()
  bannerMobileImage: string;

  @ApiProperty()
  @Prop({
    type: SchemaTypes.ObjectId,
    ref: Project.name,
  })
  project?: Project;
}

export const BannerSchema = SchemaFactory.createForClass(Banner);
