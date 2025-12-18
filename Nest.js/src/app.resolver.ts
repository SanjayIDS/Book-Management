import { Query, Resolver } from "@nestjs/graphql";

@Resolver(of => String)
export class AppResolver {

    @Query(returns => String, {name: 'index'})
    index(): string {
        return 'NestJS GraphQL Server'
    }
} 