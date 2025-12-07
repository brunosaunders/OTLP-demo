import { CustomEventData, EventDataMap, InteractionEventData, SelectContentEventData } from "./types/eventData";
import { CustomFilterData, EventFilterDataMap, InteractionFilterData, SelectContentFilterData } from "./types/eventFilterData";

const disableInteractionEvent = (eventData: InteractionEventData, filterData: InteractionFilterData): boolean => {
    for (const key in filterData) {
        if (filterData[key as keyof InteractionFilterData] !== eventData[key as keyof InteractionEventData]) {
            return false;
        }
    }
    return true;
}

const disableSelectContentEvent = (eventData: SelectContentEventData, filterData: SelectContentFilterData): boolean => {
    for (const key in filterData) {
        if (filterData[key as keyof SelectContentFilterData] !== eventData[key as keyof SelectContentEventData]) {
            return false;
        }
    }
    return true;
}

const disableCustomEvent = (eventData: CustomEventData, filterData: CustomFilterData): boolean => {
    if (filterData.eventName && filterData.eventName !== eventData.eventName) {
        return false;
    }
    if (filterData.eventParams) {
        for (const key in filterData.eventParams) {
            if (filterData.eventParams[key] !== eventData.eventParams?.[key]) {
                return false;
            }
        }
    }
    return true;
}

const DisableEventMap = {
    'interaction': disableInteractionEvent,
    'select_content': disableSelectContentEvent,
    'custom': disableCustomEvent,
};

export const checkEventIsDisabled = <T extends keyof EventFilterDataMap>(eventType: T, eventData: EventDataMap[T], filterData: EventFilterDataMap[T]) => {
    const filterFunction = DisableEventMap[eventType] as (eventData: EventDataMap[T], filterData: EventFilterDataMap[T]) => boolean;
    return filterFunction(eventData, filterData);
}