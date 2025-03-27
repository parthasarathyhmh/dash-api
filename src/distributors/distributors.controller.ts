import {
  Controller,
  Get,
  Param,
  Patch,
  Query,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { FilterDto, PageDto, Paginated } from 'src/common/dtos/pagination-dto';
import { MultipartInterceptor } from 'src/common/interceptor/multipart.interceptor';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { Distributor } from 'src/common/schemas/distributor.schema';
import { DistributorsService } from './distributors.service';
import { DistributorResponseDto } from './dto/distributor-update.dto';

@ApiTags('Distributors')
@Controller('distributors')
export class DistributorsController {
  constructor(private readonly distributorsService: DistributorsService) {}

  @Get()
  @ApiOperation({ summary: 'Distributors List' })
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ): Promise<Paginated<Distributor>> {
    const { page, limit } = query;
    return this.distributorsService.findAll(page, limit, filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'View Distributors' })
  findOne(@Param('id') id: string): Promise<Distributor> {
    return this.distributorsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Edit Distributors' })
  @UseInterceptors(MultipartInterceptor)
  async update(
    @Param('id') id: string,
    @Req() request: FastifyRequest,
  ): Promise<DistributorResponseDto> {
    const body = request.body as {
      fields: Record<string, any>;
      files: Record<string, any>;
    };
    return this.distributorsService.update(body, id);
  }
}
