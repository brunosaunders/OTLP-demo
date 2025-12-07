enum EventType {
    CLICK = "click",
    VIEW = "view",
    PURCHASE = "purchase",
    SIGNUP = "signup"
}

interface OTLContext {

    // add event no contexto local e no contexto de tela
    logEvent(name: string, attributes?: Record<string, any>): void;
    
    // logam apenas no contexto local
    logInfo(message: string): void;
    logWarning(message: string): void;
    logError(error: Error): void;
}