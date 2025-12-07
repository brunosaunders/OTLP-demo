import { checkEventIsDisabled } from "./disableEvents";
import { BasicEvent, TelemetryEvent } from "./events";
import { DisableEvent, TelemetryRemoteConfigDTO } from "./types/config.dto";
import { EventDataMap } from "./types/eventData";
import { EventFilterDataMap } from "./types/eventFilterData";

export const shouldEnableTelemetry = (config: TelemetryRemoteConfigDTO, event: BasicEvent): boolean => {
    const miniApp = config.miniApps?.[event.miniApp];
    if (!miniApp) return false;

    // If no journeys configured, telemetry is enabled for entire miniApp
    if (!miniApp.journeys) return true;

    const journey = miniApp.journeys[event.journey];
    if (!journey) return false;

    // If no screens configured, telemetry is enabled for entire journey
    if (!journey.screens) return true;

    // Check if specific screen is configured
    return event.screenName in journey.screens;
}

const checkDisabledEventsAtLevel = <T extends keyof EventFilterDataMap> (
    eventsToDisable: DisableEvent[T], 
    eventType: T, 
    eventData: EventDataMap[T]
): boolean => {
    if (!eventsToDisable) return false;
    
    return eventsToDisable.some(eventToDisable => 
        checkEventIsDisabled(eventType, eventData, eventToDisable)
    );
};

export const shouldDisableTelemetry = (config: TelemetryRemoteConfigDTO, eventType: keyof EventFilterDataMap, eventData: TelemetryEvent): boolean => {
    if (!config.miniApps) {
        return false;
    }

    // Check in order of precedence: global -> miniApp -> journey -> screen
    const configLevels = [
        config.disable?.[eventType],
        config.miniApps[eventData.miniApp]?.disable?.[eventType],
        config.miniApps[eventData.miniApp]?.journeys?.[eventData.journey]?.disable?.[eventType],
        config.miniApps[eventData.miniApp]?.journeys?.[eventData.journey]?.screens?.[eventData.screenName]?.disable?.[eventType]
    ];

    return configLevels.some(eventsToDisable => 
        checkDisabledEventsAtLevel(eventsToDisable, eventType, eventData)
    );
}