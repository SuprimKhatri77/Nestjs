import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty.dto';
import { IdParamDto } from './dto/idParam.dto';
import { ParseIdPipe } from './pipes/parseIdPipe';

// The value inside @Controller defines the base route for this controller.
// All routes here will start with '/property'
@Controller('property')
export class PropertyController {
  @Get()
  findAll() {
    return 'All Properties';
  }

  // ':id' defines a dynamic route parameter
  // @Param('id', ParseIntPipe) → extracts 'id' from the URL and converts it to an integer
  // @Query('sort', ParseBoolPipe) → extracts 'sort' from the query string and converts it to a boolean
  // Example request: GET /property/5?sort=true
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id, @Query('sort', ParseBoolPipe) sort) {
    return `Here is the property for the id of ${id}`;
  }

  // ':id/:slug' would let us fetch data from a nested route
  // Example request: GET /property/10/my-slug
  // @Get(':id/:slug')
  // findOne(@Param('id') id: string, @Param('slug') slug: string) {
  //   return `id = ${id} , slug = ${slug}`;
  // }

  // Example of a POST with a custom HTTP status
  // @Post()
  // @HttpCode(202)
  // create(@Body('name') name) {
  //   return name;
  // }
  @Post()

  // ValidationPipe options:
  // - whitelist → strips out properties not defined in the DTO
  // - forbidNonWhitelisted → throws an error if extra properties are provided
  //
  // Note: These validations run on the request body, not the response.
  //
  // After @Body(), the parameter name (here 'body') is what we use inside the method.
  // The type 'CreatePropertyDto' enforces the shape of the request body.
  create(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        groups: ['create'],
      }),
    )
    body: CreatePropertyDto,
  ) {
    return body;
  }

  @Patch(':id')
  update(
    // @Param() { id }: IdParamDto,
    @Param('id', ParseIdPipe) id: number,
    @Body()
    body: CreatePropertyDto,
  ) {
    return body;
  }

  @Put()
  edit() {
    return 'This will edit a property';
  }

  @Delete()
  remove() {
    return 'This will delete a property';
  }
}
