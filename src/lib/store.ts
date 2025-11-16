export type State <S> = {
    state: S
}

export type Action <A> = {
    action: A
}

export type Query <Q> = {
    query: Q
}

export type Mutation <M, S> = {
    mutation: M
} & State<S>


export type Collection <C> = {
    collection: C
}
