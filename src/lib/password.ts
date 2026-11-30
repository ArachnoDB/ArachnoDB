export async function hashPass(input:string): Promise<string> {
    return await Bun.password.hash(input, {
        algorithm: "argon2id",
        memoryCost: 65536,
        timeCost: 3,
    });
}

export async function verifyPass(input: string, hash: string): Promise<boolean> {
    return await Bun.password.verify(input, hash);
}