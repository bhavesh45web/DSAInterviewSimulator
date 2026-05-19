import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model User_topic_stats
 *
 */
export type User_topic_statsModel = runtime.Types.Result.DefaultSelection<Prisma.$User_topic_statsPayload>;
export type AggregateUser_topic_stats = {
    _count: User_topic_statsCountAggregateOutputType | null;
    _avg: User_topic_statsAvgAggregateOutputType | null;
    _sum: User_topic_statsSumAggregateOutputType | null;
    _min: User_topic_statsMinAggregateOutputType | null;
    _max: User_topic_statsMaxAggregateOutputType | null;
};
export type User_topic_statsAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
    total_attempts: number | null;
    total_passed: number | null;
};
export type User_topic_statsSumAggregateOutputType = {
    id: number | null;
    userId: number | null;
    total_attempts: number | null;
    total_passed: number | null;
};
export type User_topic_statsMinAggregateOutputType = {
    id: number | null;
    userId: number | null;
    topic: string | null;
    total_attempts: number | null;
    total_passed: number | null;
    last_attempted: Date | null;
};
export type User_topic_statsMaxAggregateOutputType = {
    id: number | null;
    userId: number | null;
    topic: string | null;
    total_attempts: number | null;
    total_passed: number | null;
    last_attempted: Date | null;
};
export type User_topic_statsCountAggregateOutputType = {
    id: number;
    userId: number;
    topic: number;
    total_attempts: number;
    total_passed: number;
    last_attempted: number;
    _all: number;
};
export type User_topic_statsAvgAggregateInputType = {
    id?: true;
    userId?: true;
    total_attempts?: true;
    total_passed?: true;
};
export type User_topic_statsSumAggregateInputType = {
    id?: true;
    userId?: true;
    total_attempts?: true;
    total_passed?: true;
};
export type User_topic_statsMinAggregateInputType = {
    id?: true;
    userId?: true;
    topic?: true;
    total_attempts?: true;
    total_passed?: true;
    last_attempted?: true;
};
export type User_topic_statsMaxAggregateInputType = {
    id?: true;
    userId?: true;
    topic?: true;
    total_attempts?: true;
    total_passed?: true;
    last_attempted?: true;
};
export type User_topic_statsCountAggregateInputType = {
    id?: true;
    userId?: true;
    topic?: true;
    total_attempts?: true;
    total_passed?: true;
    last_attempted?: true;
    _all?: true;
};
export type User_topic_statsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User_topic_stats to aggregate.
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of User_topic_stats to fetch.
     */
    orderBy?: Prisma.User_topic_statsOrderByWithRelationInput | Prisma.User_topic_statsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.User_topic_statsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` User_topic_stats from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` User_topic_stats.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned User_topic_stats
    **/
    _count?: true | User_topic_statsCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: User_topic_statsAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: User_topic_statsSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: User_topic_statsMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: User_topic_statsMaxAggregateInputType;
};
export type GetUser_topic_statsAggregateType<T extends User_topic_statsAggregateArgs> = {
    [P in keyof T & keyof AggregateUser_topic_stats]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser_topic_stats[P]> : Prisma.GetScalarType<T[P], AggregateUser_topic_stats[P]>;
};
export type User_topic_statsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.User_topic_statsWhereInput;
    orderBy?: Prisma.User_topic_statsOrderByWithAggregationInput | Prisma.User_topic_statsOrderByWithAggregationInput[];
    by: Prisma.User_topic_statsScalarFieldEnum[] | Prisma.User_topic_statsScalarFieldEnum;
    having?: Prisma.User_topic_statsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: User_topic_statsCountAggregateInputType | true;
    _avg?: User_topic_statsAvgAggregateInputType;
    _sum?: User_topic_statsSumAggregateInputType;
    _min?: User_topic_statsMinAggregateInputType;
    _max?: User_topic_statsMaxAggregateInputType;
};
export type User_topic_statsGroupByOutputType = {
    id: number;
    userId: number;
    topic: string;
    total_attempts: number;
    total_passed: number;
    last_attempted: Date;
    _count: User_topic_statsCountAggregateOutputType | null;
    _avg: User_topic_statsAvgAggregateOutputType | null;
    _sum: User_topic_statsSumAggregateOutputType | null;
    _min: User_topic_statsMinAggregateOutputType | null;
    _max: User_topic_statsMaxAggregateOutputType | null;
};
export type GetUser_topic_statsGroupByPayload<T extends User_topic_statsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<User_topic_statsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof User_topic_statsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], User_topic_statsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], User_topic_statsGroupByOutputType[P]>;
}>>;
export type User_topic_statsWhereInput = {
    AND?: Prisma.User_topic_statsWhereInput | Prisma.User_topic_statsWhereInput[];
    OR?: Prisma.User_topic_statsWhereInput[];
    NOT?: Prisma.User_topic_statsWhereInput | Prisma.User_topic_statsWhereInput[];
    id?: Prisma.IntFilter<"User_topic_stats"> | number;
    userId?: Prisma.IntFilter<"User_topic_stats"> | number;
    topic?: Prisma.StringFilter<"User_topic_stats"> | string;
    total_attempts?: Prisma.IntFilter<"User_topic_stats"> | number;
    total_passed?: Prisma.IntFilter<"User_topic_stats"> | number;
    last_attempted?: Prisma.DateTimeFilter<"User_topic_stats"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type User_topic_statsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    topic?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
    last_attempted?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type User_topic_statsWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.User_topic_statsWhereInput | Prisma.User_topic_statsWhereInput[];
    OR?: Prisma.User_topic_statsWhereInput[];
    NOT?: Prisma.User_topic_statsWhereInput | Prisma.User_topic_statsWhereInput[];
    userId?: Prisma.IntFilter<"User_topic_stats"> | number;
    topic?: Prisma.StringFilter<"User_topic_stats"> | string;
    total_attempts?: Prisma.IntFilter<"User_topic_stats"> | number;
    total_passed?: Prisma.IntFilter<"User_topic_stats"> | number;
    last_attempted?: Prisma.DateTimeFilter<"User_topic_stats"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type User_topic_statsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    topic?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
    last_attempted?: Prisma.SortOrder;
    _count?: Prisma.User_topic_statsCountOrderByAggregateInput;
    _avg?: Prisma.User_topic_statsAvgOrderByAggregateInput;
    _max?: Prisma.User_topic_statsMaxOrderByAggregateInput;
    _min?: Prisma.User_topic_statsMinOrderByAggregateInput;
    _sum?: Prisma.User_topic_statsSumOrderByAggregateInput;
};
export type User_topic_statsScalarWhereWithAggregatesInput = {
    AND?: Prisma.User_topic_statsScalarWhereWithAggregatesInput | Prisma.User_topic_statsScalarWhereWithAggregatesInput[];
    OR?: Prisma.User_topic_statsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.User_topic_statsScalarWhereWithAggregatesInput | Prisma.User_topic_statsScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"User_topic_stats"> | number;
    userId?: Prisma.IntWithAggregatesFilter<"User_topic_stats"> | number;
    topic?: Prisma.StringWithAggregatesFilter<"User_topic_stats"> | string;
    total_attempts?: Prisma.IntWithAggregatesFilter<"User_topic_stats"> | number;
    total_passed?: Prisma.IntWithAggregatesFilter<"User_topic_stats"> | number;
    last_attempted?: Prisma.DateTimeWithAggregatesFilter<"User_topic_stats"> | Date | string;
};
export type User_topic_statsCreateInput = {
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUser_topicsInput;
};
export type User_topic_statsUncheckedCreateInput = {
    id?: number;
    userId: number;
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
};
export type User_topic_statsUpdateInput = {
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUser_topicsNestedInput;
};
export type User_topic_statsUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsCreateManyInput = {
    id?: number;
    userId: number;
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
};
export type User_topic_statsUpdateManyMutationInput = {
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsListRelationFilter = {
    every?: Prisma.User_topic_statsWhereInput;
    some?: Prisma.User_topic_statsWhereInput;
    none?: Prisma.User_topic_statsWhereInput;
};
export type User_topic_statsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type User_topic_statsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    topic?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
    last_attempted?: Prisma.SortOrder;
};
export type User_topic_statsAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
};
export type User_topic_statsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    topic?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
    last_attempted?: Prisma.SortOrder;
};
export type User_topic_statsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    topic?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
    last_attempted?: Prisma.SortOrder;
};
export type User_topic_statsSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    total_attempts?: Prisma.SortOrder;
    total_passed?: Prisma.SortOrder;
};
export type User_topic_statsCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput> | Prisma.User_topic_statsCreateWithoutUserInput[] | Prisma.User_topic_statsUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.User_topic_statsCreateOrConnectWithoutUserInput | Prisma.User_topic_statsCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.User_topic_statsCreateManyUserInputEnvelope;
    connect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
};
export type User_topic_statsUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput> | Prisma.User_topic_statsCreateWithoutUserInput[] | Prisma.User_topic_statsUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.User_topic_statsCreateOrConnectWithoutUserInput | Prisma.User_topic_statsCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.User_topic_statsCreateManyUserInputEnvelope;
    connect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
};
export type User_topic_statsUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput> | Prisma.User_topic_statsCreateWithoutUserInput[] | Prisma.User_topic_statsUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.User_topic_statsCreateOrConnectWithoutUserInput | Prisma.User_topic_statsCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.User_topic_statsUpsertWithWhereUniqueWithoutUserInput | Prisma.User_topic_statsUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.User_topic_statsCreateManyUserInputEnvelope;
    set?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    disconnect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    delete?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    connect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    update?: Prisma.User_topic_statsUpdateWithWhereUniqueWithoutUserInput | Prisma.User_topic_statsUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.User_topic_statsUpdateManyWithWhereWithoutUserInput | Prisma.User_topic_statsUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.User_topic_statsScalarWhereInput | Prisma.User_topic_statsScalarWhereInput[];
};
export type User_topic_statsUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput> | Prisma.User_topic_statsCreateWithoutUserInput[] | Prisma.User_topic_statsUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.User_topic_statsCreateOrConnectWithoutUserInput | Prisma.User_topic_statsCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.User_topic_statsUpsertWithWhereUniqueWithoutUserInput | Prisma.User_topic_statsUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.User_topic_statsCreateManyUserInputEnvelope;
    set?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    disconnect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    delete?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    connect?: Prisma.User_topic_statsWhereUniqueInput | Prisma.User_topic_statsWhereUniqueInput[];
    update?: Prisma.User_topic_statsUpdateWithWhereUniqueWithoutUserInput | Prisma.User_topic_statsUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.User_topic_statsUpdateManyWithWhereWithoutUserInput | Prisma.User_topic_statsUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.User_topic_statsScalarWhereInput | Prisma.User_topic_statsScalarWhereInput[];
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type User_topic_statsCreateWithoutUserInput = {
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
};
export type User_topic_statsUncheckedCreateWithoutUserInput = {
    id?: number;
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
};
export type User_topic_statsCreateOrConnectWithoutUserInput = {
    where: Prisma.User_topic_statsWhereUniqueInput;
    create: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput>;
};
export type User_topic_statsCreateManyUserInputEnvelope = {
    data: Prisma.User_topic_statsCreateManyUserInput | Prisma.User_topic_statsCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type User_topic_statsUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.User_topic_statsWhereUniqueInput;
    update: Prisma.XOR<Prisma.User_topic_statsUpdateWithoutUserInput, Prisma.User_topic_statsUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.User_topic_statsCreateWithoutUserInput, Prisma.User_topic_statsUncheckedCreateWithoutUserInput>;
};
export type User_topic_statsUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.User_topic_statsWhereUniqueInput;
    data: Prisma.XOR<Prisma.User_topic_statsUpdateWithoutUserInput, Prisma.User_topic_statsUncheckedUpdateWithoutUserInput>;
};
export type User_topic_statsUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.User_topic_statsScalarWhereInput;
    data: Prisma.XOR<Prisma.User_topic_statsUpdateManyMutationInput, Prisma.User_topic_statsUncheckedUpdateManyWithoutUserInput>;
};
export type User_topic_statsScalarWhereInput = {
    AND?: Prisma.User_topic_statsScalarWhereInput | Prisma.User_topic_statsScalarWhereInput[];
    OR?: Prisma.User_topic_statsScalarWhereInput[];
    NOT?: Prisma.User_topic_statsScalarWhereInput | Prisma.User_topic_statsScalarWhereInput[];
    id?: Prisma.IntFilter<"User_topic_stats"> | number;
    userId?: Prisma.IntFilter<"User_topic_stats"> | number;
    topic?: Prisma.StringFilter<"User_topic_stats"> | string;
    total_attempts?: Prisma.IntFilter<"User_topic_stats"> | number;
    total_passed?: Prisma.IntFilter<"User_topic_stats"> | number;
    last_attempted?: Prisma.DateTimeFilter<"User_topic_stats"> | Date | string;
};
export type User_topic_statsCreateManyUserInput = {
    id?: number;
    topic: string;
    total_attempts?: number;
    total_passed?: number;
    last_attempted?: Date | string;
};
export type User_topic_statsUpdateWithoutUserInput = {
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    topic?: Prisma.StringFieldUpdateOperationsInput | string;
    total_attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    total_passed?: Prisma.IntFieldUpdateOperationsInput | number;
    last_attempted?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type User_topic_statsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    topic?: boolean;
    total_attempts?: boolean;
    total_passed?: boolean;
    last_attempted?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_topic_stats"]>;
export type User_topic_statsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    topic?: boolean;
    total_attempts?: boolean;
    total_passed?: boolean;
    last_attempted?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_topic_stats"]>;
export type User_topic_statsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    topic?: boolean;
    total_attempts?: boolean;
    total_passed?: boolean;
    last_attempted?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user_topic_stats"]>;
export type User_topic_statsSelectScalar = {
    id?: boolean;
    userId?: boolean;
    topic?: boolean;
    total_attempts?: boolean;
    total_passed?: boolean;
    last_attempted?: boolean;
};
export type User_topic_statsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "topic" | "total_attempts" | "total_passed" | "last_attempted", ExtArgs["result"]["user_topic_stats"]>;
export type User_topic_statsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type User_topic_statsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type User_topic_statsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $User_topic_statsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User_topic_stats";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        userId: number;
        topic: string;
        total_attempts: number;
        total_passed: number;
        last_attempted: Date;
    }, ExtArgs["result"]["user_topic_stats"]>;
    composites: {};
};
export type User_topic_statsGetPayload<S extends boolean | null | undefined | User_topic_statsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload, S>;
export type User_topic_statsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<User_topic_statsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: User_topic_statsCountAggregateInputType | true;
};
export interface User_topic_statsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User_topic_stats'];
        meta: {
            name: 'User_topic_stats';
        };
    };
    /**
     * Find zero or one User_topic_stats that matches the filter.
     * @param {User_topic_statsFindUniqueArgs} args - Arguments to find a User_topic_stats
     * @example
     * // Get one User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends User_topic_statsFindUniqueArgs>(args: Prisma.SelectSubset<T, User_topic_statsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User_topic_stats that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {User_topic_statsFindUniqueOrThrowArgs} args - Arguments to find a User_topic_stats
     * @example
     * // Get one User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends User_topic_statsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, User_topic_statsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User_topic_stats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsFindFirstArgs} args - Arguments to find a User_topic_stats
     * @example
     * // Get one User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends User_topic_statsFindFirstArgs>(args?: Prisma.SelectSubset<T, User_topic_statsFindFirstArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User_topic_stats that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsFindFirstOrThrowArgs} args - Arguments to find a User_topic_stats
     * @example
     * // Get one User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends User_topic_statsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, User_topic_statsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more User_topic_stats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findMany()
     *
     * // Get first 10 User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const user_topic_statsWithIdOnly = await prisma.user_topic_stats.findMany({ select: { id: true } })
     *
     */
    findMany<T extends User_topic_statsFindManyArgs>(args?: Prisma.SelectSubset<T, User_topic_statsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User_topic_stats.
     * @param {User_topic_statsCreateArgs} args - Arguments to create a User_topic_stats.
     * @example
     * // Create one User_topic_stats
     * const User_topic_stats = await prisma.user_topic_stats.create({
     *   data: {
     *     // ... data to create a User_topic_stats
     *   }
     * })
     *
     */
    create<T extends User_topic_statsCreateArgs>(args: Prisma.SelectSubset<T, User_topic_statsCreateArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many User_topic_stats.
     * @param {User_topic_statsCreateManyArgs} args - Arguments to create many User_topic_stats.
     * @example
     * // Create many User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends User_topic_statsCreateManyArgs>(args?: Prisma.SelectSubset<T, User_topic_statsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many User_topic_stats and returns the data saved in the database.
     * @param {User_topic_statsCreateManyAndReturnArgs} args - Arguments to create many User_topic_stats.
     * @example
     * // Create many User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many User_topic_stats and only return the `id`
     * const user_topic_statsWithIdOnly = await prisma.user_topic_stats.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends User_topic_statsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, User_topic_statsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a User_topic_stats.
     * @param {User_topic_statsDeleteArgs} args - Arguments to delete one User_topic_stats.
     * @example
     * // Delete one User_topic_stats
     * const User_topic_stats = await prisma.user_topic_stats.delete({
     *   where: {
     *     // ... filter to delete one User_topic_stats
     *   }
     * })
     *
     */
    delete<T extends User_topic_statsDeleteArgs>(args: Prisma.SelectSubset<T, User_topic_statsDeleteArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User_topic_stats.
     * @param {User_topic_statsUpdateArgs} args - Arguments to update one User_topic_stats.
     * @example
     * // Update one User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends User_topic_statsUpdateArgs>(args: Prisma.SelectSubset<T, User_topic_statsUpdateArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more User_topic_stats.
     * @param {User_topic_statsDeleteManyArgs} args - Arguments to filter User_topic_stats to delete.
     * @example
     * // Delete a few User_topic_stats
     * const { count } = await prisma.user_topic_stats.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends User_topic_statsDeleteManyArgs>(args?: Prisma.SelectSubset<T, User_topic_statsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more User_topic_stats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends User_topic_statsUpdateManyArgs>(args: Prisma.SelectSubset<T, User_topic_statsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more User_topic_stats and returns the data updated in the database.
     * @param {User_topic_statsUpdateManyAndReturnArgs} args - Arguments to update many User_topic_stats.
     * @example
     * // Update many User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more User_topic_stats and only return the `id`
     * const user_topic_statsWithIdOnly = await prisma.user_topic_stats.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends User_topic_statsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, User_topic_statsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one User_topic_stats.
     * @param {User_topic_statsUpsertArgs} args - Arguments to update or create a User_topic_stats.
     * @example
     * // Update or create a User_topic_stats
     * const user_topic_stats = await prisma.user_topic_stats.upsert({
     *   create: {
     *     // ... data to create a User_topic_stats
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User_topic_stats we want to update
     *   }
     * })
     */
    upsert<T extends User_topic_statsUpsertArgs>(args: Prisma.SelectSubset<T, User_topic_statsUpsertArgs<ExtArgs>>): Prisma.Prisma__User_topic_statsClient<runtime.Types.Result.GetResult<Prisma.$User_topic_statsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of User_topic_stats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsCountArgs} args - Arguments to filter User_topic_stats to count.
     * @example
     * // Count the number of User_topic_stats
     * const count = await prisma.user_topic_stats.count({
     *   where: {
     *     // ... the filter for the User_topic_stats we want to count
     *   }
     * })
    **/
    count<T extends User_topic_statsCountArgs>(args?: Prisma.Subset<T, User_topic_statsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], User_topic_statsCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User_topic_stats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends User_topic_statsAggregateArgs>(args: Prisma.Subset<T, User_topic_statsAggregateArgs>): Prisma.PrismaPromise<GetUser_topic_statsAggregateType<T>>;
    /**
     * Group by User_topic_stats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_topic_statsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends User_topic_statsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: User_topic_statsGroupByArgs['orderBy'];
    } : {
        orderBy?: User_topic_statsGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, User_topic_statsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_topic_statsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User_topic_stats model
     */
    readonly fields: User_topic_statsFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User_topic_stats.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__User_topic_statsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the User_topic_stats model
 */
export interface User_topic_statsFieldRefs {
    readonly id: Prisma.FieldRef<"User_topic_stats", 'Int'>;
    readonly userId: Prisma.FieldRef<"User_topic_stats", 'Int'>;
    readonly topic: Prisma.FieldRef<"User_topic_stats", 'String'>;
    readonly total_attempts: Prisma.FieldRef<"User_topic_stats", 'Int'>;
    readonly total_passed: Prisma.FieldRef<"User_topic_stats", 'Int'>;
    readonly last_attempted: Prisma.FieldRef<"User_topic_stats", 'DateTime'>;
}
/**
 * User_topic_stats findUnique
 */
export type User_topic_statsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter, which User_topic_stats to fetch.
     */
    where: Prisma.User_topic_statsWhereUniqueInput;
};
/**
 * User_topic_stats findUniqueOrThrow
 */
export type User_topic_statsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter, which User_topic_stats to fetch.
     */
    where: Prisma.User_topic_statsWhereUniqueInput;
};
/**
 * User_topic_stats findFirst
 */
export type User_topic_statsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter, which User_topic_stats to fetch.
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of User_topic_stats to fetch.
     */
    orderBy?: Prisma.User_topic_statsOrderByWithRelationInput | Prisma.User_topic_statsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for User_topic_stats.
     */
    cursor?: Prisma.User_topic_statsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` User_topic_stats from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` User_topic_stats.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of User_topic_stats.
     */
    distinct?: Prisma.User_topic_statsScalarFieldEnum | Prisma.User_topic_statsScalarFieldEnum[];
};
/**
 * User_topic_stats findFirstOrThrow
 */
export type User_topic_statsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter, which User_topic_stats to fetch.
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of User_topic_stats to fetch.
     */
    orderBy?: Prisma.User_topic_statsOrderByWithRelationInput | Prisma.User_topic_statsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for User_topic_stats.
     */
    cursor?: Prisma.User_topic_statsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` User_topic_stats from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` User_topic_stats.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of User_topic_stats.
     */
    distinct?: Prisma.User_topic_statsScalarFieldEnum | Prisma.User_topic_statsScalarFieldEnum[];
};
/**
 * User_topic_stats findMany
 */
