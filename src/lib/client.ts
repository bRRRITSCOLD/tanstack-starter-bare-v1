export class ClientCommand <Req, Res, Err, Ctx> {
    request: Req

    response?: Res

    error?: Err

    context?: Ctx

    constructor (request: Req, context?: Ctx) {
        this.request = request
        this.context = context
    }
}

export type ClientCommandHandler <Req, Res, Ctx> = (request: Req, context?: Ctx) => Promise<Res>

export class Client <ClientCmd extends ClientCommand<unknown, unknown, unknown, unknown>> {
    handler: ClientCommandHandler<ClientCmd['request'], ClientCmd['response'], ClientCmd['context']>

    constructor ({ handler }: { handler: ClientCommandHandler<ClientCmd['request'], ClientCmd['response'], ClientCmd['context']> }) {
        this.handler = handler
    }
    
    async send <Cmd extends ClientCmd> (cmd: Cmd): Promise<Cmd> {
        try {
            cmd.response = await this.handler(cmd.request, cmd.context)
        } catch (err) {
            cmd.error = err as ClientCmd['error']
        }

        return cmd
    }
}

