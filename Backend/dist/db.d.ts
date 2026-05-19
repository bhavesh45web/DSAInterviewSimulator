import { Document, Model } from 'mongoose';
interface Authdocument extends Document {
    username: string;
    email: string;
    password: string;
}
declare const Authmodel: Model<Authdocument>;
export { Authmodel };
//# sourceMappingURL=db.d.ts.map