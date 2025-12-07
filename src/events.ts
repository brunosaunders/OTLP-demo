import { Recompose } from "./common/types/recompose";

export type BasicEvent = {
    miniApp: string;
    miniAppVersion: string;
    journey: string;
    screenName: string;
}

export type CustomEvent = BasicEvent & {
    eventName: string;
    eventParams?: Record<string, any>;
}

export type BasicComponentEvent = {
    componentName: string;
}

export type InteractionEvent = BasicEvent & BasicComponentEvent & {
    componentText: string;
}

export type SelectContentEvent = BasicEvent & BasicComponentEvent & {
    contentCategory: string;
    optionSelected: string;
}

export type TelemetryEvent = Recompose<InteractionEvent | SelectContentEvent | CustomEvent>;