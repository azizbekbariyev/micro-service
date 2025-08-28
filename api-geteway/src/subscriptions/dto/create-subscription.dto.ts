import { IsBoolean, IsNotEmpty, IsNumber } from "class-validator";

export class CreateSubscriptionDto {
    @IsNumber()
    @IsNotEmpty()
    userId: number;

    @IsNumber()
    @IsNotEmpty()
    authorId: number;

    @IsNotEmpty()
    @IsBoolean()
    isActive: boolean;
}
