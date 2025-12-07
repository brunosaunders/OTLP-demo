import { BasicEvent, CustomEvent, InteractionEvent, SelectContentEvent } from "../events"

export type InteractionEventData = Omit<InteractionEvent, keyof BasicEvent>
export type SelectContentEventData = Omit<SelectContentEvent, keyof BasicEvent>
export type CustomEventData = Omit<CustomEvent, keyof BasicEvent>

export type EventDataMap = {
    'interaction': InteractionEventData,
    'select_content': SelectContentEventData,
    'custom': CustomEventData
}
