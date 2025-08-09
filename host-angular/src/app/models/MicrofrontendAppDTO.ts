export enum RemoteEmbedMethod {
    Internal = "Internal",
    Iframe = "Iframe",
    ModuleFederation = "ModuleFederation",
    NativeFederation = "NativeFederation",
    Wrapper = "Wrapper",
}

export interface MicrofrontendAppDTO {
    id: string;
    name: string;
    icon: string;
    embedMethod?: RemoteEmbedMethod;
    routing: Routing;
    remote?: Remote | undefined;
    wrapper?: Wrapper | undefined;

    [key: string]: any;
}

export interface Routing {
    path: string;

    [key: string]: any;
}

export interface Remote {
    entry?: string | undefined;
    name?: string | undefined;
    exposedModule?: string | undefined;
    entryType?: string | undefined;
    baseUrl?: string | undefined;

    [key: string]: any;
}

export interface Wrapper {
    kind: string;
    elementName: string;

    [key: string]: any;
}
