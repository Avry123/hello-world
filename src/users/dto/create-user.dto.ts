import { IsBoolean, IsEmail, IsOptional, IsString, IsUrl, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @MinLength(2, { message: 'Name is too short' })
    name!: string;

    @IsEmail({}, { message: 'Please provide a valid email address' })
    email!: string;

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    password!: string;

    @IsBoolean()
    @IsOptional() // Usually, you want this to default to true in the DB
    isActive?: boolean;

    @IsUrl({}, { message: 'Profile picture must be a valid URL' })
    @IsOptional()
    profilePicture?: string;
}
