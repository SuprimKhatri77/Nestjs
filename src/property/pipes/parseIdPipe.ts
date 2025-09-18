import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

// If we want to use this pipe outside fo this module then we have to use @Injectable() decorator
// @Injectable()
export class ParseIdPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    if (!/^\d+$/.test(value)) {
      throw new BadRequestException('Id must be a number');
    }
    const val = parseInt(value, 10);
    if (isNaN(val)) throw new BadRequestException('Id must be a number');
    if (val <= 0) throw new BadRequestException('Id must be greater than 0');
    return val;
  }
}
