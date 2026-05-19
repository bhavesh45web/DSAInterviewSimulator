import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client/index.js";
declare const prisma: PrismaClient<{
    adapter: PrismaPg;
}, never, import("./generated/prisma/client/runtime/client.js").DefaultArgs>;
export { prisma };
//# sourceMappingURL=prismafile.d.ts.map