import { Recompose } from "../common/types/recompose"
import { BasicEvent, InteractionEvent, SelectContentEvent, CustomEvent } from "../events"

type Filter<T> = {
    [K in keyof T]?: T[K]
}

export type InteractionFilterData = Filter<Omit<InteractionEvent, keyof BasicEvent>>
export type SelectContentFilterData = Filter<Omit<SelectContentEvent, keyof BasicEvent>>
export type CustomFilterData = Filter<Omit<CustomEvent, keyof BasicEvent>>
export type EventFilterData = Recompose<InteractionFilterData | SelectContentFilterData | CustomFilterData>

export type EventFilterDataMap = {
    'interaction': InteractionFilterData,
    'select_content': SelectContentFilterData,
    'custom': CustomFilterData
}