export type User_topic_statsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter, which User_topic_stats to fetch.
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of User_topic_stats to fetch.
     */
    orderBy?: Prisma.User_topic_statsOrderByWithRelationInput | Prisma.User_topic_statsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing User_topic_stats.
     */
    cursor?: Prisma.User_topic_statsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` User_topic_stats from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` User_topic_stats.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of User_topic_stats.
     */
    distinct?: Prisma.User_topic_statsScalarFieldEnum | Prisma.User_topic_statsScalarFieldEnum[];
};
/**
 * User_topic_stats create
 */
export type User_topic_statsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * The data needed to create a User_topic_stats.
     */
    data: Prisma.XOR<Prisma.User_topic_statsCreateInput, Prisma.User_topic_statsUncheckedCreateInput>;
};
/**
 * User_topic_stats createMany
 */
export type User_topic_statsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many User_topic_stats.
     */
    data: Prisma.User_topic_statsCreateManyInput | Prisma.User_topic_statsCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User_topic_stats createManyAndReturn
 */
export type User_topic_statsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * The data used to create many User_topic_stats.
     */
    data: Prisma.User_topic_statsCreateManyInput | Prisma.User_topic_statsCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * User_topic_stats update
 */
export type User_topic_statsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * The data needed to update a User_topic_stats.
     */
    data: Prisma.XOR<Prisma.User_topic_statsUpdateInput, Prisma.User_topic_statsUncheckedUpdateInput>;
    /**
     * Choose, which User_topic_stats to update.
     */
    where: Prisma.User_topic_statsWhereUniqueInput;
};
/**
 * User_topic_stats updateMany
 */
