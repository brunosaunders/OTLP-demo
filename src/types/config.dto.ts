import { shouldDisableTelemetry, shouldEnableTelemetry } from "../check"
import { Recompose } from "../common/types/recompose"
import { BasicEvent } from "../events"
import { EventFilterDataMap } from "./eventFilterData"

type TelemetryDestinyConfig = {
    telemetry: 'analytics' | 'openTelemetry' | 'both',
    otlContext?: 'screen' | 'miniApp' | 'both'
}

export type DisableEvent = {
    [K in keyof EventFilterDataMap]?: Recompose<EventFilterDataMap[K]>[]
};

export type TelemetryRemoteConfigDTO = {
    disable?: DisableEvent,
    destiny?: TelemetryDestinyConfig,
    miniApps?: {
        [M: string]: {
            disable?: DisableEvent,
            destiny?: TelemetryDestinyConfig,
            journeys?: {
                [J: string]: {
                    disable?: DisableEvent,
                    destiny?: TelemetryDestinyConfig,
                    screens?: {
                        [S: string]: {
                            disable?: DisableEvent,
                            destiny?: TelemetryDestinyConfig
                        }
                    },
                }
            }
        }
    }
}

const basicExampleConfig: TelemetryRemoteConfigDTO = {
    destiny: {
        telemetry: 'both',
        otlContext: 'miniApp'
    },
    miniApps: {
        'pix': {
            journeys: {
                'envio-pix': {
                    screens: {
                        'tipo-chave': {
                            disable: {
                                interaction: [
                                    {}
                                ]
                            }
                        },
                        'confirmacao': {},
                        'cancelamento': {},
                        'contestacao': {}
                    }
                },
                'receber-pix': {}, // todas as telas enviam telemetria
                'devolucao-pix': {
                    screens: {} // nenhuma tela estará enviando telemetria 
                }
            }
        },
        'conta-bancaria': {}, // telemetria habilitada no miniapp inteiro
        'credito': {
            journeys: {} // telemetria desabilitada em todo o miniapp
        }
    }
}

const basicExampleConfig2: TelemetryRemoteConfigDTO = {
    miniApps: {
        'conta-bancaria': {}
    }
}

const event1: BasicEvent = {
    miniApp: 'pix',
    miniAppVersion: '1.0.0',
    journey: 'envio-pix',
    screenName: 'contestacao'
}

const event2: BasicEvent = {
    miniApp: 'conta-bancaria',
    miniAppVersion: '1.0.0',
    journey: 'devolucao-pix',
    screenName: 'confirmacao'
}

const event3: BasicEvent = {
    miniApp: 'credito',
    miniAppVersion: '1.0.0',
    journey: 'solicitacao-credito',
    screenName: 'dados-pessoais'
}

const interactionEvent = {
    miniApp: 'pix2',
    miniAppVersion: '1.0.0',
    journey: 'envio-pix',
    screenName: 'tipo-chave',
    componentName: 'Button',
    componentText: 'Emails'
}

// console.log(shouldEnableTelemetry(basicExampleConfig2, event1))
// console.log(shouldEnableTelemetry(basicExampleConfig2, event2))
console.log(shouldDisableTelemetry(basicExampleConfig, 'interaction', interactionEvent))


const exampleConfig: TelemetryRemoteConfigDTO = {
    destiny: {
        telemetry: 'both',
        otlContext: 'miniApp'
    },
    miniApps: {
        'pix': {
            journeys: {
                'envio-pix': {
                    destiny: {
                        telemetry: 'openTelemetry',
                        otlContext: 'screen'
                    },
                    screens: {
                        'tipo-chave': {
                            disable: {
                                select_content: [
                                    {
                                        optionSelected: 'Email'
                                    }
                                ]
                            }
                        },
                        'confirmacao': {},
                        'cancelamento': {},
                        'contestacao': {
                            disable: {
                                interaction: [
                                    {
                                        componentText: 'Voltar'
                                    },
                                    {
                                        componentName: 'IconButton',
                                    }
                                ],
                            }
                        }
                    }
                }
            }
        }
    }
}
