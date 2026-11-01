import { Type } from "class-transformer/types/decorators/type.decorator";
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Min, Max, MinLength, IsIn } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({ message: "Full name is mandatory" })
    @MinLength(3, { message: "Full name must be at least 3 characters long" })
    fullname!: string;

    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8, { message: "Password must be at least 8 characters long" })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)
    password!: string;

    @Type(() => Number)
    @IsNotEmpty()
    @IsInt()
    @Min(18)
    @Max(60)
    age!: number;

    @IsNotEmpty()
    @IsString()
    @Matches(/^01\d{9}$/)
    phone!: string;

    @IsNotEmpty()
    @IsIn(['student', 'teacher'])
    accountType!: string;

    @IsOptional()
    @IsString()
    @MinLength(10)
    address?: string;
}