export type User_topic_statsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update User_topic_stats.
     */
    data: Prisma.XOR<Prisma.User_topic_statsUpdateManyMutationInput, Prisma.User_topic_statsUncheckedUpdateManyInput>;
    /**
     * Filter which User_topic_stats to update
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * Limit how many User_topic_stats to update.
     */
    limit?: number;
};
/**
 * User_topic_stats updateManyAndReturn
 */
export type User_topic_statsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * The data used to update User_topic_stats.
     */
    data: Prisma.XOR<Prisma.User_topic_statsUpdateManyMutationInput, Prisma.User_topic_statsUncheckedUpdateManyInput>;
    /**
     * Filter which User_topic_stats to update
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * Limit how many User_topic_stats to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * User_topic_stats upsert
 */
export type User_topic_statsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * The filter to search for the User_topic_stats to update in case it exists.
     */
    where: Prisma.User_topic_statsWhereUniqueInput;
    /**
     * In case the User_topic_stats found by the `where` argument doesn't exist, create a new User_topic_stats with this data.
     */
    create: Prisma.XOR<Prisma.User_topic_statsCreateInput, Prisma.User_topic_statsUncheckedCreateInput>;
    /**
     * In case the User_topic_stats was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.User_topic_statsUpdateInput, Prisma.User_topic_statsUncheckedUpdateInput>;
};
/**
 * User_topic_stats delete
 */
export type User_topic_statsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
    /**
     * Filter which User_topic_stats to delete.
     */
    where: Prisma.User_topic_statsWhereUniqueInput;
};
/**
 * User_topic_stats deleteMany
 */
export type User_topic_statsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User_topic_stats to delete
     */
    where?: Prisma.User_topic_statsWhereInput;
    /**
     * Limit how many User_topic_stats to delete.
     */
    limit?: number;
};
/**
 * User_topic_stats without action
 */
export type User_topic_statsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_topic_stats
     */
    select?: Prisma.User_topic_statsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User_topic_stats
     */
    omit?: Prisma.User_topic_statsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.User_topic_statsInclude<ExtArgs> | null;
};
//# sourceMappingURL=User_topic_stats.d.ts.map