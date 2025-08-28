export class CreateUserDto {
    firstName: string;
    lastName: string;
    username: string;
    phone: string;
    email: string;
    role: string;
    hashedPassword: string;
}
