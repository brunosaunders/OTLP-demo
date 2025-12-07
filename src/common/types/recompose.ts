export type Recompose<T> = {
    [K in keyof T]: T[K]
} & {}

