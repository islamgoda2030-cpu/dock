export class LogInVM {
    userName: string = '';
    password: string = '';
}

export class LogInVMResponse {
    token: string = '';
    expireAt?: Date | null = null;
    message?: string = '';
}