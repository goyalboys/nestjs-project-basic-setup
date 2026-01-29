import {
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsBoolean,
  Matches,
} from 'class-validator';

export class CreateCallDto {
  @IsNotEmpty()
  @Matches(/^[0-9+\-\s()]{10,}$/, {
    message: 'phoneNumber must be a valid phone number',
  })
  phoneNumber: string;

  @IsNotEmpty()
  destination_number: string;

  @IsNotEmpty()
  agent_number: string;

  @IsOptional()
  @Matches(/^[+0-9]{10,13}$/, {
    message: 'caller_id must be a valid phone number',
  })
  caller_id?: string;

  @IsOptional()
  @IsNumber()
  call_timeout?: number;

  @IsOptional()
  @IsBoolean()
  is_emergency_number?: boolean;

  @IsOptional()
  custom_params?: any;

  @IsOptional()
  @IsNumber()
  crm_c2c_flag?: number;
}
